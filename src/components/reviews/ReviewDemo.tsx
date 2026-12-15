"use client";

import { CheckCircle2 } from "lucide-react";
import { useId, useState, useSyncExternalStore, type FormEvent } from "react";
import type { Review } from "@/data/types";
import { toLocalIsoDate } from "@/lib/datetime";
import { ReviewCard } from "./ReviewCard";

// Demo review form. Saves ONLY to this browser's localStorage ("qcs-demo-reviews").
// Nothing is sent to any server.

const KEY = "qcs-demo-reviews";
const EMPTY: DemoReview[] = [];

interface DemoReview {
  id: string;
  name: string;
  city: string;
  tripType: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  date: string;
}

const listeners = new Set<() => void>();
let cacheRaw: string | null | undefined;
let cacheVal: DemoReview[] = EMPTY;

function readStore(): DemoReview[] {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(KEY);
  } catch {
    return EMPTY;
  }
  if (raw !== cacheRaw) {
    cacheRaw = raw;
    try {
      const parsed = raw ? (JSON.parse(raw) as DemoReview[]) : EMPTY;
      cacheVal = Array.isArray(parsed) ? parsed : EMPTY;
    } catch {
      cacheVal = EMPTY;
    }
  }
  return cacheVal;
}

function writeStore(list: DemoReview[]) {
  try {
    if (list.length) window.localStorage.setItem(KEY, JSON.stringify(list));
    else window.localStorage.removeItem(KEY);
  } catch {
    // storage full or blocked
  }
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => e.key === KEY && cb();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

const TRIP_TYPES = [
  "Airport / station pickup",
  "Local darshan",
  "Basukinath / twin-temple day",
  "Outstation trip",
  "Bodh Gaya–Rajgir–Nalanda circuit",
  "Shravani Mela",
];

type Errors = Partial<Record<"name" | "tripType" | "rating" | "text", string>>;

export function ReviewDemo() {
  const uid = useId();
  const mine = useSyncExternalStore(subscribe, readStore, () => EMPTY);
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [tripType, setTripType] = useState("");
  const [rating, setRating] = useState(0);
  const [text, setText] = useState("");
  const [consent, setConsent] = useState(true);
  const [errors, setErrors] = useState<Errors>({});
  const [toast, setToast] = useState<string | null>(null);

  const id = (s: string) => `${uid}-${s}`;

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    const errs: Errors = {};
    if (name.trim().length < 2) errs.name = "Enter your name.";
    if (!tripType) errs.tripType = "Choose your trip type.";
    if (rating < 1) errs.rating = "Choose a star rating.";
    const len = text.trim().length;
    if (len < 20) errs.text = `Write at least 20 characters (${len} so far).`;
    else if (len > 500) errs.text = "Keep it under 500 characters.";
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(id(Object.keys(errs)[0]!))?.focus();
      return;
    }
    if (consent) {
      const review: DemoReview = {
        id: `demo-${Date.now()}`,
        name: name.trim().slice(0, 40),
        city: city.trim().slice(0, 40),
        tripType,
        rating: rating as DemoReview["rating"],
        text: text.trim(),
        date: toLocalIsoDate(new Date()),
      };
      writeStore([review, ...readStore()]);
      setToast("Thank you! On the live site, reviews are checked before they appear.");
    } else {
      setToast("Thank you! You chose not to show this publicly, so it has not been added to the list.");
    }
    setName("");
    setCity("");
    setTripType("");
    setRating(0);
    setText("");
    setConsent(true);
    window.setTimeout(() => setToast(null), 6000);
  }

  return (
    <div>
      {mine.length ? (
        <div className="mb-6 space-y-4" aria-live="polite">
          {mine.map((r) => (
            <ReviewCard
              key={r.id}
              review={{ ...r, city: r.city || undefined, source: "other", sample: true, permission: false } as Review}
              badge={
                <span className="rounded-full bg-ink px-2 py-0.5 text-[0.75rem] font-semibold leading-tight text-white">
                  Your review · demo · saved only on this device
                </span>
              }
            />
          ))}
          <button
            type="button"
            className="text-[0.9375rem] font-semibold text-saffron-deep underline underline-offset-2 hover:no-underline"
            onClick={() => writeStore([])}
          >
            Remove my demo reviews
          </button>
        </div>
      ) : null}

      <form noValidate onSubmit={onSubmit} className="space-y-4 rounded-[var(--radius-card)] bg-card p-5 ring-1 ring-line sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={id("name")} className="field-label">
              Your name
            </label>
            <input
              id={id("name")}
              className="field"
              autoComplete="given-name"
              maxLength={40}
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? id("name-err") : undefined}
            />
            {errors.name ? (
              <p id={id("name-err")} className="field-error">
                {errors.name}
              </p>
            ) : null}
          </div>
          <div>
            <label htmlFor={id("city")} className="field-label">
              City <span className="font-normal text-muted">(optional)</span>
            </label>
            <input id={id("city")} className="field" maxLength={40} value={city} onChange={(e) => setCity(e.target.value)} />
          </div>
        </div>

        <div>
          <label htmlFor={id("tripType")} className="field-label">
            Trip type
          </label>
          <select
            id={id("tripType")}
            className="field"
            value={tripType}
            onChange={(e) => setTripType(e.target.value)}
            aria-invalid={errors.tripType ? true : undefined}
            aria-describedby={errors.tripType ? id("tripType-err") : undefined}
          >
            <option value="">Choose a trip type</option>
            {TRIP_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          {errors.tripType ? (
            <p id={id("tripType-err")} className="field-error">
              {errors.tripType}
            </p>
          ) : null}
        </div>

        <fieldset aria-describedby={errors.rating ? id("rating-err") : undefined}>
          <legend className="field-label">Your rating</legend>
          <div className="flex flex-wrap gap-1.5">
            {[1, 2, 3, 4, 5].map((n) => (
              <label
                key={n}
                className={`inline-flex h-11 min-w-11 cursor-pointer items-center justify-center rounded-lg px-2 text-[1.35rem] ring-1 ring-line has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-saffron ${
                  n <= rating ? "bg-saffron-wash text-saffron" : "bg-white text-line-strong"
                }`}
              >
                <input
                  id={n === 1 ? id("rating") : undefined}
                  type="radio"
                  name={id("rating-group")}
                  value={n}
                  checked={rating === n}
                  onChange={() => {
                    setRating(n);
                    setErrors((e) => ({ ...e, rating: undefined }));
                  }}
                  className="sr-only"
                />
                <span aria-hidden="true">★</span>
                <span className="sr-only">
                  {n} {n === 1 ? "star" : "stars"}
                </span>
              </label>
            ))}
          </div>
          {errors.rating ? (
            <p id={id("rating-err")} className="field-error">
              {errors.rating}
            </p>
          ) : null}
        </fieldset>

        <div>
          <label htmlFor={id("text")} className="field-label">
            Your review
          </label>
          <textarea
            id={id("text")}
            className="field min-h-[120px]"
            maxLength={500}
            value={text}
            onChange={(e) => setText(e.target.value)}
            aria-invalid={errors.text ? true : undefined}
            aria-describedby={`${id("text-count")}${errors.text ? ` ${id("text-err")}` : ""}`}
            placeholder="What was the driver like? Was the car clean and on time?"
          />
          <p id={id("text-count")} className="mt-1 text-right text-[0.8125rem] text-muted">
            {text.trim().length} / 500
          </p>
          {errors.text ? (
            <p id={id("text-err")} className="field-error">
              {errors.text}
            </p>
          ) : null}
        </div>

        <label className="flex min-h-[44px] cursor-pointer items-start gap-3 text-[0.9375rem]">
          <input
            type="checkbox"
            className="mt-1 h-5 w-5 shrink-0 accent-[#B45309]"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
          />
          <span>
            <span className="font-semibold">Show my review publicly.</span>{" "}
            <span className="text-muted">The live site will ask for this consent before publishing any review.</span>
          </span>
        </label>

        <button type="submit" className="btn btn-ink w-full sm:w-auto">
          Post review (demo)
        </button>
        <p className="text-[0.8125rem] text-muted">Demo only: your review is saved in this browser and is never sent to a server.</p>
      </form>

      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center px-4 md:bottom-8">
        {toast ? (
          <p className="pointer-events-auto flex max-w-md items-start gap-2 rounded-xl bg-ink px-4 py-3 text-[0.9375rem] text-white shadow-2xl">
            <CheckCircle2 size={20} className="mt-0.5 shrink-0 text-[#FBBF24]" aria-hidden="true" />
            {toast}
          </p>
        ) : null}
      </div>
    </div>
  );
}
