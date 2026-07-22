"use client";

import {
  createMenu,
  deleteMenu,
  deleteReview,
  fetchMenus,
  fetchReviews,
  isSupabaseConfigured,
  updateMenu,
} from "@/lib/data";
import type {
  MenuCategory,
  MenuInput,
  MenuItem,
  MenuTag,
  Review,
} from "@/lib/types";
import { MENU_CATEGORIES } from "@/lib/types";
import {
  ADMIN_PASSWORD,
  ADMIN_SESSION_KEY,
  formatDate,
  formatPrice,
} from "@/lib/utils";
import { FormEvent, type ReactNode, useEffect, useState } from "react";

const emptyMenu: MenuInput = {
  name: "",
  price: 0,
  category: "소금빵",
  description: "",
  image_url: "",
  tag: null,
  is_signature: false,
};

const inputClass =
  "mt-1 w-full rounded-xl border border-wood-pale bg-cream-deep px-4 py-3 outline-none focus:border-wood";

export default function AdminDashboard() {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [menus, setMenus] = useState<MenuItem[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [tab, setTab] = useState<"menus" | "reviews">("menus");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<MenuInput>(emptyMenu);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(ADMIN_SESSION_KEY) === "1") {
      setAuthed(true);
    }
  }, []);

  useEffect(() => {
    if (!authed) return;
    void loadData();
  }, [authed]);

  async function loadData() {
    const [m, r] = await Promise.all([fetchMenus(), fetchReviews()]);
    setMenus(m);
    setReviews(r);
  }

  function handleLogin(e: FormEvent) {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
      setAuthed(true);
      setAuthError(null);
      setPassword("");
    } else {
      setAuthError("비밀번호가 올바르지 않습니다.");
    }
  }

  function handleLogout() {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    setAuthed(false);
  }

  function startEdit(item: MenuItem) {
    setEditingId(item.id);
    setForm({
      name: item.name,
      price: item.price,
      category: item.category,
      description: item.description,
      image_url: item.image_url,
      tag: item.tag,
      is_signature: item.is_signature,
    });
    setTab("menus");
  }

  function resetForm() {
    setEditingId(null);
    setForm(emptyMenu);
  }

  async function handleMenuSubmit(e: FormEvent) {
    e.preventDefault();
    setMessage(null);
    setLoading(true);
    try {
      if (editingId) {
        await updateMenu(editingId, form);
        setMessage("메뉴가 수정되었습니다.");
      } else {
        await createMenu(form);
        setMessage("메뉴가 추가되었습니다.");
      }
      resetForm();
      await loadData();
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "저장에 실패했습니다.");
    } finally {
      setLoading(false);
    }
  }

  async function handleDeleteMenu(id: string) {
    if (!confirm("이 메뉴를 삭제할까요?")) return;
    setLoading(true);
    try {
      await deleteMenu(id);
      setMessage("메뉴가 삭제되었습니다.");
      if (editingId === id) resetForm();
      await loadData();
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "삭제에 실패했습니다.");
    } finally {
      setLoading(false);
    }
  }

  async function handleDeleteReview(id: string) {
    if (!confirm("이 리뷰를 삭제할까요?")) return;
    setLoading(true);
    try {
      await deleteReview(id);
      setMessage("리뷰가 삭제되었습니다.");
      await loadData();
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "삭제에 실패했습니다.");
    } finally {
      setLoading(false);
    }
  }

  if (!authed) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-5 py-16">
        <div className="rounded-3xl border border-wood-pale/60 bg-cream p-8 shadow-lg">
          <p className="text-xs tracking-[0.3em] text-wood uppercase">Admin</p>
          <h1 className="font-display mt-2 text-4xl text-brown">관리자 로그인</h1>
          <p className="mt-2 text-sm text-brown-soft">
            관리자 비밀번호를 입력해 주세요.
          </p>
          <form onSubmit={handleLogin} className="mt-8 space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="비밀번호"
              className={inputClass}
            />
            {authError && <p className="text-sm text-red-700">{authError}</p>}
            <button
              type="submit"
              className="w-full rounded-full bg-brown py-3 text-cream transition hover:bg-brown-soft"
            >
              입장하기
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs tracking-[0.3em] text-wood uppercase">Dashboard</p>
          <h1 className="font-display text-4xl text-brown md:text-5xl">
            관리자 대시보드
          </h1>
          {!isSupabaseConfigured() && (
            <p className="mt-2 text-sm text-wood">
              Supabase 미설정 — 조회는 샘플 데이터로 표시됩니다. 추가/수정/삭제는
              `.env.local` 설정 후 이용하세요.
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="rounded-full border border-wood/40 px-5 py-2 text-sm text-brown-soft transition hover:bg-brown hover:text-cream"
        >
          로그아웃
        </button>
      </div>

      <div className="mt-8 flex gap-2">
        <button
          type="button"
          onClick={() => setTab("menus")}
          className={`rounded-full px-5 py-2 text-sm transition ${
            tab === "menus"
              ? "bg-brown text-cream"
              : "border border-wood-pale text-brown-soft"
          }`}
        >
          메뉴 관리
        </button>
        <button
          type="button"
          onClick={() => setTab("reviews")}
          className={`rounded-full px-5 py-2 text-sm transition ${
            tab === "reviews"
              ? "bg-brown text-cream"
              : "border border-wood-pale text-brown-soft"
          }`}
        >
          리뷰 관리
        </button>
      </div>

      {message && (
        <p className="mt-4 rounded-xl bg-butter/50 px-4 py-3 text-sm text-brown">
          {message}
        </p>
      )}

      {tab === "menus" && (
        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <form
            onSubmit={handleMenuSubmit}
            className="space-y-4 rounded-3xl border border-wood-pale/60 bg-cream p-6"
          >
            <h2 className="font-display text-2xl">
              {editingId ? "메뉴 수정" : "신규 메뉴 추가"}
            </h2>

            <Field label="메뉴명">
              <input
                required
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className={inputClass}
              />
            </Field>

            <Field label="가격 (원)">
              <input
                required
                type="number"
                min={0}
                value={form.price}
                onChange={(e) =>
                  setForm((f) => ({ ...f, price: Number(e.target.value) }))
                }
                className={inputClass}
              />
            </Field>

            <Field label="카테고리">
              <select
                value={form.category}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    category: e.target.value as MenuCategory,
                  }))
                }
                className={inputClass}
              >
                {MENU_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="설명">
              <textarea
                required
                rows={3}
                value={form.description}
                onChange={(e) =>
                  setForm((f) => ({ ...f, description: e.target.value }))
                }
                className={`${inputClass} resize-none`}
              />
            </Field>

            <Field label="이미지 URL">
              <input
                required
                value={form.image_url}
                onChange={(e) =>
                  setForm((f) => ({ ...f, image_url: e.target.value }))
                }
                className={inputClass}
                placeholder="https://..."
              />
            </Field>

            <Field label="태그">
              <select
                value={form.tag ?? ""}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    tag: (e.target.value || null) as MenuTag | null,
                  }))
                }
                className={inputClass}
              >
                <option value="">없음</option>
                <option value="BEST">BEST</option>
                <option value="NEW">NEW</option>
              </select>
            </Field>

            <label className="flex items-center gap-2 text-sm text-brown-soft">
              <input
                type="checkbox"
                checked={form.is_signature ?? false}
                onChange={(e) =>
                  setForm((f) => ({ ...f, is_signature: e.target.checked }))
                }
              />
              시그니처 메뉴로 표시
            </label>

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 rounded-full bg-brown py-3 text-cream disabled:opacity-60"
              >
                {editingId ? "수정 저장" : "메뉴 추가"}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-full border border-wood-pale px-5 py-3 text-brown-soft"
                >
                  취소
                </button>
              )}
            </div>
          </form>

          <div className="space-y-3">
            {menus.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-3 rounded-2xl border border-wood-pale/50 bg-cream p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-display text-xl text-brown">{item.name}</p>
                  <p className="text-sm text-wood">
                    {item.category} · {formatPrice(item.price)}
                    {item.tag ? ` · ${item.tag}` : ""}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => startEdit(item)}
                    className="rounded-full border border-wood/30 px-4 py-1.5 text-sm hover:bg-butter"
                  >
                    수정
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDeleteMenu(item.id)}
                    className="rounded-full border border-red-200 px-4 py-1.5 text-sm text-red-800 hover:bg-red-50"
                  >
                    삭제
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "reviews" && (
        <div className="mt-8 space-y-3">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="flex flex-col gap-3 rounded-2xl border border-wood-pale/50 bg-cream p-5 sm:flex-row sm:items-start sm:justify-between"
            >
              <div>
                <p className="font-display text-xl">
                  {review.author}{" "}
                  <span className="text-base text-gold">
                    {"★".repeat(review.rating)}
                  </span>
                </p>
                <p className="text-xs text-wood">{formatDate(review.created_at)}</p>
                <p className="mt-2 text-sm text-brown-soft">{review.content}</p>
              </div>
              <button
                type="button"
                onClick={() => void handleDeleteReview(review.id)}
                className="shrink-0 rounded-full border border-red-200 px-4 py-1.5 text-sm text-red-800 hover:bg-red-50"
              >
                삭제
              </button>
            </div>
          ))}
          {reviews.length === 0 && (
            <p className="py-10 text-center text-brown-soft">리뷰가 없습니다.</p>
          )}
        </div>
      )}
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block text-sm text-brown-soft">
      <span>{label}</span>
      {children}
    </label>
  );
}
