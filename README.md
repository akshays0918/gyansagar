# gyansagar

## Local setup
Run `npm install` and `npm run dev`. Open the URL printed by Vite.

Create a `.env` file in the project root with your Supabase project URL and public anon key:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-public-anon-key
```

## Enquiry email notifications
Website enquiries are saved to the Supabase `enquiries` table and emailed to `gyansagar9934@gmail.com` by the `send-enquiry` Edge Function. The function uses Resend; its API key is stored as a Supabase secret, not in the website.

1. Create a Resend account, add and verify a sending domain, and create an API key.
2. Link the Supabase CLI to your project, then apply the database migration:

   ```sh
   supabase login
   supabase link --project-ref your-project-ref
   supabase db push
   ```

3. Configure the Resend secrets and deploy the function. Use a sender address on the domain you verified in Resend:

   ```sh
   supabase secrets set RESEND_API_KEY=re_your_api_key "RESEND_FROM_EMAIL=Gyan Sagar <enquiries@your-domain.com>"
   supabase functions deploy send-enquiry
   ```

The function saves each enquiry even if the email service is temporarily unavailable. The form reports when an enquiry was saved but its email notification could not be sent.
