-- Maison de Bakery — Supabase schema
-- Run this in the Supabase SQL Editor

-- Menus
create table if not exists public.menus (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  price integer not null check (price >= 0),
  category text not null check (category in ('소금빵', '크루아상', '케이크', '음료')),
  description text not null default '',
  image_url text not null default '',
  tag text check (tag is null or tag in ('BEST', 'NEW')),
  is_signature boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Reviews
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  author text not null,
  rating integer not null check (rating between 1 and 5),
  content text not null,
  image_url text,
  created_at timestamptz not null default now()
);

-- updated_at trigger for menus
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists menus_set_updated_at on public.menus;
create trigger menus_set_updated_at
before update on public.menus
for each row execute function public.set_updated_at();

-- Indexes
create index if not exists menus_category_idx on public.menus (category);
create index if not exists menus_created_at_idx on public.menus (created_at desc);
create index if not exists reviews_created_at_idx on public.reviews (created_at desc);

-- RLS (open read for public site; write policies for demo — tighten in production)
alter table public.menus enable row level security;
alter table public.reviews enable row level security;

drop policy if exists "Public read menus" on public.menus;
create policy "Public read menus"
  on public.menus for select
  to anon, authenticated
  using (true);

drop policy if exists "Public write menus" on public.menus;
create policy "Public write menus"
  on public.menus for all
  to anon, authenticated
  using (true)
  with check (true);

drop policy if exists "Public read reviews" on public.reviews;
create policy "Public read reviews"
  on public.reviews for select
  to anon, authenticated
  using (true);

drop policy if exists "Public insert reviews" on public.reviews;
create policy "Public insert reviews"
  on public.reviews for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Public delete reviews" on public.reviews;
create policy "Public delete reviews"
  on public.reviews for delete
  to anon, authenticated
  using (true);

-- Seed sample menus
insert into public.menus (name, price, category, description, image_url, tag, is_signature)
values
  (
    '시그니처 소금빵',
    3800,
    '소금빵',
    '발효 버터와 천일염이 만나 겉은 바삭, 속은 촉촉한 시그니처 소금빵입니다.',
    'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
    'BEST',
    true
  ),
  (
    '앙버터',
    4500,
    '소금빵',
    '진한 버터를 넉넉히 넣은 앙버터. 한 입이면 고소한 향이 퍼집니다.',
    'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
    'BEST',
    true
  ),
  (
    '버터 크루아상',
    4200,
    '크루아상',
    '72시간 저온 발효로 완성한 레이어드 크루아상. 바삭한 결이 살아 있습니다.',
    'https://images.unsplash.com/photo-1555507036-ab794f4afe5a?auto=format&fit=crop&w=800&q=80',
    'NEW',
    true
  ),
  (
    '딸기 생크림 케이크',
    32000,
    '케이크',
    '제철 딸기와 부드러운 생크림을 올린 클래식 홀케이크입니다.',
    'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=800&q=80',
    'BEST',
    true
  ),
  (
    '하우스 라떼',
    5000,
    '음료',
    '직접 로스팅한 원두로 내린 라떼. 빵과 가장 잘 어울리는 페어링입니다.',
    'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80',
    null,
    false
  );

-- Seed sample reviews
insert into public.reviews (author, rating, content, image_url, created_at)
values
  (
    '김서연',
    5,
    '아침마다 소금빵을 사러 옵니다. 버터 향이 진짜 유럽 베이커리 같아요.',
    'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
    now() - interval '2 days'
  ),
  (
    '박준호',
    5,
    '딸기 케이크 예약했는데 비주얼도 맛도 완벽했습니다. 생일 케이크로 강추!',
    'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=600&q=80',
    now() - interval '5 days'
  ),
  (
    '이하늘',
    4,
    '인테리어가 너무 예뻐서 사진만 찍다가 나왔어요. 크루아상도 바삭하고 좋았습니다.',
    null,
    now() - interval '8 days'
  );
