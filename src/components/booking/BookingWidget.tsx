"use client";

import { CalendarDays, Clock, Luggage, MapPin, Plane, Users } from "lucide-react";
import { useEffect, useId, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { dropPresets, hubPickups, landmarkPickups, pickupPresets, tripTypeLabels } from "@/data/bookingOptions";
import { fleet } from "@/data/fleet";
import { siteConfig } from "@/data/siteConfig";
import { tours } from "@/data/tours";
import type { TripType } from "@/data/types";
import { PREFILL_EVENT, prefillFromSearch, type BookingPrefill } from "@/lib/booking-events";
import { cameBackViaHistory, isSamePageLink } from "@/lib/booking-restore";
import { defaultTripDateTime, todayLocalIso } from "@/lib/datetime";
import { buildBookingMessage, makeBookingRef } from "@/lib/whatsapp";
import { Dialog } from "@/components/ui/Dialog";
import { MessagePreview } from "@/components/ui/MessagePreview";

interface FormState {
  tripType: TripType;
  pickup: string;
  pickupOther: string;
  landmark: string;
  drop: string;
  dropOther: string;
  tour: string;
  date: string;
  time: string;
  flight: string;
  car: string;
  passengers: string;
  bags: string;
  returnTrip: boolean;
  returnDate: string;
  guide: boolean;
  name: string;
  notes: string;
}

type Errors = Partial<Record<keyof FormState, string>>;

const SUGGEST = "suggest";
const SHORT_TRIP: Record<TripType, string> = { transfer: "Airport / Station", local: "Local darshan", outstation: "Outstation" };
const OTHER = "Other";
const availableFleet = fleet.filter((v) => v.available);
// Guide option: always shown in the prototype; in live mode only when the service is on.
const guideOffered = siteConfig.mode === "prototype" || siteConfig.operations.guideService;

function matchPreset(value: string | undefined, presets: readonly string[]): { preset: string; other: string } {
  if (!value) return { preset: "", other: "" };
  const hit = presets.find((p) => p.toLowerCase() === value.toLowerCase());
  return hit ? { preset: hit, other: "" } : { preset: OTHER, other: value };
}

function applyPrefill(base: FormState, p: BookingPrefill): FormState {
  const next = { ...base };
  if (p.tripType) next.tripType = p.tripType;
  if (p.pickup) {
    const m = matchPreset(p.pickup, pickupPresets);
    next.pickup = m.preset;
    next.pickupOther = m.other;
  }
  if (p.drop) {
    const m = matchPreset(p.drop, dropPresets);
    next.drop = m.preset;
    next.dropOther = m.other;
  }
  if (p.tour && tours.some((t) => t.slug === p.tour)) {
    next.tour = p.tour;
    if (!p.tripType) next.tripType = "local";
  }
  if (p.car && (p.car === SUGGEST || availableFleet.some((v) => v.id === p.car))) next.car = p.car;
  return next;
}

function emptyState(): FormState {
  return {
    tripType: "transfer",
    pickup: "",
    pickupOther: "",
    landmark: "",
    drop: "",
    dropOther: "",
    tour: "",
    date: "",
    time: "",
    flight: "",
    car: SUGGEST,
    passengers: "2",
    bags: "",
    returnTrip: false,
    returnDate: "",
    guide: false,
    name: "",
    notes: "",
  };
}

const subscribeNoop = () => () => {};

export interface BookingWidgetProps {
  defaults?: BookingPrefill;
  heading?: string;
  subheading?: string;
  variant?: "card" | "plain";
  /** Disable the #book anchor (used inside the booking sheet). */
  anchor?: boolean;
}

/**
 * Booking widget. Renders the same fields on the server and client, then after
 * hydration remounts with client-only state (saved form, ?query prefill, default time).
 */
export function BookingWidget(props: BookingWidgetProps) {
  const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);
  // The #book anchor lives on this wrapper so it survives the post-hydration remount
  // (the floating button and "Book this" buttons look it up).
  return (
    <div id={props.anchor === false ? undefined : "book"}>
      <BookingForm key={isClient ? "client" : "server"} hydrated={isClient} {...props} />
    </div>
  );
}

function storageKey(): string {
  return `qcs-booking:${window.location.pathname}`;
}

function withDefaultTime(state: FormState): FormState {
  const next = { ...state };
  const today = todayLocalIso();
  if (!next.date || next.date < today) {
    const d = defaultTripDateTime();
    next.date = d.date;
    next.time = next.time || d.time;
  }
  if (!next.time) next.time = defaultTripDateTime().time;
  return next;
}

/** A fresh form: the page's own defaults plus a sensible date and time. */
function freshState(defaults?: BookingPrefill): FormState {
  return withDefaultTime(applyPrefill(emptyState(), defaults ?? {}));
}

function initialState(hydrated: boolean, defaults?: BookingPrefill): FormState {
  let state = applyPrefill(emptyState(), defaults ?? {});
  if (!hydrated) return state;
  // Saved details come back only after Back/Forward; any link click starts fresh.
  if (cameBackViaHistory()) {
    try {
      const saved = window.sessionStorage.getItem(storageKey());
      if (saved) state = { ...state, ...(JSON.parse(saved) as Partial<FormState>) };
    } catch {
      // storage unavailable (private mode); ignore
    }
  }
  state = applyPrefill(state, prefillFromSearch(window.location.search));
  return withDefaultTime(state);
}

function BookingForm({
  defaults,
  heading = "Plan your ride",
  subheading,
  variant = "card",
  anchor = true,
  hydrated,
}: BookingWidgetProps & { hydrated: boolean }) {
  const uid = useId();
  const [form, setForm] = useState<FormState>(() => initialState(hydrated, defaults));
  const [errors, setErrors] = useState<Errors>({});
  const [preview, setPreview] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // Persist form state so back-navigation does not lose it.
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.sessionStorage.setItem(storageKey(), JSON.stringify(form));
    } catch {
      // ignore
    }
  }, [form, hydrated]);

  // After a client-side navigation with ?query, apply it once the URL has updated.
  useEffect(() => {
    if (!hydrated || !anchor) return;
    const p = prefillFromSearch(window.location.search);
    if (!Object.keys(p).length) return;
    const t = window.setTimeout(() => setForm((f) => applyPrefill(f, p)), 0);
    return () => window.clearTimeout(t);
  }, [hydrated, anchor]);

  // Clicking a link to the page already on screen (Home or the logo on the home page,
  // a breadcrumb to this page…) resets the form instead of doing nothing.
  useEffect(() => {
    if (!anchor) return;
    const onClick = (e: MouseEvent) => {
      // No defaultPrevented check: Next's <Link> always prevents the default click.
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!(a instanceof HTMLAnchorElement) || !isSamePageLink(a, window.location)) return;
      setForm(freshState(defaults));
      setErrors({});
      setPreview(null);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [anchor, defaults]);

  // "Book this" buttons elsewhere on the page prefill this widget.
  useEffect(() => {
    if (!anchor) return;
    const onPrefill = (e: Event) => {
      const detail = (e as CustomEvent<BookingPrefill>).detail ?? {};
      setForm((f) => applyPrefill(f, detail));
      setErrors({});
    };
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill);
  }, [anchor]);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const id = (name: string) => `${uid}-${name}`;
  const pickupValue = form.pickup === OTHER ? form.pickupOther.trim() : form.pickup;
  const dropValue = form.drop === OTHER ? form.dropOther.trim() : form.drop;
  const showFlight = hubPickups.has(form.pickup);
  const showLandmark = landmarkPickups.has(form.pickup);
  const isLocal = form.tripType === "local";
  const isOutstation = form.tripType === "outstation";
  const minDate = hydrated ? todayLocalIso() : undefined;

  function validate(): Errors {
    const e: Errors = {};
    if (!form.pickup) e.pickup = "Choose where we pick you up.";
    else if (form.pickup === OTHER && form.pickupOther.trim().length < 3) e.pickupOther = "Type the pickup place.";
    if (isLocal) {
      if (!form.tour) e.tour = "Choose a tour or package.";
    } else if (!form.drop) e.drop = "Choose where you are going.";
    else if (form.drop === OTHER && form.dropOther.trim().length < 3) e.dropOther = "Type the destination.";
    if (!form.date) e.date = "Choose a date.";
    else if (form.date < todayLocalIso()) e.date = "Choose today or a later date.";
    if (!form.time) e.time = "Choose a pickup time.";
    const pax = Number(form.passengers);
    if (!Number.isInteger(pax) || pax < 1 || pax > 20) e.passengers = "Enter 1 to 20 passengers.";
    if (form.bags && (!Number.isInteger(Number(form.bags)) || Number(form.bags) < 0 || Number(form.bags) > 30))
      e.bags = "Enter a number of bags, or leave blank.";
    if (isOutstation && form.returnTrip && form.returnDate && form.returnDate < form.date)
      e.returnDate = "Return date must be on or after the trip date.";
    return e;
  }

  function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    const firstKey = Object.keys(e)[0];
    if (firstKey) {
      const el = formRef.current?.querySelector<HTMLElement>(`[data-field="${firstKey}"]`);
      el?.focus();
      return;
    }
    const tour = tours.find((t) => t.slug === form.tour);
    const vehicle = availableFleet.find((v) => v.id === form.car);
    const message = buildBookingMessage({
      reference: makeBookingRef(new Date()),
      tripType: form.tripType,
      pickup: pickupValue,
      pickupLandmark: showLandmark ? form.landmark : undefined,
      drop: isLocal ? undefined : dropValue,
      tour: isLocal || isOutstation ? tour?.name : undefined,
      date: form.date,
      time: form.time,
      flightOrTrain: showFlight ? form.flight : undefined,
      car: vehicle ? `${vehicle.label} (${vehicle.examples.join(" / ")})` : "Suggest the best car",
      passengers: Number(form.passengers),
      bags: form.bags ? Number(form.bags) : null,
      returnTrip: isOutstation ? form.returnTrip : false,
      returnDate: isOutstation && form.returnTrip ? form.returnDate : undefined,
      guide: guideOffered ? form.guide : undefined,
      name: form.name,
      notes: form.notes,
      pageUrl: `${window.location.origin}${window.location.pathname}`,
    });
    setPreview(message);
  }

  const err = (key: keyof FormState) =>
    errors[key] ? (
      <p id={id(`${key}-err`)} className="field-error">
        {errors[key]}
      </p>
    ) : null;
  const aria = (key: keyof FormState) =>
    errors[key] ? { "aria-invalid": true as const, "aria-describedby": id(`${key}-err`) } : {};

  const wrapper =
    variant === "card"
      ? "rounded-[18px] bg-card p-5 text-ink shadow-[0_24px_60px_-28px_rgb(15_23_42/0.55)] ring-1 ring-ink/5 sm:p-6"
      : "text-ink";

  return (
    <section aria-labelledby={id("h")} className={wrapper}>
      <div className="mb-4">
        <h2 id={id("h")} className="font-display text-[1.6rem] leading-tight">
          {heading}
        </h2>
        {subheading ? <p className="mt-1 text-[0.9375rem] text-muted">{subheading}</p> : null}
      </div>

      <form ref={formRef} noValidate onSubmit={onSubmit} className="space-y-4">
        <fieldset>
          <legend className="sr-only">Trip type</legend>
          <div className="grid grid-cols-3 gap-1 rounded-xl bg-paper p-1 ring-1 ring-line">
            {(Object.keys(tripTypeLabels) as TripType[]).map((t, i) => (
              <label
                key={t}
                className={`flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg px-1.5 text-center text-[0.8125rem] font-semibold leading-tight sm:text-[0.875rem] ${
                  form.tripType === t ? "bg-ink text-white" : "text-ink-3 hover:bg-white"
                }`}
              >
                <input
                  type="radio"
                  name={id("trip")}
                  value={t}
                  checked={form.tripType === t}
                  onChange={() => set("tripType", t)}
                  className="sr-only"
                  {...(i === 0 ? { "data-first-field": true } : {})}
                />
                <span className="sm:hidden">{SHORT_TRIP[t]}</span>
                <span className="hidden sm:inline">{tripTypeLabels[t]}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor={id("pickup")} className="field-label">
            <MapPin size={15} className="mr-1 inline -translate-y-px text-saffron-deep" aria-hidden="true" />
            Pickup
          </label>
          <select
            id={id("pickup")}
            data-field="pickup"
            className="field"
            value={form.pickup}
            onChange={(e) => set("pickup", e.target.value)}
            {...aria("pickup")}
          >
            <option value="">Choose pickup point</option>
            {pickupPresets.map((p) => (
              <option key={p} value={p}>
                {p === OTHER ? "Other (type it)" : p}
              </option>
            ))}
          </select>
          {err("pickup")}
          {form.pickup === OTHER ? (
            <div className="mt-2">
              <label htmlFor={id("pickupOther")} className="sr-only">
                Pickup place
              </label>
              <input
                id={id("pickupOther")}
                data-field="pickupOther"
                className="field"
                placeholder="e.g. Dhanbad Junction, Patna Airport"
                value={form.pickupOther}
                maxLength={120}
                onChange={(e) => set("pickupOther", e.target.value)}
                {...aria("pickupOther")}
              />
              {err("pickupOther")}
            </div>
          ) : null}
          {showLandmark ? (
            <div className="mt-2">
              <label htmlFor={id("landmark")} className="sr-only">
                Landmark
              </label>
              <input
                id={id("landmark")}
                className="field"
                placeholder="Hotel name or nearby landmark"
                value={form.landmark}
                maxLength={120}
                onChange={(e) => set("landmark", e.target.value)}
              />
            </div>
          ) : null}
        </div>

        {showFlight ? (
          <div>
            <label htmlFor={id("flight")} className="field-label">
              <Plane size={15} className="mr-1 inline -translate-y-px text-saffron-deep" aria-hidden="true" />
              Flight or train number <span className="font-normal text-muted">(optional)</span>
            </label>
            <input
              id={id("flight")}
              className="field"
              placeholder="e.g. 6E 1234 or 12333"
              value={form.flight}
              maxLength={40}
              onChange={(e) => set("flight", e.target.value)}
            />
          </div>
        ) : null}

        {isLocal ? (
          <div>
            <label htmlFor={id("tour")} className="field-label">
              Tour or package
            </label>
            <select
              id={id("tour")}
              data-field="tour"
              className="field"
              value={form.tour}
              onChange={(e) => set("tour", e.target.value)}
              {...aria("tour")}
            >
              <option value="">Choose a tour</option>
              {tours.map((t) => (
                <option key={t.slug} value={t.slug}>
                  {t.name}
                </option>
              ))}
            </select>
            {err("tour")}
          </div>
        ) : (
          <div>
            <label htmlFor={id("drop")} className="field-label">
              <MapPin size={15} className="mr-1 inline -translate-y-px text-saffron-deep" aria-hidden="true" />
              Drop / destination
            </label>
            <select
              id={id("drop")}
              data-field="drop"
              className="field"
              value={form.drop}
              onChange={(e) => set("drop", e.target.value)}
              {...aria("drop")}
            >
              <option value="">Choose destination</option>
              {dropPresets.map((p) => (
                <option key={p} value={p}>
                  {p === OTHER ? "Other (type it)" : p}
                </option>
              ))}
            </select>
            {err("drop")}
            {form.drop === OTHER ? (
              <div className="mt-2">
                <label htmlFor={id("dropOther")} className="sr-only">
                  Destination
                </label>
                <input
                  id={id("dropOther")}
                  data-field="dropOther"
                  className="field"
                  placeholder="e.g. AIIMS Deoghar, Tarapith"
                  value={form.dropOther}
                  maxLength={120}
                  onChange={(e) => set("dropOther", e.target.value)}
                  {...aria("dropOther")}
                />
                {err("dropOther")}
              </div>
            ) : null}
          </div>
        )}

        {isOutstation ? (
          <div>
            <label htmlFor={id("tourOpt")} className="field-label">
              Package <span className="font-normal text-muted">(optional)</span>
            </label>
            <select id={id("tourOpt")} className="field" value={form.tour} onChange={(e) => set("tour", e.target.value)}>
              <option value="">No package, just the ride</option>
              {tours.map((t) => (
                <option key={t.slug} value={t.slug}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>
        ) : null}

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor={id("date")} className="field-label">
              <CalendarDays size={15} className="mr-1 inline -translate-y-px text-saffron-deep" aria-hidden="true" />
              Date
            </label>
            <input
              id={id("date")}
              data-field="date"
              type="date"
              className="field"
              min={minDate}
              value={form.date}
              onChange={(e) => set("date", e.target.value)}
              {...aria("date")}
            />
            {err("date")}
          </div>
          <div>
            <label htmlFor={id("time")} className="field-label">
              <Clock size={15} className="mr-1 inline -translate-y-px text-saffron-deep" aria-hidden="true" />
              Time
            </label>
            <input
              id={id("time")}
              data-field="time"
              type="time"
              className="field"
              value={form.time}
              onChange={(e) => set("time", e.target.value)}
              {...aria("time")}
            />
            {err("time")}
          </div>
        </div>

        <div>
          <label htmlFor={id("car")} className="field-label">
            Car
          </label>
          <select id={id("car")} className="field" value={form.car} onChange={(e) => set("car", e.target.value)}>
            <option value={SUGGEST}>Suggest the best car for us</option>
            {availableFleet.map((v) => (
              <option key={v.id} value={v.id}>
                {v.label} ({v.examples.join(" / ")}) · {v.seats} seats
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor={id("passengers")} className="field-label">
              <Users size={15} className="mr-1 inline -translate-y-px text-saffron-deep" aria-hidden="true" />
              Passengers
            </label>
            <input
              id={id("passengers")}
              data-field="passengers"
              type="number"
              inputMode="numeric"
              min={1}
              max={20}
              className="field"
              value={form.passengers}
              onChange={(e) => set("passengers", e.target.value)}
              {...aria("passengers")}
            />
            {err("passengers")}
          </div>
          <div>
            <label htmlFor={id("bags")} className="field-label">
              <Luggage size={15} className="mr-1 inline -translate-y-px text-saffron-deep" aria-hidden="true" />
              Bags <span className="font-normal text-muted">(optional)</span>
            </label>
            <input
              id={id("bags")}
              data-field="bags"
              type="number"
              inputMode="numeric"
              min={0}
              max={30}
              className="field"
              value={form.bags}
              onChange={(e) => set("bags", e.target.value)}
              {...aria("bags")}
            />
            {err("bags")}
          </div>
        </div>

        {isOutstation ? (
          <div className="rounded-xl bg-paper p-3 ring-1 ring-line">
            <label className="flex min-h-[44px] cursor-pointer items-center gap-3 text-[0.9375rem] font-semibold">
              <input
                type="checkbox"
                className="h-5 w-5 accent-[#B45309]"
                checked={form.returnTrip}
                onChange={(e) => set("returnTrip", e.target.checked)}
              />
              Return trip
            </label>
            {form.returnTrip ? (
              <div className="mt-1">
                <label htmlFor={id("returnDate")} className="field-label">
                  Return date <span className="font-normal text-muted">(blank = same day)</span>
                </label>
                <input
                  id={id("returnDate")}
                  data-field="returnDate"
                  type="date"
                  className="field"
                  min={form.date || minDate}
                  value={form.returnDate}
                  onChange={(e) => set("returnDate", e.target.value)}
                  {...aria("returnDate")}
                />
                {err("returnDate")}
              </div>
            ) : null}
          </div>
        ) : null}

        {guideOffered ? (
          <label className="flex min-h-[44px] cursor-pointer items-center gap-3 text-[0.9375rem]">
            <input
              type="checkbox"
              className="h-5 w-5 accent-[#B45309]"
              checked={form.guide}
              onChange={(e) => set("guide", e.target.checked)}
            />
            <span>
              <span className="font-semibold">Add local tourist guide</span>{" "}
              <span lang="hi" className="text-muted">
                · स्थानीय गाइड
              </span>
            </span>
          </label>
        ) : null}

        <details className="group rounded-xl ring-1 ring-line">
          <summary className="flex min-h-[44px] cursor-pointer items-center px-3 text-[0.9375rem] font-semibold text-ink-3">
            Add your name and a note <span className="ml-1 font-normal text-muted">(optional)</span>
          </summary>
          <div className="space-y-3 px-3 pb-3">
            <div>
              <label htmlFor={id("name")} className="field-label">
                Name
              </label>
              <input
                id={id("name")}
                className="field"
                autoComplete="name"
                maxLength={60}
                value={form.name}
                onChange={(e) => set("name", e.target.value)}
              />
            </div>
            <div>
              <label htmlFor={id("notes")} className="field-label">
                Notes
              </label>
              <textarea
                id={id("notes")}
                className="field min-h-[84px]"
                maxLength={400}
                placeholder="Elderly passenger, wheelchair, child seat, pure-veg food stop…"
                value={form.notes}
                onChange={(e) => set("notes", e.target.value)}
              />
            </div>
          </div>
        </details>

        <div>
          <button type="submit" className="btn btn-wa w-full flex-col gap-0 py-2.5 text-[1.0625rem]">
            <span>Book on WhatsApp</span>
            <span lang="hi" className="text-[0.8125rem] font-normal opacity-90">
              व्हाट्सऐप पर बुक करें
            </span>
          </button>
          {siteConfig.mode === "prototype" ? (
            <p className="mt-2 text-center text-[0.8125rem] text-muted">
              Prototype: you&rsquo;ll see a preview of the message. Nothing is sent or stored on a server.
            </p>
          ) : null}
        </div>
      </form>

      <Dialog open={preview !== null} onClose={() => setPreview(null)} title="Your booking request (demo)">
        {preview ? (
          <MessagePreview
            message={preview}
            note="On the live site this goes straight to our dispatch team on WhatsApp, and you get the driver's details before pickup."
          />
        ) : null}
      </Dialog>
    </section>
  );
}
