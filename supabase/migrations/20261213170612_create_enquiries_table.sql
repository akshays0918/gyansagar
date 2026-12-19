/*
# Create enquiries table for Gyan Sagar Coaching website

1. New Tables
- `enquiries`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) - student or parent's name
  - `phone` (text, not null) - contact phone number
  - `course` (text, nullable) - course the enquiry is about
  - `message` (text, nullable) - optional message
  - `created_at` (timestamptz, defaults to now)

2. Security
- Enable RLS on `enquiries`.
- Grant INSERT to `anon` and `authenticated` (site has no sign-in; visitors submit the form).
- Grant SELECT to `service_role` only (owner can read enquiries through admin tools).
- Insert-only policy for anon/authenticated: anyone can submit an enquiry, nobody can read or alter enquiries through the public site.

3. Notes
- Single-tenant, no sign-in app. Enquiries are contact-form submissions; only insertion is public.
*/

CREATE TABLE IF NOT EXISTS enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  course text,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON enquiries TO anon, authenticated;
GRANT SELECT ON enquiries TO service_role;

DROP POLICY IF EXISTS "Anyone can submit an enquiry" ON enquiries;
CREATE POLICY "Anyone can submit an enquiry"
ON enquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);
