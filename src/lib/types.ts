export type MenuCategory = "소금빵" | "크루아상" | "케이크" | "음료";

export type MenuTag = "BEST" | "NEW";

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: MenuCategory;
  description: string;
  image_url: string;
  tag: MenuTag | null;
  is_signature: boolean;
  created_at: string;
  updated_at: string;
}

export interface MenuInput {
  name: string;
  price: number;
  category: MenuCategory;
  description: string;
  image_url: string;
  tag: MenuTag | null;
  is_signature?: boolean;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  content: string;
  image_url: string | null;
  created_at: string;
}

export interface ReviewInput {
  author: string;
  rating: number;
  content: string;
  image_url?: string | null;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  "소금빵",
  "크루아상",
  "케이크",
  "음료",
];

export const STORE_INFO = {
  name: "Maison de Bakery",
  nameKo: "메종 드 베이커리",
  address: "서울특별시 성동구 서울숲길 24, 1층",
  phone: "010-8499-2397",
  hours: "매일 08:00 – 20:00",
  hoursNote: "재료 소진 시 조기 마감될 수 있습니다",
  email: "hello@maisondbakery.kr",
  instagram: "https://instagram.com",
  facebook: "https://facebook.com",
  naver: "https://map.naver.com",
} as const;
