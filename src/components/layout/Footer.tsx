import Link from "next/link";
import { STORE_INFO } from "@/lib/types";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-wood-pale/70 bg-brown text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3 md:px-8">
        <div>
          <p className="font-script text-3xl">{STORE_INFO.name}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-wood-pale">
            매일 아침 8시, 유기농 밀가루와 발효 버터로
            따뜻한 빵을 굽는 수제 베이커리입니다.
          </p>
        </div>

        <div>
          <h3 className="font-display text-xl tracking-wide">Visit Us</h3>
          <ul className="mt-4 space-y-2 text-sm text-wood-pale">
            <li>{STORE_INFO.address}</li>
            <li>{STORE_INFO.hours}</li>
            <li>
              <a
                href={`tel:${STORE_INFO.phone}`}
                className="transition hover:text-cream"
              >
                {STORE_INFO.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${STORE_INFO.email}`}
                className="transition hover:text-cream"
              >
                {STORE_INFO.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-xl tracking-wide">Follow</h3>
          <div className="mt-4 flex flex-wrap gap-4 text-sm">
            <a
              href={STORE_INFO.instagram}
              target="_blank"
              rel="noreferrer"
              className="border-b border-transparent transition hover:border-gold hover:text-gold"
            >
              Instagram
            </a>
            <a
              href={STORE_INFO.facebook}
              target="_blank"
              rel="noreferrer"
              className="border-b border-transparent transition hover:border-gold hover:text-gold"
            >
              Facebook
            </a>
            <a
              href={STORE_INFO.naver}
              target="_blank"
              rel="noreferrer"
              className="border-b border-transparent transition hover:border-gold hover:text-gold"
            >
              Naver Map
            </a>
          </div>
          <Link
            href="/location"
            className="mt-6 inline-block rounded-full bg-cream px-5 py-2 text-sm text-brown transition hover:bg-butter"
          >
            오시는 길 · 예약 문의
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-wood-pale">
        © {new Date().getFullYear()} {STORE_INFO.name}. All rights reserved.
      </div>
    </footer>
  );
}
