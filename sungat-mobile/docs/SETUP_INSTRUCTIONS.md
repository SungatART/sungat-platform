# Setup Instructions for Sungat Mobile Backend

Since the application uses Supabase for its backend, you need to apply some database schema changes and storage configurations for the "Agency Mode" and "Profile Features" to work correctly.

## 1. One-Step Setup

We have consolidated all necessary database and storage changes into a single SQL script to make setup easy.

**Instructions:**

1. Go to your [Supabase Dashboard](https://supabase.com/dashboard).
2. Select your project.
3. Go to the **SQL Editor** tab.
4. Click **New Query**.
5. Copy the entire content of `docs/SUPABASE_SETUP_FULL.sql`.
6. Paste it into the editor and click **Run**.

This script will automatically:

- Create the `verifications` table.
- Add "Agency Mode" columns to `talent_profiles`.
- Create the `agency_tasks` table.
- **Create the 'portfolio' Storage bucket and set it to Public.**

## 2. Verify Setup

After running the script, verify everything is working:

1. Run the verification script:

   ```bash
   node scripts/check-db.js
   ```

2. You should see green checkmarks ✅ for all items.

## 3. Environment Variables

Ensure your `src/config/supabase.ts` is pointing to the correct Supabase URL and Anon Key.
Current configuration assumes:

- URL: `https://vmldjoeqmgszaafcnzjn.supabase.co`

## 4. Verification

After completing the steps above:

- **Agency Mode**: You should be able to toggle "Agency Mode" in the app and see tasks (mock or real).
- **Portfolio**: You should be able to upload images in the "Manage Portfolio" screen.
- **Identity**: You can submit a CNIC in the "Identity Verification" screen.
