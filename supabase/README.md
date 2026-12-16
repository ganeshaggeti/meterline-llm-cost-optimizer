# Supabase setup

1. Create a Supabase project and run `schema.sql` in SQL Editor. This creates the report/lead tables and the `consume_api_limit` RPC used by intake, lead and price-alert routes.
2. Run `price-alerts.sql` to create the `price_alerts` table. It has RLS enabled and no public policies; server access uses the service role.
3. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in the server deployment environment. Never expose the service-role key using NEXT_PUBLIC_.
4. Optionally configure RESEND_API_KEY and LEAD_FROM_EMAIL.
5. Set a strong random `CRON_SECRET` in Vercel. The daily Vercel Cron invokes `/api/cron/price-alerts` at 09:00 UTC and uses this secret for its bearer authorization.

Tables have RLS enabled and no public policies. Server routes use the service-role key. The API routes fail closed if this database-backed rate-limit RPC is unavailable. It enforces fixed-window limits (10 AI-intake calls/day and 5 lead submissions/day per hashed client IP). Configure retention/deletion, backups, monitoring and abuse controls before collecting real data. Price alerts compare the manually maintained Meterline catalogue after a deployment; they do not query provider APIs for live price changes. The separate assignment requirement for a hard $5/day provider spend cap is not implemented.