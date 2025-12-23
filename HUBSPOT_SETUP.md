# HubSpot Integration Setup Guide

This guide explains how to set up HubSpot integration for automatically syncing beta signups to your HubSpot account.

## Overview

The integration automatically syncs new beta signups to HubSpot as contacts. When a user signs up through the landing page form, the system will:

1. Create or update a contact in HubSpot with the signup information
2. Track sync status in the database
3. Handle errors gracefully without blocking the signup process

## Prerequisites

1. A HubSpot account
2. A HubSpot Private App Access Token (API key)
3. Supabase project with Edge Functions enabled

## Setup Steps

### 1. Create a HubSpot Private App

1. Log in to your HubSpot account
2. Navigate to **Settings** → **Integrations** → **Private Apps**
3. Click **Create a private app**
4. Give it a name (e.g., "Tracy Beta Signups")
5. Under **Scopes**, grant the following permissions:
   - **CRM** → **Read and write** (for contacts)
6. Click **Create app**
7. Copy the **Access Token** (you'll need this for the next step)

### 2. Configure Supabase Secrets

1. Go to your Supabase project dashboard
2. Navigate to **Project Settings** → **Edge Functions** → **Secrets**
3. Add a new secret:
   - **Name**: `HUBSPOT_API_KEY`
   - **Value**: Your HubSpot Private App Access Token from step 1
4. Click **Save**

### 3. Deploy the Edge Function

Deploy the `sync-to-hubspot` Edge Function to Supabase:

```bash
# Install Supabase CLI if you haven't already
npm install -g supabase

# Login to Supabase
supabase login

# Link to your project
supabase link --project-ref your-project-ref

# Deploy the function
supabase functions deploy sync-to-hubspot
```

### 4. Run Database Migrations

Apply the database migrations to add HubSpot tracking fields and triggers:

```bash
# Apply migrations
supabase db push
```

Or apply them manually through the Supabase SQL Editor:
- `20251222102251_add_hubspot_tracking_fields.sql`
- `20251222102300_add_hubspot_sync_trigger.sql`

### 5. (Optional) Create Custom Properties in HubSpot

The integration syncs the following standard fields:
- `email` (required)
- `firstname`
- `company`

Additionally, these custom fields are synced if they exist in your HubSpot account:
- `team_size` - Team size selection (small, medium, large, enterprise)
- `preferred_ide` - Preferred IDE (cursor, vscode, other)
- `referred_by` - Referral code of the person who referred this user

To create custom properties in HubSpot:
1. Go to **Settings** → **Properties** → **Contact properties**
2. Click **Create property**
3. Create properties with these internal names:
   - `team_size` (Single-line text)
   - `preferred_ide` (Single-line text)
   - `referred_by` (Single-line text)

## How It Works

1. **User submits signup form** → Data is saved to `beta_signups` table
2. **Database trigger fires** → Calls `sync-to-hubspot` Edge Function
3. **Edge Function executes**:
   - Fetches signup data from database
   - Searches HubSpot for existing contact by email
   - Creates new contact or updates existing one
   - Updates sync status in database

## Tracking Fields

The following fields are added to the `beta_signups` table:

- `hubspot_synced` (boolean) - Whether sync was successful
- `hubspot_synced_at` (timestamp) - When sync occurred
- `hubspot_contact_id` (text) - HubSpot contact ID
- `hubspot_sync_error` (text) - Error message if sync failed

## Testing

1. Submit a test signup through the landing page form
2. Check the `beta_signups` table in Supabase:
   - `hubspot_synced` should be `true`
   - `hubspot_contact_id` should contain the HubSpot contact ID
3. Verify in HubSpot:
   - Go to **Contacts** → **All contacts**
   - Search for the test email
   - Verify the contact was created/updated with correct information

## Troubleshooting

### Sync Not Working

1. **Check Edge Function logs**:
   ```bash
   supabase functions logs sync-to-hubspot
   ```

2. **Verify API key is set**:
   - Go to Supabase Dashboard → Edge Functions → Secrets
   - Ensure `HUBSPOT_API_KEY` is configured

3. **Check database sync status**:
   ```sql
   SELECT email, hubspot_synced, hubspot_sync_error 
   FROM beta_signups 
   ORDER BY created_at DESC 
   LIMIT 10;
   ```

### Common Errors

- **"HubSpot service not configured"**: `HUBSPOT_API_KEY` secret is missing
- **"Failed to sync to HubSpot"**: Check HubSpot API key permissions and validity
- **"Signup not found"**: Edge Function was called with invalid `signup_id`

### Manual Retry

To manually retry syncing a failed signup:

```sql
-- Find failed syncs
SELECT id, email, hubspot_sync_error 
FROM beta_signups 
WHERE hubspot_synced = false;

-- Reset sync status to retry (trigger will fire on next insert, 
-- but you can also call the Edge Function directly via API)
```

Or call the Edge Function directly:

```bash
curl -X POST \
  'https://YOUR_PROJECT.supabase.co/functions/v1/sync-to-hubspot' \
  -H 'Authorization: Bearer YOUR_SERVICE_ROLE_KEY' \
  -H 'Content-Type: application/json' \
  -d '{"signup_id": "SIGNUP_UUID"}'
```

## Security Notes

- HubSpot API key is stored securely in Supabase secrets
- Edge Function uses service role key for database access
- Database trigger runs asynchronously and won't block signups
- Failed syncs are logged but don't prevent signup completion

## Support

For issues or questions:
1. Check Edge Function logs in Supabase Dashboard
2. Review HubSpot API documentation: https://developers.hubspot.com/docs/api/overview
3. Verify HubSpot Private App permissions are correct

