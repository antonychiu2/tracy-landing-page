/*
  # Allow All Anonymous Inserts for Beta Signups

  1. Changes
    - Drop all existing policies on beta_signups
    - Create a simple permissive INSERT policy with no restrictions for anonymous users
    - This allows the landing page sign-up form to work without authentication
  
  2. Security
    - Anonymous users can insert beta signups freely
    - Duplicate prevention is handled by the unique constraint on email column
    - This is appropriate for a public beta signup form
*/

-- Drop all existing policies
DROP POLICY IF EXISTS "Allow anonymous beta signups" ON beta_signups;
DROP POLICY IF EXISTS "Anonymous users can insert beta signups" ON beta_signups;

-- Create a simple permissive INSERT policy for anonymous users
CREATE POLICY "Enable insert for anonymous users"
  ON beta_signups
  FOR INSERT
  TO anon
  WITH CHECK (true);