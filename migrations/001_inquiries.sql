create table if not exists inquiries (
  id bigserial primary key,
  created_at timestamptz not null default now(),
  form_type text not null,
  name text not null,
  email text not null,
  phone text,
  company text,
  listing_id text,
  facility_name text,
  city text,
  state text,
  units text,
  rentable_square_feet text,
  markets text,
  message text,
  email_status text not null default 'stored'
);

create index if not exists inquiries_created_at_idx on inquiries (created_at desc);

create table if not exists app_secrets (
  name text primary key,
  value text not null,
  created_at timestamptz not null default now()
);
