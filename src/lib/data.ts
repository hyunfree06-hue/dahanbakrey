import { getSupabase, isSupabaseConfigured } from "./supabase";
import { SAMPLE_MENUS, SAMPLE_REVIEWS } from "./sample-data";
import type { MenuInput, MenuItem, Review, ReviewInput } from "./types";

function sortMenus(menus: MenuItem[]): MenuItem[] {
  return [...menus].sort(
    (a, b) =>
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
}

function sortReviews(reviews: Review[]): Review[] {
  return [...reviews].sort(
    (a, b) =>
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
}

export async function fetchMenus(): Promise<MenuItem[]> {
  const supabase = getSupabase();
  if (!supabase) return sortMenus(SAMPLE_MENUS);

  const { data, error } = await supabase
    .from("menus")
    .select("*")
    .order("created_at", { ascending: false });

  if (error || !data) {
    console.error("fetchMenus error:", error?.message);
    return sortMenus(SAMPLE_MENUS);
  }

  return data as MenuItem[];
}

export async function createMenu(input: MenuInput): Promise<MenuItem | null> {
  const supabase = getSupabase();
  if (!supabase) {
    throw new Error(
      "Supabase가 설정되지 않았습니다. .env.local에 키를 추가해 주세요."
    );
  }

  const { data, error } = await supabase
    .from("menus")
    .insert({
      ...input,
      is_signature: input.is_signature ?? false,
    })
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as MenuItem;
}

export async function updateMenu(
  id: string,
  input: MenuInput
): Promise<MenuItem | null> {
  const supabase = getSupabase();
  if (!supabase) {
    throw new Error(
      "Supabase가 설정되지 않았습니다. .env.local에 키를 추가해 주세요."
    );
  }

  const { data, error } = await supabase
    .from("menus")
    .update({
      ...input,
      is_signature: input.is_signature ?? false,
    })
    .eq("id", id)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as MenuItem;
}

export async function deleteMenu(id: string): Promise<void> {
  const supabase = getSupabase();
  if (!supabase) {
    throw new Error(
      "Supabase가 설정되지 않았습니다. .env.local에 키를 추가해 주세요."
    );
  }

  const { error } = await supabase.from("menus").delete().eq("id", id);
  if (error) throw new Error(error.message);
}

export async function fetchReviews(): Promise<Review[]> {
  const supabase = getSupabase();
  if (!supabase) return sortReviews(SAMPLE_REVIEWS);

  const { data, error } = await supabase
    .from("reviews")
    .select("*")
    .order("created_at", { ascending: false });

  if (error || !data) {
    console.error("fetchReviews error:", error?.message);
    return sortReviews(SAMPLE_REVIEWS);
  }

  return data as Review[];
}

export async function createReview(input: ReviewInput): Promise<Review> {
  const supabase = getSupabase();
  if (!supabase) {
    // Local fallback so the UI works without Supabase
    return {
      id: `local-${Date.now()}`,
      author: input.author,
      rating: input.rating,
      content: input.content,
      image_url: input.image_url ?? null,
      created_at: new Date().toISOString(),
    };
  }

  const { data, error } = await supabase
    .from("reviews")
    .insert({
      author: input.author,
      rating: input.rating,
      content: input.content,
      image_url: input.image_url ?? null,
    })
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as Review;
}

export async function deleteReview(id: string): Promise<void> {
  const supabase = getSupabase();
  if (!supabase) {
    throw new Error(
      "Supabase가 설정되지 않았습니다. .env.local에 키를 추가해 주세요."
    );
  }

  const { error } = await supabase.from("reviews").delete().eq("id", id);
  if (error) throw new Error(error.message);
}

export { isSupabaseConfigured };
