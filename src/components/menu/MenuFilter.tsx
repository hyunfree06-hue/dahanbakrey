"use client";

import MenuCard from "@/components/menu/MenuCard";
import type { MenuCategory, MenuItem } from "@/lib/types";
import { MENU_CATEGORIES } from "@/lib/types";
import { useMemo, useState } from "react";

interface MenuFilterProps {
  menus: MenuItem[];
}

export default function MenuFilter({ menus }: MenuFilterProps) {
  const [category, setCategory] = useState<MenuCategory | "전체">("전체");

  const filtered = useMemo(() => {
    if (category === "전체") return menus;
    return menus.filter((m) => m.category === category);
  }, [menus, category]);

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2 md:gap-3">
        {(["전체", ...MENU_CATEGORIES] as const).map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-5 py-2 text-sm tracking-wide transition ${
                active
                  ? "bg-brown text-cream shadow-md"
                  : "border border-wood-pale bg-cream text-brown-soft hover:border-wood hover:text-brown"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <MenuCard key={item.id} item={item} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-12 text-center text-brown-soft">
          해당 카테고리의 메뉴가 없습니다.
        </p>
      )}
    </div>
  );
}
