# Maison de Bakery

유럽 감성의 수제 베이커리 브랜딩 웹사이트입니다.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Supabase (`menus`, `reviews`)

## Getting Started

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 을 열어 확인하세요.

## Supabase 설정

1. Supabase 프로젝트를 생성합니다.
2. SQL Editor에서 `supabase/schema.sql` 을 실행합니다. (테이블 + 샘플 데이터)
3. Project URL / anon key 를 `.env.local` 에 넣습니다.

Supabase가 없어도 샘플 메뉴·리뷰로 사이트가 동작합니다. 관리자 CRUD(추가/수정/삭제)는 Supabase 설정이 필요합니다.

## 페이지

| 경로 | 설명 |
|------|------|
| `/` | 메인 (Hero, 시그니처, 소개, 리뷰 슬라이더) |
| `/about` | 브랜드 철학 & 갤러리 |
| `/menu` | 카테고리 필터 메뉴 |
| `/reviews` | 리뷰 목록 & 작성 모달 |
| `/location` | 오시는 길 & 예약 문의 |
| `/admin` | 관리자 (비밀번호: `14233233`) |

## Admin

기본 비밀번호: `14233233`  
`.env.local` 의 `NEXT_PUBLIC_ADMIN_PASSWORD` 로 변경할 수 있습니다.
