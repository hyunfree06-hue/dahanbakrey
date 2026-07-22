import ReviewsSection from "@/components/reviews/ReviewsSection";
import { fetchReviews } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function ReviewsPage() {
  const reviews = await fetchReviews();

  return (
    <div className="grain-overlay min-h-screen px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mb-4 text-center">
          <p className="text-xs tracking-[0.35em] text-wood uppercase">
            Reviews
          </p>
          <h1 className="font-display mt-3 text-5xl text-brown md:text-6xl">
            손님 후기
          </h1>
        </div>
        <ReviewsSection initialReviews={reviews} />
      </div>
    </div>
  );
}
