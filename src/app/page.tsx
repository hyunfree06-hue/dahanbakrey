import ReviewSlider from "@/components/home/ReviewSlider";
import { MenuCardLink } from "@/components/menu/MenuCard";
import { fetchMenus, fetchReviews } from "@/lib/data";
import { STORE_INFO } from "@/lib/types";
import Image from "next/image";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [menus, reviews] = await Promise.all([fetchMenus(), fetchReviews()]);
  const signatures = menus.filter((m) => m.is_signature).slice(0, 3);

  return (
    <div>
      {/* Hero — full-bleed */}
      <section className="relative min-h-[92vh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=2000&q=80"
          alt="따뜻한 베이커리 매장 풍경"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brown/55 via-brown/35 to-cream" />

        <div className="relative z-10 mx-auto flex min-h-[92vh] max-w-6xl flex-col justify-end px-5 pb-20 pt-32 md:px-8 md:pb-28">
          <p className="fade-up font-script text-5xl text-cream drop-shadow md:text-7xl">
            {STORE_INFO.name}
          </p>
          <h1 className="fade-up font-script mt-6 max-w-3xl text-3xl leading-snug text-cream md:text-5xl">
            매일 아침 8시, 따뜻한 빵을 만듭니다
          </h1>
          <p className="fade-up mt-5 max-w-md text-sm leading-relaxed text-cream/90 md:text-base">
            유기농 밀가루와 발효 버터로 완성하는 유럽 감성 수제 베이커리.
          </p>
          <div className="fade-up mt-8 flex flex-wrap gap-3">
            <Link
              href="/menu"
              className="rounded-full bg-cream px-7 py-3 text-sm tracking-wide text-brown transition hover:bg-butter"
            >
              오늘의 메뉴
            </Link>
            <Link
              href="/location"
              className="rounded-full border border-cream/70 px-7 py-3 text-sm tracking-wide text-cream transition hover:bg-cream/15"
            >
              오시는 길
            </Link>
          </div>
        </div>
      </section>

      {/* Signature preview */}
      <section className="grain-overlay px-5 py-20 md:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <p className="text-xs tracking-[0.35em] text-wood uppercase">
              Signature
            </p>
            <h2 className="font-display mt-3 text-4xl text-brown md:text-5xl">
              시그니처 메뉴
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-brown-soft">
              매일 아침 오븐에서 막 나온, 메종의 대표 빵을 만나보세요.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {signatures.map((item) => (
              <MenuCardLink key={item.id} item={item} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/menu"
              className="inline-block border-b border-gold pb-1 text-sm tracking-wide text-brown transition hover:text-wood"
            >
              전체 메뉴 보기 →
            </Link>
          </div>
        </div>
      </section>

      {/* Brand intro */}
      <section className="bg-cream-deep px-5 py-20 md:px-8">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
            <Image
              src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80"
              alt="갓 구운 빵"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div>
            <p className="text-xs tracking-[0.35em] text-wood uppercase">
              Our Story
            </p>
            <h2 className="font-display mt-3 text-4xl text-brown md:text-5xl">
              당일 생산, 당일 판매
            </h2>
            <p className="mt-5 text-base leading-relaxed text-brown-soft">
              Maison de Bakery는 유기농 밀가루와 자연 발효로 매일 아침 빵을
              굽습니다. 남기지 않고, 얼리지 않으며, 그날의 온기를 그대로
              전합니다.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex rounded-full bg-brown px-6 py-3 text-sm text-cream transition hover:bg-brown-soft"
            >
              브랜드 이야기
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews slider */}
      <section className="px-5 py-20 md:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-10 text-center">
            <p className="text-xs tracking-[0.35em] text-wood uppercase">
              Voices
            </p>
            <h2 className="font-display mt-3 text-4xl text-brown md:text-5xl">
              손님들의 이야기
            </h2>
          </div>
          <ReviewSlider reviews={reviews} />
          <div className="mt-8 text-center">
            <Link
              href="/reviews"
              className="text-sm tracking-wide text-brown-soft transition hover:text-brown"
            >
              모든 리뷰 보기 →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
