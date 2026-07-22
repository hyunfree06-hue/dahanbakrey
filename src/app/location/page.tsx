import { STORE_INFO } from "@/lib/types";

export default function LocationPage() {
  return (
    <div className="grain-overlay min-h-screen">
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <p className="text-xs tracking-[0.35em] text-wood uppercase">
          Location
        </p>
        <h1 className="font-display mt-3 text-5xl text-brown md:text-6xl">
          오시는 길 & 문의
        </h1>
        <p className="mt-4 max-w-xl text-brown-soft">
          서울숲 인근, 따뜻한 우드톤의 작은 베이커리로 여러분을 초대합니다.
        </p>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl border border-wood-pale/60 shadow-lg">
            <iframe
              title="Maison de Bakery 위치"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3163.0!2d127.041!3d37.544!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDMyJzM4LjQiTiAxMjfCsDAyJzI3LjYiRQ!5e0!3m2!1sko!2skr!4v1700000000000!5m2!1sko!2skr"
              className="h-[320px] w-full border-0 md:h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <div className="flex flex-col justify-center rounded-3xl border border-wood-pale/60 bg-cream p-8 md:p-10">
            <h2 className="font-display text-3xl text-brown">매장 정보</h2>
            <dl className="mt-8 space-y-5 text-sm">
              <div>
                <dt className="tracking-wider text-wood uppercase">Address</dt>
                <dd className="mt-1 text-base text-brown">{STORE_INFO.address}</dd>
              </div>
              <div>
                <dt className="tracking-wider text-wood uppercase">Hours</dt>
                <dd className="mt-1 text-base text-brown">{STORE_INFO.hours}</dd>
                <dd className="mt-1 text-brown-soft">{STORE_INFO.hoursNote}</dd>
              </div>
              <div>
                <dt className="tracking-wider text-wood uppercase">Contact</dt>
                <dd className="mt-1 text-base text-brown">
                  <a href={`tel:${STORE_INFO.phone}`} className="hover:underline">
                    {STORE_INFO.phone}
                  </a>
                </dd>
                <dd className="mt-1 text-brown-soft">{STORE_INFO.email}</dd>
              </div>
            </dl>

            <div className="mt-8 rounded-2xl bg-brown px-6 py-5 text-cream">
              <p className="text-xs tracking-[0.25em] text-gold uppercase">
                Reservation
              </p>
              <p className="font-display mt-2 text-2xl leading-snug md:text-3xl">
                단체 주문 및 케이크 예약 문의
              </p>
              <a
                href={`tel:${STORE_INFO.phone}`}
                className="mt-3 inline-block text-xl tracking-wide text-butter transition hover:text-cream"
              >
                {STORE_INFO.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
