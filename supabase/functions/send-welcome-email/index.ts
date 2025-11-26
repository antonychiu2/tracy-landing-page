import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.57.4";
import { generateWelcomeEmail } from "./email-template.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface SignupRecord {
  id: string;
  email: string;
  first_name: string | null;
  referral_code: string;
  email_sent: boolean;
}

interface EmailPayload {
  signup_id: string;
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
    const resendApiKey = Deno.env.get("RESEND_API_KEY");

    if (!supabaseUrl || !supabaseServiceKey) {
      throw new Error("Missing Supabase environment variables");
    }

    if (!resendApiKey) {
      console.error("RESEND_API_KEY not configured. Email will not be sent.");
      return new Response(
        JSON.stringify({
          success: false,
          error: "Email service not configured. Please add RESEND_API_KEY to Supabase secrets.",
        }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const payload: EmailPayload = await req.json();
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

    const { data: signup, error: fetchError } = await supabase
      .from("beta_signups")
      .select("id, email, first_name, referral_code, email_sent")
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

    if (signup.email_sent) {
      console.log(`Email already sent for ${signup.email}`);
      return new Response(
        JSON.stringify({ success: true, message: "Email already sent" }),
        {
          status: 200,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const tracyBaseUrl = Deno.env.get("TRACY_BASE_URL") || "https://tracy.mobb.ai";
    const referralLink = `${tracyBaseUrl}/?ref=${signup.referral_code}`;

    const { html, text } = generateWelcomeEmail(signup.first_name, referralLink);

    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "The Mobb Team <team@mobb.ai>",
        to: [signup.email],
        subject: "You're on the list for Tracy 🎉",
        html: html,
        text: text,
      }),
    });

    const emailResult = await emailResponse.json();

    if (!emailResponse.ok) {
      console.error("Resend API error:", emailResult);

      await supabase.from("email_logs").insert({
        signup_id: signup.id,
        email: signup.email,
        status: "failed",
        error_message: JSON.stringify(emailResult),
        attempt_number: 1,
      });

      await supabase
        .from("beta_signups")
        .update({
          email_status: "failed",
        })
        .eq("id", signup.id);

      return new Response(
        JSON.stringify({
          success: false,
          error: "Failed to send email",
          details: emailResult,
        }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    await supabase.from("email_logs").insert({
      signup_id: signup.id,
      email: signup.email,
      status: "sent",
      provider_id: emailResult.id,
      attempt_number: 1,
    });

    await supabase
      .from("beta_signups")
      .update({
        email_sent: true,
        email_sent_at: new Date().toISOString(),
        email_status: "sent",
      })
      .eq("id", signup.id);

    console.log(`Welcome email sent successfully to ${signup.email}`);

    return new Response(
      JSON.stringify({
        success: true,
        message: "Email sent successfully",
        email_id: emailResult.id,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Error in send-welcome-email function:", error);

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
