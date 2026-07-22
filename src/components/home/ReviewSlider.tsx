"use client";

import type { Review } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import Image from "next/image";
import { useEffect, useState } from "react";

interface ReviewSliderProps {
  reviews: Review[];
}

export default function ReviewSlider({ reviews }: ReviewSliderProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reviews.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % reviews.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [reviews.length]);

  if (reviews.length === 0) {
    return (
      <p className="text-center text-brown-soft">아직 등록된 리뷰가 없습니다.</p>
    );
  }

  const review = reviews[index];

  return (
    <div className="relative overflow-hidden rounded-3xl border border-wood-pale/60 bg-cream-deep/80 p-8 md:p-12">
      <div key={review.id} className="slide-in grid gap-8 md:grid-cols-[1fr_180px] md:items-center">
        <div>
          <div className="flex gap-1 text-gold" aria-label={`${review.rating}점`}>
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className="text-lg">
                {i < review.rating ? "★" : "☆"}
              </span>
            ))}
          </div>
          <blockquote className="font-display mt-4 text-2xl leading-relaxed text-brown md:text-3xl">
            “{review.content}”
          </blockquote>
          <p className="mt-6 text-sm tracking-wide text-wood">
            {review.author} · {formatDate(review.created_at)}
          </p>
        </div>

        {review.image_url ? (
          <div className="relative mx-auto h-40 w-40 overflow-hidden rounded-full border-4 border-cream shadow-lg md:mx-0">
            <Image
              src={review.image_url}
              alt={`${review.author} 리뷰 사진`}
              fill
              className="object-cover"
              sizes="160px"
            />
          </div>
        ) : (
          <div className="mx-auto flex h-40 w-40 items-center justify-center rounded-full bg-butter font-script text-4xl text-brown md:mx-0">
            MdB
          </div>
        )}
      </div>

      <div className="mt-8 flex justify-center gap-2">
        {reviews.map((r, i) => (
          <button
            key={r.id}
            type="button"
            aria-label={`${i + 1}번째 리뷰`}
            onClick={() => setIndex(i)}
            className={`h-2.5 w-2.5 rounded-full transition ${
              i === index ? "bg-brown scale-110" : "bg-wood-pale hover:bg-wood"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
