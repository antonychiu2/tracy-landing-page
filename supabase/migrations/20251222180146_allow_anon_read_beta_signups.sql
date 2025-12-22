/*
  # Allow Anonymous Users to Read Beta Signups

  1. Security Note
    - This policy allows anyone to read all beta signups data
    - This is necessary for the frontend download functionality
    - WARNING: This exposes user emails and signup information publicly
    - Consider moving this to a protected admin area in production
  
  2. Changes
    - Add SELECT policy for anonymous users on beta_signups table
*/

CREATE POLICY "Allow anonymous users to read beta signups"
  ON beta_signups
  FOR SELECT
  TO anon
  USING (true);
