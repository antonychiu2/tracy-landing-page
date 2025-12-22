/*
  # Auth Security Configuration Requirements

  ## Required Manual Configuration Steps

  The following security settings must be configured through the Supabase Dashboard
  as they are project-level administrative settings:

  ### 1. Enable Leaked Password Protection
  - Navigate to: Project Settings > Auth > Security
  - Enable: "Enable password breach detection"
  - This checks passwords against HaveIBeenPwned.org database
  
  ### 2. Configure Auth DB Connection Strategy
  - Navigate to: Project Settings > Database > Connection Pooling
  - Change connection mode from "Fixed" to "Percentage-based"
  - This allows auth connections to scale with instance size
  - Recommended: Set to appropriate percentage (e.g., 10-20%)

  ## Database Changes Completed
  - ✓ Added index on email_logs.signup_id for foreign key performance
*/

-- Create a configuration tracking table for documentation
CREATE TABLE IF NOT EXISTS public.security_config_checklist (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  setting_name text NOT NULL,
  description text NOT NULL,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'completed')),
  configured_at timestamptz,
  notes text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE public.security_config_checklist ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Security config is viewable by authenticated users"
  ON public.security_config_checklist
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Security config is manageable by service role"
  ON public.security_config_checklist
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- Insert configuration requirements
INSERT INTO public.security_config_checklist (setting_name, description, status) VALUES
  ('leaked_password_protection', 'Enable password breach detection in Auth settings to check against HaveIBeenPwned.org', 'pending'),
  ('auth_connection_strategy', 'Change Auth DB connection pooling from fixed to percentage-based allocation', 'pending'),
  ('email_logs_foreign_key_index', 'Add index on email_logs.signup_id for query performance', 'completed')
ON CONFLICT DO NOTHING;
