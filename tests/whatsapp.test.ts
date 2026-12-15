import { describe, expect, it } from "vitest";
import {
  BOOKING_REF_PATTERN,
  buildBookingMessage,
  buildPartnerMessage,
  buildWhatsappUrl,
  formatTripDateTime,
  isPlaceholderNumber,
  isValidWhatsappNumber,
  makeBookingRef,
  type BookingInput,
} from "@/lib/whatsapp";

const base: BookingInput = {
  reference: "QC-1215-K7P2",
  tripType: "transfer",
  pickup: "Deoghar Airport (DGH)",
  drop: "Hotel near Baba Baidyanath Dham",
  date: "2026-12-15",
  time: "14:30",
  passengers: 4,
};

const textOf = (url: string) => url.split("?text=")[1]!;

describe("buildBookingMessage", () => {
  it("produces the agreed format, in order", () => {
    const msg = buildBookingMessage(
      { ...base, flightOrTrain: "6E 1234", car: "Family MPV (Ertiga)", bags: 3, guide: true, pageUrl: "https://example.com/routes/x" },
      { brandName: "Test Cabs" },
    );
    expect(msg).toBe(
      [
        "Booking request – Test Cabs",
        "Ref: QC-1215-K7P2",
        "Trip: Airport / Station pickup",
        "Pickup: Deoghar Airport (DGH)",
        "Flight/Train: 6E 1234",
        "Drop: Hotel near Baba Baidyanath Dham",
        "Date & time: Tue 15 Dec 2026, 2:30 PM",
        "Car: Family MPV (Ertiga)",
        "Passengers: 4 · Bags: 3",
        "Local guide: Yes",
        "Page: https://example.com/routes/x",
      ].join("\n"),
    );
  });

  it("leaves out optional fields that are empty", () => {
    const msg = buildBookingMessage({ ...base, pickupLandmark: "  ", flightOrTrain: "", name: "", notes: "   ", bags: null });
    expect(msg).not.toMatch(/Landmark:|Flight\/Train:|Name:|Notes:|Bags:|Local guide:|Page:|Return:/);
    expect(msg).toContain("Passengers: 4");
  });

  it("shows guide Yes and No, and nothing when the option is not offered", () => {
    expect(buildBookingMessage({ ...base, guide: true })).toContain("Local guide: Yes");
    expect(buildBookingMessage({ ...base, guide: false })).toContain("Local guide: No");
    expect(buildBookingMessage({ ...base })).not.toContain("Local guide");
  });

  it("uses Tour for local darshan and shows return details for outstation", () => {
    const local = buildBookingMessage({ ...base, tripType: "local", drop: undefined, tour: "Deoghar local darshan" });
    expect(local).toContain("Trip: Local darshan");
    expect(local).toContain("Tour: Deoghar local darshan");
    expect(local).not.toContain("Drop:");
    const out = buildBookingMessage({ ...base, tripType: "outstation", drop: "Patna", returnTrip: true, returnDate: "2026-12-17" });
    expect(out).toContain("Return: Thu 17 Dec 2026");
  });

  it("strips control characters but keeps newlines in notes", () => {
    const msg = buildBookingMessage({ ...base, notes: "Line one\u0007\nLine two" });
    expect(msg).toContain("Notes: Line one\nLine two");
  });
});

describe("WhatsApp URL encoding", () => {
  it("encodes & # + % and newlines", () => {
    const message = buildBookingMessage({ ...base, notes: "Bags & boxes #2 + 50% off\nSecond line" });
    const url = buildWhatsappUrl("919812345678", message);
    const encoded = textOf(url);
    expect(encoded).not.toMatch(/[&#+\s]/);
    expect(encoded).toContain("%26");
    expect(encoded).toContain("%23");
    expect(encoded).toContain("%2B");
    expect(encoded).toContain("%25");
    expect(encoded).toContain("%0A");
    expect(decodeURIComponent(encoded)).toBe(message);
  });

  it("round-trips Hindi text and emoji", () => {
    const message = buildBookingMessage({ ...base, name: "सुनीता देवी", notes: "माँ के लिए व्हीलचेयर 🙏" });
    const url = buildWhatsappUrl("919812345678", message);
    expect(url.startsWith("https://wa.me/919812345678?text=")).toBe(true);
    expect(decodeURIComponent(textOf(url))).toBe(message);
    expect(textOf(url)).not.toMatch(/[ऀ-ॿ]/);
  });
});

describe("booking reference", () => {
  it("follows QC-MMDD-XXXX", () => {
    const seq = [0, 0.3, 0.6, 0.99];
    let i = 0;
    const ref = makeBookingRef(new Date(2026, 11, 15, 10, 0), () => seq[i++ % seq.length]!);
    expect(ref).toMatch(BOOKING_REF_PATTERN);
    expect(ref.startsWith("QC-1215-")).toBe(true);
  });

  it("never uses confusing characters", () => {
    for (let n = 0; n < 200; n++) {
      const ref = makeBookingRef(new Date(2027, 0, 5));
      expect(ref).toMatch(/^QC-0105-[A-HJ-NP-Z2-9]{4}$/);
    }
  });
});

describe("number format", () => {
  it("accepts digits with country code only", () => {
    expect(isValidWhatsappNumber("919812345678")).toBe(true);
    expect(isValidWhatsappNumber("+919812345678")).toBe(false);
    expect(isValidWhatsappNumber("91 98123 45678")).toBe(false);
    expect(isValidWhatsappNumber("98123")).toBe(false);
    expect(isValidWhatsappNumber(null)).toBe(false);
  });

  it("rejects placeholders", () => {
    expect(isPlaceholderNumber("919999999999")).toBe(true);
    expect(isPlaceholderNumber("91XXXXXXXXXX")).toBe(true);
    expect(isPlaceholderNumber("910000000000")).toBe(true);
    expect(isPlaceholderNumber("919812345678")).toBe(false);
    expect(() => buildWhatsappUrl("919999999999", "hi")).toThrow();
    expect(() => buildWhatsappUrl("+919812345678", "hi")).toThrow();
  });
});

describe("date formatting", () => {
  it("formats dates and 12-hour times", () => {
    expect(formatTripDateTime("2026-12-15", "14:30")).toBe("Tue 15 Dec 2026, 2:30 PM");
    expect(formatTripDateTime("2027-07-19", "00:05")).toBe("Mon 19 Jul 2027, 12:05 AM");
    expect(formatTripDateTime("2027-01-01", "12:00")).toBe("Fri 1 Jan 2027, 12:00 PM");
  });
});

describe("partner message", () => {
  it("lists the interest and blank lines to fill", () => {
    const msg = buildPartnerMessage("Car owner", ["Name:", "City:"], { brandName: "Test Cabs", pageUrl: "https://x.test/p" });
    expect(msg).toBe("Partner interest – Test Cabs\nI am interested as: Car owner\nName:\nCity:\nPage: https://x.test/p");
  });
});
