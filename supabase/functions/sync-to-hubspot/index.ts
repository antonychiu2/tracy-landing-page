import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface SignupRecord {
  id: string;
  email: string;
  first_name: string | null;
  company_name: string | null;
  team_size: string | null;
  preferred_ide: string | null;
  referred_by: string | null;
  created_at: string;
}

interface HubSpotPayload {
  signup_id: string;
}

interface HubSpotContact {
  email: string;
  firstname?: string;
  company?: string;
  hs_lead_status?: string;
  lifecyclestage?: string;
  [key: string]: string | undefined;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    const hubspotApiKey = Deno.env.get("HUBSPOT_API_KEY");

    if (!supabaseUrl || !supabaseServiceKey) {
      throw new Error("Missing Supabase environment variables");
    }

    if (!hubspotApiKey) {
      console.error("HUBSPOT_API_KEY not configured. HubSpot sync will not be performed.");
      return new Response(
        JSON.stringify({
          success: false,
          error: "HubSpot service not configured. Please add HUBSPOT_API_KEY to Supabase secrets.",
        }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const payload: HubSpotPayload = await req.json();
    const { signup_id } = payload;

    if (!signup_id) {
      return new Response(
        JSON.stringify({ success: false, error: "signup_id is required" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Fetch signup data
    const { data: signup, error: fetchError } = await supabase
      .from("beta_signups")
      .select("id, email, first_name, company_name, team_size, preferred_ide, referred_by, created_at")
      .eq("id", signup_id)
      .maybeSingle();

    if (fetchError || !signup) {
      console.error("Error fetching signup:", fetchError);
      return new Response(
        JSON.stringify({ success: false, error: "Signup not found" }),
        {
          status: 404,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Prepare HubSpot contact data
    const contactData: HubSpotContact = {
      email: signup.email,
      hs_lead_status: "NEW",
      lifecyclestage: "lead",
    };

    if (signup.first_name) {
      contactData.firstname = signup.first_name;
    }

    if (signup.company_name) {
      contactData.company = signup.company_name;
    }

    // Map custom properties if they exist in HubSpot
    // You may need to create these custom properties in HubSpot first
    if (signup.team_size) {
      contactData.team_size = signup.team_size;
    }

    if (signup.preferred_ide) {
      contactData.preferred_ide = signup.preferred_ide;
    }

    if (signup.referred_by) {
      contactData.referred_by = signup.referred_by;
    }

    // Sync to HubSpot using the Contacts API
    // First, try to find existing contact by email
    const searchResponse = await fetch(
      `https://api.hubapi.com/crm/v3/objects/contacts/search`,
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${hubspotApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          filterGroups: [
            {
              filters: [
                {
                  propertyName: "email",
                  operator: "EQ",
                  value: signup.email,
                },
              ],
            },
          ],
          limit: 1,
        }),
      }
    );

    let hubspotContactId: string | null = null;
    let hubspotResponse: Response;

    if (searchResponse.ok) {
      const searchResult = await searchResponse.json();
      if (searchResult.results && searchResult.results.length > 0) {
        hubspotContactId = searchResult.results[0].id;
      }
    }

    if (hubspotContactId) {
      // Update existing contact
      hubspotResponse = await fetch(
        `https://api.hubapi.com/crm/v3/objects/contacts/${hubspotContactId}`,
        {
          method: "PATCH",
          headers: {
            "Authorization": `Bearer ${hubspotApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            properties: contactData,
          }),
        }
      );
    } else {
      // Create new contact
      hubspotResponse = await fetch(
        `https://api.hubapi.com/crm/v3/objects/contacts`,
        {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${hubspotApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            properties: contactData,
          }),
        }
      );
    }

    const hubspotResult = await hubspotResponse.json();

    if (!hubspotResponse.ok) {
      console.error("HubSpot API error:", hubspotResult);

      // Update signup record with sync failure
      await supabase
        .from("beta_signups")
        .update({
          hubspot_synced: false,
          hubspot_sync_error: JSON.stringify(hubspotResult),
        })
        .eq("id", signup.id);

      return new Response(
        JSON.stringify({
          success: false,
          error: "Failed to sync to HubSpot",
          details: hubspotResult,
        }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Update signup record with sync success
    const hubspotId = hubspotResult.id || hubspotContactId;
    await supabase
      .from("beta_signups")
      .update({
        hubspot_synced: true,
        hubspot_synced_at: new Date().toISOString(),
        hubspot_contact_id: hubspotId,
        hubspot_sync_error: null,
      })
      .eq("id", signup.id);

    console.log(`Successfully synced signup ${signup.email} to HubSpot (contact ID: ${hubspotId})`);

    return new Response(
      JSON.stringify({
        success: true,
        message: "Contact synced to HubSpot successfully",
        hubspot_contact_id: hubspotId,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Error in sync-to-hubspot function:", error);

    return new Response(
      JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : "Unknown error occurred",
      }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});

