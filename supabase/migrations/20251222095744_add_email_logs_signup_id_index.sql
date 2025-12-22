/*
  # Add Index for Foreign Key Performance

  1. Changes
    - Add index on `email_logs.signup_id` to improve foreign key query performance
    - This index will optimize joins between email_logs and beta_signups tables
  
  2. Performance Impact
    - Improves query performance when filtering or joining on signup_id
    - Essential for maintaining performance as the table grows
*/

CREATE INDEX IF NOT EXISTS idx_email_logs_signup_id ON email_logs(signup_id);
