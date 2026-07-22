import Image from "next/image";
import { STORE_INFO } from "@/lib/types";

const GALLERY = [
  {
    src: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80",
    alt: "따뜻한 우드톤 매장 인테리어",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=800&q=80",
    alt: "베이커의 작업 공간",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
    alt: "갓 구운 빵이 놓인 선반",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1555507036-ab794f4afe5a?auto=format&fit=crop&w=900&q=80",
    alt: "크루아상 레이어링 작업",
    span: "md:col-span-2",
  },
] as const;

const PHILOSOPHY = [
  {
    title: "유기농 밀가루",
    body: "유럽에서 엄선한 유기농 밀가루만을 사용해, 담백하고 깊은 풍미를 살립니다.",
  },
  {
    title: "당일 생산 · 당일 판매",
    body: "밤사이 반죽을 발효하고, 아침 오븐에 올립니다. 남긴 빵은 얼리지 않습니다.",
  },
  {
    title: "느린 발효",
    body: "시간을 들여 반죽을 키웁니다. 향과 식감은 서두르지 않은 손길에서 나옵니다.",
  },
] as const;

export default function AboutPage() {
  return (
    <div className="grain-overlay">
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <p className="text-xs tracking-[0.35em] text-wood uppercase">About</p>
        <h1 className="font-script mt-4 text-5xl text-brown md:text-7xl">
          {STORE_INFO.name}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-brown-soft">
          작은 오븐에서 시작했습니다. 매일 아침 8시, 문을 열기 전 가장 먼저
          빵의 온기를 확인하는 것이 우리의 일과입니다.
        </p>
      </section>

      <section className="bg-cream-deep px-5 py-16 md:px-8">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
          {PHILOSOPHY.map((item) => (
            <article
              key={item.title}
              className="card-hover rounded-3xl border border-wood-pale/50 bg-cream p-8"
            >
              <h2 className="font-display text-2xl text-brown">{item.title}</h2>
              <p className="mt-4 text-sm leading-relaxed text-brown-soft">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8">
        <div className="mb-10 max-w-xl">
          <p className="text-xs tracking-[0.35em] text-wood uppercase">
            Atelier
          </p>
          <h2 className="font-display mt-3 text-4xl text-brown md:text-5xl">
            공간과 손길
          </h2>
          <p className="mt-3 text-sm text-brown-soft">
            우드 톤 인테리어와 작업대 위에서 완성되는 하루의 풍경입니다.
          </p>
        </div>

        <div className="grid auto-rows-[200px] gap-4 md:grid-cols-4 md:auto-rows-[220px]">
          {GALLERY.map((item) => (
            <div
              key={item.src}
              className={`relative overflow-hidden rounded-2xl ${item.span}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover transition duration-700 hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
