/*
  # Add Referral System and Email Tracking

  ## Summary
  This migration adds a complete referral tracking system and email delivery tracking
  to the beta_signups table, enabling automated welcome emails with unique referral links.

  ## New Columns Added to beta_signups Table
  
  ### User Information
  - `first_name` (text, optional) - User's first name for email personalization
  
  ### Referral System
  - `referral_code` (text, unique, indexed) - Unique code like "TRACY-ABC123" for sharing
  - `referred_by` (text, optional) - Stores the referral code of the person who referred this user
  - `referral_count` (integer, default 0) - Tracks how many successful referrals this user has made
  
  ### Email Tracking
  - `email_sent` (boolean, default false) - Whether welcome email was sent
  - `email_sent_at` (timestamptz, optional) - When the welcome email was sent
  - `email_status` (text, default 'pending') - Status: 'pending', 'sent', 'failed'
  
  ## New Table: email_logs
  
  Tracks all email delivery attempts for debugging and monitoring:
  - `id` (uuid, primary key) - Unique log entry ID
  - `signup_id` (uuid, foreign key) - Links to beta_signups record
  - `email` (text) - Recipient email address
  - `status` (text) - Delivery status: 'pending', 'sent', 'failed', 'bounced'
  - `provider_id` (text, optional) - Email provider's message ID (e.g., Resend)
  - `error_message` (text, optional) - Error details if delivery failed
  - `attempt_number` (integer, default 1) - Retry attempt number
  - `created_at` (timestamptz) - When log entry was created
  - `updated_at` (timestamptz) - When log entry was last updated
  
  ## Indexes
  - Index on referral_code for fast lookups when users sign up via referral links
  - Index on referred_by to quickly find all users referred by a specific person
  - Index on email_status for filtering emails by delivery status
  - Index on email_logs.signup_id for joining with beta_signups
  - Index on email_logs.status for monitoring email delivery
  
  ## Functions
  - `generate_referral_code()` - Generates unique TRACY-XXXXXX codes (6 random alphanumeric chars)
  - `increment_referral_count()` - Trigger function to increment referrer's count when new signup has valid referred_by
  
  ## Security
  - RLS enabled on email_logs table
  - Only service role can access email_logs (for admin/debugging)
  - Anonymous users cannot read email tracking data
  
  ## Important Notes
  1. Referral codes are auto-generated on insert if not provided
  2. Referral codes are uppercase for consistency
  3. Self-referrals are prevented (can't use your own referral code)
  4. Duplicate referral credits are prevented
  5. Email status defaults to 'pending' until Edge Function processes it
*/

-- Add new columns to beta_signups table
ALTER TABLE beta_signups
ADD COLUMN IF NOT EXISTS first_name text,
ADD COLUMN IF NOT EXISTS referral_code text UNIQUE,
ADD COLUMN IF NOT EXISTS referred_by text,
ADD COLUMN IF NOT EXISTS referral_count integer DEFAULT 0 NOT NULL,
ADD COLUMN IF NOT EXISTS email_sent boolean DEFAULT false NOT NULL,
ADD COLUMN IF NOT EXISTS email_sent_at timestamptz,
ADD COLUMN IF NOT EXISTS email_status text DEFAULT 'pending' NOT NULL;

-- Create function to generate unique referral codes
CREATE OR REPLACE FUNCTION generate_referral_code()
RETURNS text
LANGUAGE plpgsql
AS $$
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
$$;

-- Create trigger to auto-generate referral code on insert
CREATE OR REPLACE FUNCTION set_referral_code()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  IF NEW.referral_code IS NULL THEN
    NEW.referral_code := generate_referral_code();
  ELSE
    NEW.referral_code := upper(NEW.referral_code);
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS set_referral_code_trigger ON beta_signups;
CREATE TRIGGER set_referral_code_trigger
  BEFORE INSERT ON beta_signups
  FOR EACH ROW
  EXECUTE FUNCTION set_referral_code();

-- Create function to increment referral count
CREATE OR REPLACE FUNCTION increment_referral_count()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  IF NEW.referred_by IS NOT NULL AND NEW.referred_by != '' THEN
    UPDATE beta_signups
    SET referral_count = referral_count + 1
    WHERE referral_code = upper(NEW.referred_by)
      AND email != NEW.email;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS increment_referral_count_trigger ON beta_signups;
CREATE TRIGGER increment_referral_count_trigger
  AFTER INSERT ON beta_signups
  FOR EACH ROW
  EXECUTE FUNCTION increment_referral_count();

-- Create email_logs table
CREATE TABLE IF NOT EXISTS email_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  signup_id uuid REFERENCES beta_signups(id) ON DELETE CASCADE,
  email text NOT NULL,
  status text DEFAULT 'pending' NOT NULL,
  provider_id text,
  error_message text,
  attempt_number integer DEFAULT 1 NOT NULL,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_beta_signups_referral_code ON beta_signups(referral_code);
CREATE INDEX IF NOT EXISTS idx_beta_signups_referred_by ON beta_signups(referred_by);
CREATE INDEX IF NOT EXISTS idx_beta_signups_email_status ON beta_signups(email_status);
CREATE INDEX IF NOT EXISTS idx_email_logs_signup_id ON email_logs(signup_id);
CREATE INDEX IF NOT EXISTS idx_email_logs_status ON email_logs(status);
CREATE INDEX IF NOT EXISTS idx_email_logs_created_at ON email_logs(created_at DESC);

-- Enable RLS on email_logs
ALTER TABLE email_logs ENABLE ROW LEVEL SECURITY;

-- Only service role can access email_logs (for debugging/admin purposes)
CREATE POLICY "Service role can manage email logs"
  ON email_logs
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- Add check constraint for email_status values
ALTER TABLE beta_signups
DROP CONSTRAINT IF EXISTS beta_signups_email_status_check;

ALTER TABLE beta_signups
ADD CONSTRAINT beta_signups_email_status_check
CHECK (email_status IN ('pending', 'sent', 'failed'));

-- Add check constraint for email_logs status values
ALTER TABLE email_logs
ADD CONSTRAINT email_logs_status_check
CHECK (status IN ('pending', 'sent', 'failed', 'bounced'));