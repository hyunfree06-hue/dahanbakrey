import type { MenuItem } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

interface MenuCardProps {
  item: MenuItem;
}

export default function MenuCard({ item }: MenuCardProps) {
  return (
    <article className="card-hover group overflow-hidden rounded-2xl border border-wood-pale/50 bg-cream shadow-[0_8px_24px_rgba(62,39,35,0.06)]">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={item.image_url}
          alt={item.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        {item.tag && (
          <span
            className={`absolute top-3 left-3 rounded-full px-3 py-1 text-[11px] font-medium tracking-wider text-cream ${
              item.tag === "BEST" ? "bg-brown" : "bg-wood"
            }`}
          >
            {item.tag}
          </span>
        )}
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs tracking-[0.2em] text-wood uppercase">
              {item.category}
            </p>
            <h3 className="font-display mt-1 text-2xl text-brown">
              {item.name}
            </h3>
          </div>
          <p className="shrink-0 font-display text-lg text-brown-soft">
            {formatPrice(item.price)}
          </p>
        </div>
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-brown-soft/90">
          {item.description}
        </p>
      </div>
    </article>
  );
}

export function MenuCardLink({ item }: MenuCardProps) {
  return (
    <Link href="/menu" className="block">
      <MenuCard item={item} />
    </Link>
  );
}
