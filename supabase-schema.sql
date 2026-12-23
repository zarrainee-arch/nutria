-- Nutria database schema
-- Run this entire file in Supabase Dashboard > SQL Editor.

create extension if not exists pgcrypto;

create table if not exists public.foods (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  category text not null,
  serving text not null,
  calories numeric(8,2) not null default 0,
  protein numeric(8,2) not null default 0,
  carbs numeric(8,2) not null default 0,
  fat numeric(8,2) not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.meal_plans (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  meal_date date not null,
  created_at timestamptz not null default now(),
  unique(user_id, meal_date)
);

create table if not exists public.meal_items (
  id uuid primary key default gen_random_uuid(),
  plan_id uuid not null references public.meal_plans(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  food_id uuid not null references public.foods(id),
  meal_type text not null check (meal_type in ('Sarapan','Makan siang','Makan malam','Camilan')),
  servings numeric(6,2) not null default 1 check (servings > 0),
  created_at timestamptz not null default now()
);

create table if not exists public.feedback (
  id uuid primary key default gen_random_uuid(),
  name text not null default 'Pengunjung',
  rating int not null check (rating between 1 and 5),
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.foods enable row level security;
alter table public.meal_plans enable row level security;
alter table public.meal_items enable row level security;
alter table public.feedback enable row level security;

drop policy if exists "foods are readable by everyone" on public.foods;
create policy "foods are readable by everyone" on public.foods for select to anon, authenticated using (true);

drop policy if exists "authenticated users can create own meal plans" on public.meal_plans;
create policy "authenticated users can create own meal plans" on public.meal_plans for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "users can read own meal plans" on public.meal_plans;
create policy "users can read own meal plans" on public.meal_plans for select to authenticated using (auth.uid() = user_id);
drop policy if exists "users can update own meal plans" on public.meal_plans;
create policy "users can update own meal plans" on public.meal_plans for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "users can delete own meal plans" on public.meal_plans;
create policy "users can delete own meal plans" on public.meal_plans for delete to authenticated using (auth.uid() = user_id);

drop policy if exists "users can create own meal items" on public.meal_items;
create policy "users can create own meal items" on public.meal_items for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "users can read own meal items" on public.meal_items;
create policy "users can read own meal items" on public.meal_items for select to authenticated using (auth.uid() = user_id);
drop policy if exists "users can update own meal items" on public.meal_items;
create policy "users can update own meal items" on public.meal_items for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "users can delete own meal items" on public.meal_items;
create policy "users can delete own meal items" on public.meal_items for delete to authenticated using (auth.uid() = user_id);

drop policy if exists "visitors can submit feedback" on public.feedback;
create policy "visitors can submit feedback" on public.feedback for insert to anon, authenticated with check (rating between 1 and 5 and char_length(message) between 1 and 1500);

grant select on public.foods to anon, authenticated;
grant select, insert, update, delete on public.meal_plans to authenticated;
grant select, insert, update, delete on public.meal_items to authenticated;
grant insert on public.feedback to anon, authenticated;

insert into public.foods (name, category, serving, calories, protein, carbs, fat) values
('Nasi putih','Karbohidrat','100 g',130,2.7,28.2,0.3),
('Telur rebus','Protein','1 butir (50 g)',78,6.3,0.6,5.3),
('Dada ayam matang','Protein','100 g',165,31,0,3.6),
('Tempe','Protein nabati','100 g',193,20.3,7.6,10.8),
('Tahu putih','Protein nabati','100 g',80,10,1.9,4.7),
('Pisang','Buah','1 buah sedang (118 g)',105,1.3,27,0.4),
('Bayam rebus','Sayuran','100 g',23,3,3.8,0.3),
('Oatmeal','Karbohidrat','40 g',152,5.3,27.4,2.7),
('Susu rendah lemak','Minuman','200 ml',100,7,10,2.5),
('Apel','Buah','1 buah sedang (182 g)',95,0.5,25.1,0.3),
('Ikan kembung matang','Protein','100 g',167,20,0,9.4),
('Ubi jalar rebus','Karbohidrat','100 g',76,1.4,17.7,0.1)
on conflict do nothing;
