create extension if not exists pgcrypto;
create table if not exists public.reports (
 id uuid primary key, created_at timestamptz not null default now(),
 lines jsonb not null, result jsonb not null, public_title text not null default 'LLM cost optimization report'
);
create table if not exists public.leads (
 id uuid primary key default gen_random_uuid(), created_at timestamptz not null default now(),
 email text not null, company text, role text, "spendBand" text, "reportId" uuid not null references public.reports(id)
);
alter table public.reports enable row level security;
alter table public.leads enable row level security;
-- Service-role key is server-only; no anon policies are intentionally created.
