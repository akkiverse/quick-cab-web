const STEPS = [
  { title: "Send your trip on WhatsApp", detail: "Fill in the form. It writes the message for you, with a booking reference." },
  { title: "Get a fixed fare and the driver's details", detail: "We confirm the fare, then send the driver's name, photo and car number before pickup." },
  { title: "Ride", detail: "Your driver meets you with a name card. Share live location with family if you like." },
];

export function HowItWorks() {
  return (
    <ol className="grid gap-6 md:grid-cols-3">
      {STEPS.map((s, i) => (
        <li key={s.title} className="relative">
          <span className="font-display text-[3rem] leading-none text-saffron" aria-hidden="true">
            {i + 1}
          </span>
          <h3 className="mt-2 text-[1.1875rem]">{s.title}</h3>
          <p className="mt-1 text-[0.98rem] text-ink-3">{s.detail}</p>
        </li>
      ))}
    </ol>
  );
}
