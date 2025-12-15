/*
  # Fix Foreign Key Index and Security Configuration Issues
  
  ## Database Changes
  
  1. Performance Improvement
    - Re-add index on `email_logs.signup_id` to optimize foreign key lookups
    - This index is critical for:
      - JOIN operations between email_logs and beta_signups
      - CASCADE DELETE performance when signup records are removed
      - Query performance when filtering by signup_id
  
  ## Manual Configuration Required (Supabase Dashboard)
  
  The following security improvements require manual configuration in the Supabase Dashboard:
  
  2. Auth DB Connection Strategy
    - Navigate to: Project Settings > Database > Connection Pooling
    - Change "Auth Pool Mode" from fixed number (10) to percentage-based allocation
    - Recommended: Set to 10-20% of max connections
    - This allows the Auth server to scale automatically with instance size
  
  3. Leaked Password Protection
    - Navigate to: Authentication > Settings > Security
    - Enable "Leaked Password Protection"
    - This prevents users from using passwords that have been compromised in data breaches
    - Supabase checks passwords against HaveIBeenPwned.org database
  
  ## Notes
  - Foreign key indexes are NOT redundant - they improve JOIN and CASCADE performance
  - Percentage-based connection pooling provides better scalability
  - Leaked password protection significantly improves account security with minimal user friction
*/

-- Re-add index on email_logs.signup_id for foreign key optimization
CREATE INDEX IF NOT EXISTS idx_email_logs_signup_id ON email_logs(signup_id);
