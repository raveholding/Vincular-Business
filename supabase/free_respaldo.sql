-- Vincular Business · Punto de venta Free: respaldo en la nube, registro y cartera comercial.
-- Aislamiento multi-tenant: cada fila lleva user_id = auth.uid() y RLS lo exige en toda operación.

-- 1. Cartera comercial (una fila por cuenta registrada)
create table if not exists public.free_users (
  id                uuid primary key references auth.users(id) on delete cascade,
  full_name         text not null check (length(trim(full_name)) between 2 and 120),
  whatsapp          text not null check (whatsapp ~ '^\+[0-9]{8,15}$'),
  email             text not null unique,
  business_category text not null check (business_category in ('almacen_kiosco','gastronomia','indumentaria','servicios','otro')),
  business_name     text,
  city_province     text,
  tax_id_cuit       text,
  staff_count_range text check (staff_count_range is null or staff_count_range in ('1','2-5','+5')),
  auth_provider     text not null default 'email' check (auth_provider in ('email','google')),
  consent_terms     boolean not null default false,  -- acepta términos y privacidad (obligatorio para crear la cuenta)
  consent_partners  boolean not null default false,  -- acepta recibir ofertas de empresas aliadas (opcional)
  consent_at        timestamptz,
  last_sync_at      timestamptz,
  created_at        timestamptz not null default now()
);
create index if not exists free_users_whatsapp_idx on public.free_users (whatsapp);
create index if not exists free_users_cat_idx on public.free_users (business_category);
create index if not exists free_users_sync_idx on public.free_users (last_sync_at);

-- 2. Inventario por comercio
create table if not exists public.free_products (
  user_id    uuid not null references public.free_users(id) on delete cascade,
  id         text not null,                -- id local del punto de venta
  name       text not null,
  price      bigint not null default 0,    -- centavos
  cost       bigint not null default 0,
  stock      numeric not null default 0,
  barcode    text,
  data       jsonb not null default '{}',  -- el producto completo tal como lo guarda el punto de venta
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  primary key (user_id, id)
);

-- 3. Ventas por comercio
create table if not exists public.free_sales (
  user_id        uuid not null references public.free_users(id) on delete cascade,
  id             text not null,
  total_amount   bigint not null default 0,  -- centavos
  payment_method text,
  items_json     jsonb not null default '[]',
  data           jsonb not null default '{}',
  created_at     timestamptz not null,
  synced_at      timestamptz not null default now(),
  primary key (user_id, id)
);
create index if not exists free_sales_user_created_idx on public.free_sales (user_id, created_at desc);

-- 4. Clientes propios de cada comercio
create table if not exists public.free_customers (
  user_id    uuid not null references public.free_users(id) on delete cascade,
  id         text not null,
  name       text not null,
  phone      text,
  balance    bigint not null default 0,
  data       jsonb not null default '{}',
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  primary key (user_id, id)
);

-- 5. Respaldo completo (caja, cierres, configuración, etc.) para restaurar en otro dispositivo
create table if not exists public.free_backups (
  user_id    uuid primary key references public.free_users(id) on delete cascade,
  state      jsonb not null,
  device     text,
  updated_at timestamptz not null default now()
);

-- 6. Administradores de la cartera
create table if not exists public.free_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  added_at timestamptz not null default now()
);

create or replace function public.free_is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.free_admins where user_id = auth.uid());
$$;
revoke all on function public.free_is_admin() from public;
grant execute on function public.free_is_admin() to authenticated;

-- RLS: el user_id sale del token, nunca del cuerpo de la petición
alter table public.free_users     enable row level security;
alter table public.free_products  enable row level security;
alter table public.free_sales     enable row level security;
alter table public.free_customers enable row level security;
alter table public.free_backups   enable row level security;
alter table public.free_admins    enable row level security;

drop policy if exists own_select on public.free_users;
drop policy if exists own_insert on public.free_users;
drop policy if exists own_update on public.free_users;
create policy own_select on public.free_users for select to authenticated using (id = auth.uid() or public.free_is_admin());
create policy own_insert on public.free_users for insert to authenticated with check (id = auth.uid() and consent_terms);
create policy own_update on public.free_users for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

do $$ declare t text; begin
  foreach t in array array['free_products','free_sales','free_customers','free_backups'] loop
    execute format('drop policy if exists own_all on public.%I', t);
    execute format('create policy own_all on public.%I for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid())', t);
  end loop;
end $$;

drop policy if exists admin_self on public.free_admins;
create policy admin_self on public.free_admins for select to authenticated using (user_id = auth.uid());

-- el user_id se completa solo desde el token si el cliente no lo manda
create or replace function public.free_set_owner() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  new.user_id := auth.uid();
  return new;
end $$;
do $$ declare t text; begin
  foreach t in array array['free_products','free_sales','free_customers','free_backups'] loop
    execute format('drop trigger if exists set_owner on public.%I', t);
    execute format('create trigger set_owner before insert or update on public.%I for each row execute function public.free_set_owner()', t);
  end loop;
end $$;

-- cada respaldo actualiza last_sync_at de la cartera (actividad real)
create or replace function public.free_touch_sync() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  update public.free_users set last_sync_at = now() where id = new.user_id;
  return new;
end $$;
drop trigger if exists touch_sync on public.free_backups;
create trigger touch_sync after insert or update on public.free_backups for each row execute function public.free_touch_sync();

grant select, insert, update on public.free_users to authenticated;
grant select, insert, update, delete on public.free_products, public.free_sales, public.free_customers, public.free_backups to authenticated;
grant select on public.free_admins to authenticated;
