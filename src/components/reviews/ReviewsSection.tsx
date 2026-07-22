"use client";

import { createReview } from "@/lib/data";
import type { Review, ReviewInput } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import Image from "next/image";
import { FormEvent, useState } from "react";

interface ReviewsSectionProps {
  initialReviews: Review[];
}

export default function ReviewsSection({ initialReviews }: ReviewsSectionProps) {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<ReviewInput>({
    author: "",
    rating: 5,
    content: "",
    image_url: "",
  });

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!form.author.trim() || !form.content.trim()) {
      setError("이름과 리뷰 내용을 입력해 주세요.");
      return;
    }

    setSubmitting(true);
    try {
      const created = await createReview({
        author: form.author.trim(),
        rating: form.rating,
        content: form.content.trim(),
        image_url: form.image_url?.trim() || null,
      });
      setReviews((prev) => [created, ...prev]);
      setForm({ author: "", rating: 5, content: "", image_url: "" });
      setOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "등록에 실패했습니다.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-brown-soft">
          고객님의 따뜻한 이야기를 들려주세요.
        </p>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-full bg-brown px-6 py-3 text-sm tracking-wide text-cream transition hover:bg-brown-soft"
        >
          리뷰 작성하기
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {reviews.map((review) => (
          <article
            key={review.id}
            className="card-hover overflow-hidden rounded-2xl border border-wood-pale/50 bg-cream p-6 shadow-[0_8px_24px_rgba(62,39,35,0.05)]"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex gap-0.5 text-gold">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i}>{i < review.rating ? "★" : "☆"}</span>
                  ))}
                </div>
                <h3 className="font-display mt-2 text-xl text-brown">
                  {review.author}
                </h3>
                <p className="text-xs text-wood">{formatDate(review.created_at)}</p>
              </div>
              {review.image_url && (
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                  <Image
                    src={review.image_url}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </div>
              )}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-brown-soft">
              {review.content}
            </p>
          </article>
        ))}
      </div>

      {reviews.length === 0 && (
        <p className="py-16 text-center text-brown-soft">
          첫 번째 리뷰의 주인공이 되어 주세요.
        </p>
      )}

      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-brown/40 p-4 backdrop-blur-sm sm:items-center"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-cream p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-display text-3xl text-brown">리뷰 작성</h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-wood hover:text-brown"
                aria-label="닫기"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <label className="block">
                <span className="text-sm text-brown-soft">작성자</span>
                <input
                  value={form.author}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, author: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-wood-pale bg-cream-deep px-4 py-3 outline-none focus:border-wood"
                  placeholder="이름"
                />
              </label>

              <label className="block">
                <span className="text-sm text-brown-soft">별점</span>
                <select
                  value={form.rating}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      rating: Number(e.target.value),
                    }))
                  }
                  className="mt-1 w-full rounded-xl border border-wood-pale bg-cream-deep px-4 py-3 outline-none focus:border-wood"
                >
                  {[5, 4, 3, 2, 1].map((n) => (
                    <option key={n} value={n}>
                      {"★".repeat(n)} ({n}점)
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="text-sm text-brown-soft">리뷰 내용</span>
                <textarea
                  value={form.content}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, content: e.target.value }))
                  }
                  rows={4}
                  className="mt-1 w-full resize-none rounded-xl border border-wood-pale bg-cream-deep px-4 py-3 outline-none focus:border-wood"
                  placeholder="방문 후기를 남겨 주세요"
                />
              </label>

              <label className="block">
                <span className="text-sm text-brown-soft">
                  사진 URL (선택)
                </span>
                <input
                  value={form.image_url ?? ""}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, image_url: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-wood-pale bg-cream-deep px-4 py-3 outline-none focus:border-wood"
                  placeholder="https://..."
                />
              </label>

              {error && (
                <p className="text-sm text-red-700">{error}</p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-full bg-brown py-3 text-cream transition hover:bg-brown-soft disabled:opacity-60"
              >
                {submitting ? "등록 중..." : "리뷰 등록"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
