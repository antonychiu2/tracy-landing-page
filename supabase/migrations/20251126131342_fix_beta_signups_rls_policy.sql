/*
  # Fix RLS Policy for Beta Signups

  1. Changes
    - Drop the existing restrictive INSERT policy
    - Create a new permissive INSERT policy that allows anonymous users to insert their email
    - The policy only requires that an email is provided (not null)
  
  2. Security
    - Anonymous users can insert new beta signups
    - No authentication required for sign-ups (as intended for a landing page)
    - Duplicate emails are still prevented by the unique constraint on the email column
*/

-- Drop the existing policy
DROP POLICY IF EXISTS "Anonymous users can insert beta signups" ON beta_signups;

-- Create a new permissive INSERT policy
CREATE POLICY "Allow anonymous beta signups"
  ON beta_signups
  FOR INSERT
  TO anon
  WITH CHECK (email IS NOT NULL AND email != '');