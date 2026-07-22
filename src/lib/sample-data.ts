import type { MenuItem, Review } from "./types";

export const SAMPLE_MENUS: MenuItem[] = [
  {
    id: "sample-1",
    name: "시그니처 소금빵",
    price: 3800,
    category: "소금빵",
    description:
      "발효 버터와 천일염이 만나 겉은 바삭, 속은 촉촉한 시그니처 소금빵입니다.",
    image_url:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
    tag: "BEST",
    is_signature: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "sample-2",
    name: "앙버터",
    price: 4500,
    category: "소금빵",
    description:
      "진한 버터를 넉넉히 넣은 앙버터. 한 입이면 고소한 향이 퍼집니다.",
    image_url:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80",
    tag: "BEST",
    is_signature: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "sample-3",
    name: "버터 크루아상",
    price: 4200,
    category: "크루아상",
    description:
      "72시간 저온 발효로 완성한 레이어드 크루아상. 바삭한 결이 살아 있습니다.",
    image_url:
      "https://images.unsplash.com/photo-1555507036-ab794f4afe5a?auto=format&fit=crop&w=800&q=80",
    tag: "NEW",
    is_signature: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "sample-4",
    name: "딸기 생크림 케이크",
    price: 32000,
    category: "케이크",
    description:
      "제철 딸기와 부드러운 생크림을 올린 클래식 홀케이크입니다.",
    image_url:
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=800&q=80",
    tag: "BEST",
    is_signature: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "sample-5",
    name: "하우스 라떼",
    price: 5000,
    category: "음료",
    description:
      "직접 로스팅한 원두로 내린 라떼. 빵과 가장 잘 어울리는 페어링입니다.",
    image_url:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80",
    tag: null,
    is_signature: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export const SAMPLE_REVIEWS: Review[] = [
  {
    id: "review-1",
    author: "김서연",
    rating: 5,
    content:
      "아침마다 소금빵을 사러 옵니다. 버터 향이 진짜 유럽 베이커리 같아요.",
    image_url:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80",
    created_at: new Date(Date.now() - 2 * 86400000).toISOString(),
  },
  {
    id: "review-2",
    author: "박준호",
    rating: 5,
    content:
      "딸기 케이크 예약했는데 비주얼도 맛도 완벽했습니다. 생일 케이크로 강추!",
    image_url:
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=600&q=80",
    created_at: new Date(Date.now() - 5 * 86400000).toISOString(),
  },
  {
    id: "review-3",
    author: "이하늘",
    rating: 4,
    content:
      "인테리어가 너무 예뻐서 사진만 찍다가 나왔어요. 크루아상도 바삭하고 좋았습니다.",
    image_url: null,
    created_at: new Date(Date.now() - 8 * 86400000).toISOString(),
  },
];
