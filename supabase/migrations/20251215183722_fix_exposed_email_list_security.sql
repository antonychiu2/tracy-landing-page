/*
  # Fix Exposed Email List Security Issue

  ## Summary
  CRITICAL SECURITY FIX: Removes the policy that allows anonymous users to read
  all beta signup emails. This policy was exposing the entire email list to anyone
  making requests with the anonymous key.

  ## Security Issues Fixed
  1. **Exposed Email List**: Anonymous users could query and retrieve all emails
     from the beta_signups table, which is a serious privacy violation.
  
  ## Changes
  1. RLS Policy Changes
    - DROP the "Enable select for anonymous users after insert" policy
    - This policy had `USING (true)` which allowed ANY anonymous user to read ALL records
    - Anonymous users should NOT be able to read ANY signup data
    - Only the service_role should be able to read signup data for admin purposes
  
  ## After This Migration
  - Anonymous users can still INSERT new signups (required for the signup form)
  - Anonymous users CANNOT SELECT/READ any signup data (including emails)
  - Only service_role can SELECT signup data (for admin/backend use)
  
  ## Data Protection
  - No data is deleted or modified
  - Only access restrictions are updated
  - Email list is now properly protected
*/

-- Drop the insecure policy that exposed all emails
DROP POLICY IF EXISTS "Enable select for anonymous users after insert" ON beta_signups;

-- Verify the table still has RLS enabled (it should be, but double-check)
ALTER TABLE beta_signups ENABLE ROW LEVEL SECURITY;
