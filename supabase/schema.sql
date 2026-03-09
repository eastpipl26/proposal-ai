-- Proposal AI 스키마
-- Supabase SQL Editor에 붙여넣기 후 실행

-- 제안서 테이블
create table if not exists proposals (
  id          uuid primary key default gen_random_uuid(),
  url         text not null,
  type        text not null default 'web_dev',
  prompt      text,
  content     text not null,
  created_at  timestamptz not null default now()
);

-- 최신순 조회를 위한 인덱스
create index if not exists proposals_created_at_idx on proposals (created_at desc);

-- RLS (Row Level Security) - 회원가입 없이 누구나 읽기/쓰기 가능
alter table proposals enable row level security;

create policy "anyone can read proposals"
  on proposals for select
  using (true);

create policy "anyone can insert proposals"
  on proposals for insert
  with check (true);
