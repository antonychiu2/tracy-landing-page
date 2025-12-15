/*
  # Add Foreign Key Index for Email Logs

  ## Summary
  Adds an index on email_logs.signup_id to optimize foreign key constraint checks
  and improve query performance when joining with beta_signups.

  ## Changes
  1. Indexes
    - Create index `idx_email_logs_signup_id` on email_logs(signup_id)
    - This index covers the foreign key constraint email_logs_signup_id_fkey
    - Improves performance for:
      - Foreign key constraint validation (INSERT/UPDATE/DELETE)
      - Queries that join email_logs with beta_signups
      - Queries that filter email_logs by signup_id
      - CASCADE DELETE operations when a beta_signup is deleted

  ## Performance Impact
  - Significantly improves foreign key constraint checking performance
  - Optimizes queries that join or filter by signup_id
  - Minimal overhead on INSERT/UPDATE operations
  - Recommended by Supabase for all foreign key columns

  ## Security
  - Addresses Supabase security warning about unindexed foreign keys
  - No impact on data security or access control
*/

CREATE INDEX IF NOT EXISTS idx_email_logs_signup_id ON email_logs(signup_id);
