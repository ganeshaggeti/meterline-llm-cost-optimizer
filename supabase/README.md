# Supabase setup

1. Create a Supabase project and run `schema.sql` in SQL Editor. This creates the report/lead tables and the `consume_api_limit` RPC used by both intake and lead routes.
2. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in the server deployment environment. Never expose the service-role key using NEXT_PUBLIC_.
3. Optionally configure RESEND_API_KEY and LEAD_FROM_EMAIL.

Tables have RLS enabled and no public policies. Server routes use the service-role key. The API routes fail closed if this database-backed rate-limit RPC is unavailable. It enforces fixed-window limits (10 AI-intake calls/day and 5 lead submissions/day per hashed client IP). Configure retention/deletion, backups, monitoring and abuse controls before collecting real data. The separate assignment requirement for a hard $5/day provider spend cap is not implemented.