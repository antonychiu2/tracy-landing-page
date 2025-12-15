/*
  # Fix Security Issues - Drop Unused Indexes and Fix Function Search Paths

  1. Performance & Security Improvements
    - Drop unused indexes on `beta_signups` table:
      - `idx_beta_signups_email` (email already has unique index)
      - `idx_beta_signups_created_at`
      - `idx_beta_signups_status`
      - `idx_beta_signups_referral_code` (referral_code already has unique index)
      - `idx_beta_signups_referred_by`
      - `idx_beta_signups_email_status`
    - Drop unused indexes on `email_logs` table:
      - `idx_email_logs_signup_id`
      - `idx_email_logs_status`
      - `idx_email_logs_created_at`

  2. Function Security
    - Fix search_path for all functions to prevent search_path injection attacks:
      - `generate_referral_code()`
      - `set_referral_code()`
      - `increment_referral_count()`
      - `trigger_send_welcome_email()`
    
  3. Extension Schema
    - Move `pg_net` extension from public schema to extensions schema

  ## Notes
  - Unused indexes add overhead to INSERT/UPDATE operations without providing query benefits
  - Setting explicit search_path on functions prevents security vulnerabilities
  - Extensions should not be in public schema per PostgreSQL best practices
*/

-- Drop unused indexes on beta_signups table
DROP INDEX IF EXISTS idx_beta_signups_email;
DROP INDEX IF EXISTS idx_beta_signups_created_at;
DROP INDEX IF EXISTS idx_beta_signups_status;
DROP INDEX IF EXISTS idx_beta_signups_referral_code;
DROP INDEX IF EXISTS idx_beta_signups_referred_by;
DROP INDEX IF EXISTS idx_beta_signups_email_status;

-- Drop unused indexes on email_logs table
DROP INDEX IF EXISTS idx_email_logs_signup_id;
DROP INDEX IF EXISTS idx_email_logs_status;
DROP INDEX IF EXISTS idx_email_logs_created_at;

-- Fix search_path for generate_referral_code function
CREATE OR REPLACE FUNCTION public.generate_referral_code()
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $function$
DECLARE
  chars text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  result text := 'TRACY-';
  i integer;
  code_exists boolean;
BEGIN
  LOOP
    result := 'TRACY-';
    FOR i IN 1..6 LOOP
      result := result || substr(chars, floor(random() * length(chars) + 1)::integer, 1);
    END LOOP;
    
    SELECT EXISTS(SELECT 1 FROM beta_signups WHERE referral_code = result) INTO code_exists;
    
    IF NOT code_exists THEN
      EXIT;
    END IF;
  END LOOP;
  
  RETURN result;
END;
$function$;

-- Fix search_path for set_referral_code function
CREATE OR REPLACE FUNCTION public.set_referral_code()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $function$
BEGIN
  IF NEW.referral_code IS NULL THEN
    NEW.referral_code := generate_referral_code();
  ELSE
    NEW.referral_code := upper(NEW.referral_code);
  END IF;
  RETURN NEW;
END;
$function$;

-- Fix search_path for increment_referral_count function
CREATE OR REPLACE FUNCTION public.increment_referral_count()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $function$
BEGIN
  IF NEW.referred_by IS NOT NULL AND NEW.referred_by != '' THEN
    UPDATE beta_signups
    SET referral_count = referral_count + 1
    WHERE referral_code = upper(NEW.referred_by)
      AND email != NEW.email;
  END IF;
  RETURN NEW;
END;
$function$;

-- Fix search_path for trigger_send_welcome_email function
CREATE OR REPLACE FUNCTION public.trigger_send_welcome_email()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $function$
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
$function$;

-- Create extensions schema if it doesn't exist
CREATE SCHEMA IF NOT EXISTS extensions;

-- Move pg_net extension to extensions schema
DO $$
BEGIN
  -- Drop and recreate pg_net in extensions schema
  DROP EXTENSION IF EXISTS pg_net CASCADE;
  CREATE EXTENSION IF NOT EXISTS pg_net SCHEMA extensions;
EXCEPTION
  WHEN OTHERS THEN
    RAISE WARNING 'Could not move pg_net extension: %', SQLERRM;
END $$;
