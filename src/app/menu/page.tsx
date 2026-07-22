import MenuFilter from "@/components/menu/MenuFilter";
import { fetchMenus } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function MenuPage() {
  const menus = await fetchMenus();

  return (
    <div className="grain-overlay min-h-screen px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-xs tracking-[0.35em] text-wood uppercase">Menu</p>
          <h1 className="font-display mt-3 text-5xl text-brown md:text-6xl">
            오늘의 빵
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-sm text-brown-soft">
            카테고리를 선택해 메종의 메뉴를 살펴보세요. 재료 소진 시 조기 마감될
            수 있습니다.
          </p>
        </div>

        <div className="mt-12">
          <MenuFilter menus={menus} />
        </div>
      </div>
    </div>
  );
}
