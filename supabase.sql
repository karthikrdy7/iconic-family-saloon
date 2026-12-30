create extension if not exists "pgcrypto";

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  booking_reference text not null unique,
  customer_name text not null,
  phone text not null,
  category text not null,
  service text not null,
  appointment_date date not null,
  appointment_time text not null,
  message text,
  status text not null default 'pending',
  created_at timestamptz not null default now(),
  constraint appointments_category_check check (category in ('Men', 'Women', 'Kids'))
);

alter table public.appointments enable row level security;

create policy "Allow anonymous appointment requests"
on public.appointments
for insert
to anon
with check (
  char_length(customer_name) between 1 and 100
  and char_length(phone) between 10 and 20
  and char_length(booking_reference) between 1 and 40
  and char_length(service) between 1 and 100
  and appointment_date >= current_date
);

revoke all on public.appointments from anon;
grant insert on public.appointments to anon;
