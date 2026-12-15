import { PageHeader } from "@/components/sections/PageHeader";
import { siteConfig } from "@/data/siteConfig";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy",
  description: "This site stores nothing about you on a server. Booking details go only into the WhatsApp message you choose to send.",
  path: "/privacy",
});

export default function PrivacyPage() {
  const prototype = siteConfig.mode === "prototype";
  return (
    <>
      <PageHeader
        title="Privacy"
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Privacy", path: "/privacy" },
        ]}
        intro="Short version: this site stores nothing about you on a server."
        showTemple={false}
      />
      <div className="container-page max-w-3xl space-y-6 py-12 text-[1.0625rem] leading-relaxed text-ink-3 md:py-14">
        <h2 className="text-[1.6rem] text-ink">What happens to the details you type</h2>
        <p>
          The booking form builds a WhatsApp message in your browser. Nothing you type is sent to our servers.
          {prototype
            ? " In this prototype the message is only shown to you as a preview; you can copy it, and nothing is sent anywhere."
            : " The message goes only to us, and only when you press send in WhatsApp."}
        </p>
        <p>
          While you fill in the form, its contents are kept in your browser&rsquo;s session storage so that going back a page does
          not wipe it. This clears when you close the tab.
        </p>
        <h2 className="text-[1.6rem] text-ink">Demo reviews</h2>
        <p>
          Reviews you write on the {prototype ? "demo " : ""}review form are saved only in your own browser (local storage) and are
          never sent to a server. Use &ldquo;Remove my demo reviews&rdquo; on the reviews page to delete them, or clear your browser
          data.
        </p>
        <h2 className="text-[1.6rem] text-ink">Tracking</h2>
        <p>This site has no advertising trackers and no analytics. If that changes, this page will say so first.</p>
        <h2 className="text-[1.6rem] text-ink">Questions</h2>
        <p>Ask us on WhatsApp once booking opens, or through the partner enquiry form.</p>
      </div>
    </>
  );
}
