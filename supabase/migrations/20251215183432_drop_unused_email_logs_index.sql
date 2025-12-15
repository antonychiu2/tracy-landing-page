/*
  # Drop Unused Email Logs Index

  ## Summary
  Removes the unused index on email_logs.signup_id to improve database performance
  and reduce maintenance overhead.

  ## Changes
  1. Drop Index
    - Remove `idx_email_logs_signup_id` from email_logs table
    - This index was created for potential queries by signup_id but is not currently used
    - Foreign key constraint remains intact for referential integrity
  
  ## Performance Impact
  - Reduces index maintenance overhead on INSERT/UPDATE/DELETE operations
  - Foreign key constraint checks will still work correctly
  - If future queries need this index, it can be recreated

  ## Security
  - Addresses Supabase security warning about unused indexes
  - No impact on data security or access control
*/

DROP INDEX IF EXISTS idx_email_logs_signup_id;
