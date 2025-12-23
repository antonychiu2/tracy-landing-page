/*
  # Add HubSpot Sync Tracking Fields

  ## Summary
  This migration adds fields to the beta_signups table to track HubSpot synchronization status.

  ## New Columns Added to beta_signups Table
  
  ### HubSpot Tracking
  - `hubspot_synced` (boolean, default false) - Whether the signup has been synced to HubSpot
  - `hubspot_synced_at` (timestamptz, optional) - When the signup was synced to HubSpot
  - `hubspot_contact_id` (text, optional) - HubSpot contact ID for this signup
  - `hubspot_sync_error` (text, optional) - Error message if HubSpot sync failed
  
  ## Indexes
  - Index on hubspot_synced for filtering synced/unsynced records
  - Index on hubspot_contact_id for quick lookups by HubSpot ID
*/

-- Add HubSpot tracking columns to beta_signups table
ALTER TABLE beta_signups
ADD COLUMN IF NOT EXISTS hubspot_synced boolean DEFAULT false NOT NULL,
ADD COLUMN IF NOT EXISTS hubspot_synced_at timestamptz,
ADD COLUMN IF NOT EXISTS hubspot_contact_id text,
ADD COLUMN IF NOT EXISTS hubspot_sync_error text;

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_beta_signups_hubspot_synced ON beta_signups(hubspot_synced);
CREATE INDEX IF NOT EXISTS idx_beta_signups_hubspot_contact_id ON beta_signups(hubspot_contact_id) WHERE hubspot_contact_id IS NOT NULL;

