import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { BookingWidget } from "@/components/booking/BookingWidget";
import { CallButton } from "@/components/booking/CallButton";
import { FaqList } from "@/components/sections/FaqList";
import { PageHeader } from "@/components/sections/PageHeader";
import { generalFaqs } from "@/data/faqs";
import { siteConfig } from "@/data/siteConfig";
import { activePhone, activeWhatsappNumber } from "@/lib/whatsapp";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact us",
  description: "Book on WhatsApp, call, or send a partner enquiry. Based in Deoghar, Jharkhand.",
  path: "/contact",
  indexable: true,
});

export default function ContactPage() {
  const wa = activeWhatsappNumber();
  const phone = activePhone();
  return (
    <>
      <PageHeader
        title="Contact"
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
        intro="The fastest way to book is the WhatsApp form. It writes the message for you."
        showTemple={false}
      />
      <div className="container-page grid gap-10 py-12 md:py-14 lg:grid-cols-[1fr_25rem]">
        <div className="space-y-10">
          <ul className="grid gap-4 sm:grid-cols-2">
            <li className="rounded-[var(--radius-card)] bg-card p-5 ring-1 ring-line">
              <MessageCircle className="text-wa" aria-hidden="true" />
              <h2 className="mt-2 font-sans text-[1.125rem] font-semibold">WhatsApp</h2>
              <p className="mt-1 text-ink-3">
                {wa ? "Use the booking form on this page; it opens WhatsApp with your trip details." : "Opens at launch. Try the booking form to see how it will work."}
              </p>
            </li>
            <li className="rounded-[var(--radius-card)] bg-card p-5 ring-1 ring-line">
              <Phone className="text-saffron-deep" aria-hidden="true" />
              <h2 className="mt-2 font-sans text-[1.125rem] font-semibold">Phone</h2>
              <p className="mt-1 text-ink-3">{phone ? `Call ${phone}.` : "Calling opens at launch."}</p>
              <div className="mt-3">
                <CallButton className="btn btn-outline" label="Call" popoverAlign="left" />
              </div>
            </li>
            <li className="rounded-[var(--radius-card)] bg-card p-5 ring-1 ring-line">
              <MapPin className="text-saffron-deep" aria-hidden="true" />
              <h2 className="mt-2 font-sans text-[1.125rem] font-semibold">Base</h2>
              <p className="mt-1 text-ink-3">
                {siteConfig.address.city}, {siteConfig.address.state}. We come to you: airport, station, hotel or home.
              </p>
            </li>
            <li className="rounded-[var(--radius-card)] bg-card p-5 ring-1 ring-line">
              <Clock className="text-saffron-deep" aria-hidden="true" />
              <h2 className="mt-2 font-sans text-[1.125rem] font-semibold">Hours</h2>
              <p className="mt-1 text-ink-3">{siteConfig.hours}.</p>
            </li>
          </ul>
          <p className="rounded-xl bg-saffron-wash px-4 py-3 text-ink-3 ring-1 ring-saffron-line">
            Car owner, driver, guide, hotel or investor?{" "}
            <Link href="/partner-with-us" className="font-semibold text-ink underline underline-offset-2">
              Send a partner enquiry
            </Link>
            .
          </p>
          <section aria-labelledby="faq-h">
            <h2 id="faq-h" className="text-[1.75rem]">
              Common questions
            </h2>
            <div className="mt-4">
              <FaqList faqs={generalFaqs.slice(0, 5)} />
            </div>
          </section>
        </div>
        <div className="lg:sticky lg:top-24 lg:self-start">
          <BookingWidget heading="Send a booking request" />
        </div>
      </div>
    </>
  );
}
