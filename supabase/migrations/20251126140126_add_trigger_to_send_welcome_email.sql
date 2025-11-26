/*
  # Add Database Trigger to Send Welcome Emails

  ## Summary
  This migration creates a PostgreSQL trigger that automatically calls the Edge Function
  to send a welcome email whenever a new user signs up for the Tracy beta.

  ## Changes
  
  ### Trigger Function: trigger_send_welcome_email()
  - Executes after a new row is inserted into beta_signups
  - Makes an HTTP POST request to the send-welcome-email Edge Function
  - Passes the new signup's ID to the Edge Function
  - Runs asynchronously so signup process isn't blocked
  - Includes error handling to ensure signup succeeds even if email fails
  
  ### Trigger: send_welcome_email_trigger
  - Fires AFTER INSERT on beta_signups table
  - Calls trigger_send_welcome_email() function for each new row
  - Ensures every new signup automatically receives a welcome email
  
  ## How It Works
  1. User submits signup form → New row inserted into beta_signups
  2. Trigger fires after insert completes
  3. Trigger function calls Edge Function with signup_id
  4. Edge Function generates referral link and sends email via Resend
  5. Edge Function updates email tracking fields in database
  
  ## Error Handling
  - If Edge Function call fails, trigger logs error but doesn't block signup
  - Email sending errors are tracked in email_logs table
  - Failed emails can be retried manually or via scheduled job
  
  ## Security
  - Uses pg_net extension for secure HTTP requests
  - Edge Function validates request and checks for duplicate sends
  - Email service API key is stored securely in Supabase secrets
  
  ## Dependencies
  - Requires pg_net extension (enabled by default in Supabase)
  - Requires send-welcome-email Edge Function to be deployed
  - Requires RESEND_API_KEY configured in Supabase secrets
*/

CREATE EXTENSION IF NOT EXISTS pg_net;

CREATE OR REPLACE FUNCTION trigger_send_welcome_email()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  function_url text;
  service_role_key text;
  request_id bigint;
BEGIN
  function_url := current_setting('app.settings.supabase_url', true) || '/functions/v1/send-welcome-email';
  service_role_key := current_setting('app.settings.service_role_key', true);
  
  IF function_url IS NULL OR service_role_key IS NULL THEN
    function_url := 'https://' || (SELECT split_part(current_setting('request.headers')::json->>'host', '.', 1)) || '.supabase.co/functions/v1/send-welcome-email';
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
    RAISE WARNING 'Failed to trigger welcome email for signup %: %', NEW.id, SQLERRM;
    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS send_welcome_email_trigger ON beta_signups;
CREATE TRIGGER send_welcome_email_trigger
  AFTER INSERT ON beta_signups
  FOR EACH ROW
  EXECUTE FUNCTION trigger_send_welcome_email();