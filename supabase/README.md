# Supabase setup

1. Create a Supabase project and run schema.sql in SQL Editor.
2. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in the server deployment environment. Never expose the service-role key using NEXT_PUBLIC_.
3. Optionally configure RESEND_API_KEY and LEAD_FROM_EMAIL.

Tables have RLS enabled and no public policies. Server routes use the service-role key. Configure retention/deletion, backups and production rate limiting before collecting real data.