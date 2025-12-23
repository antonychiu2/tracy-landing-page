/*
  # Add Database Trigger to Sync Signups to HubSpot

  ## Summary
  This migration creates a PostgreSQL trigger that automatically calls the Edge Function
  to sync signups to HubSpot whenever a new user signs up for the Tracy beta.

  ## Changes
  
  ### Trigger Function: trigger_sync_to_hubspot()
  - Executes after a new row is inserted into beta_signups
  - Makes an HTTP POST request to the sync-to-hubspot Edge Function
  - Passes the new signup's ID to the Edge Function
  - Runs asynchronously so signup process isn't blocked
  - Includes error handling to ensure signup succeeds even if HubSpot sync fails
  
  ### Trigger: sync_to_hubspot_trigger
  - Fires AFTER INSERT on beta_signups table
  - Calls trigger_sync_to_hubspot() function for each new row
  - Ensures every new signup is automatically synced to HubSpot
  
  ## How It Works
  1. User submits signup form → New row inserted into beta_signups
  2. Trigger fires after insert completes
  3. Trigger function calls Edge Function with signup_id
  4. Edge Function fetches signup data and syncs to HubSpot API
  5. Edge Function updates hubspot tracking fields in database
  
  ## Error Handling
  - If Edge Function call fails, trigger logs error but doesn't block signup
  - HubSpot sync errors are tracked in hubspot_sync_error field
  - Failed syncs can be retried manually or via scheduled job
  
  ## Security
  - Uses pg_net extension for secure HTTP requests
  - Edge Function validates request and handles HubSpot API errors
  - HubSpot API key is stored securely in Supabase secrets
  
  ## Dependencies
  - Requires pg_net extension (enabled by default in Supabase)
  - Requires sync-to-hubspot Edge Function to be deployed
  - Requires HUBSPOT_API_KEY configured in Supabase secrets
*/

CREATE EXTENSION IF NOT EXISTS pg_net;

CREATE OR REPLACE FUNCTION trigger_sync_to_hubspot()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  function_url text;
  service_role_key text;
  request_id bigint;
BEGIN
  function_url := current_setting('app.settings.supabase_url', true) || '/functions/v1/sync-to-hubspot';
  service_role_key := current_setting('app.settings.service_role_key', true);
  
  IF function_url IS NULL OR service_role_key IS NULL THEN
    function_url := 'https://' || (SELECT split_part(current_setting('request.headers')::json->>'host', '.', 1)) || '.supabase.co/functions/v1/sync-to-hubspot';
  END IF;

  SELECT net.http_post(
    url := function_url,
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer ' || coalesce(service_role_key, current_setting('request.jwt.claim.sub', true))
    ),
    body := jsonb_build_object('signup_id', NEW.id::text)
  ) INTO request_id;

  RETURN NEW;
EXCEPTION
  WHEN OTHERS THEN
    RAISE WARNING 'Failed to trigger HubSpot sync for signup %: %', NEW.id, SQLERRM;
    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS sync_to_hubspot_trigger ON beta_signups;
CREATE TRIGGER sync_to_hubspot_trigger
  AFTER INSERT ON beta_signups
  FOR EACH ROW
  EXECUTE FUNCTION trigger_sync_to_hubspot();

