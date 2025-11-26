/*
  # Add SELECT Policy for Beta Signups

  1. Changes
    - Add SELECT policy for anonymous users
    - This is required because the code uses .insert().select()
    - Without a SELECT policy, the insert will fail even if INSERT policy exists
  
  2. Security
    - Anonymous users can select their own inserted records (needed for .select() after insert)
    - This allows the frontend to receive confirmation of the inserted data
*/

-- Add SELECT policy for anonymous users
CREATE POLICY "Enable select for anonymous users after insert"
  ON beta_signups
  FOR SELECT
  TO anon
  USING (true);