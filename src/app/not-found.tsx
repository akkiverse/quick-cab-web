import Link from "next/link";
import { BookThisButton } from "@/components/booking/BookThisButton";
import { RouteTicket } from "@/components/sections/RouteTicket";
import { getRoute } from "@/data/routes";

export default function NotFound() {
  const popular = ["deoghar-airport-to-baba-baidyanath-dham", "jasidih-junction-to-deoghar", "deoghar-to-basukinath"]
    .map((s) => getRoute(s))
    .filter((r) => r !== undefined);
  return (
    <div className="container-page py-16 md:py-24">
      <p className="font-display text-[4rem] leading-none text-saffron">404</p>
      <h1 className="mt-3 text-[2.4rem] md:text-[3rem]">This road doesn&rsquo;t go anywhere</h1>
      <p className="mt-3 max-w-xl text-[1.125rem] text-ink-3">
        The page may have moved, or the link has a typo. Here are the trips most people are looking for.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <BookThisButton prefill={{}} className="btn btn-wa">
          Book a ride
        </BookThisButton>
        <Link href="/" className="btn btn-outline">
          Go to the home page
        </Link>
        <Link href="/routes" className="btn btn-outline">
          See all routes
        </Link>
      </div>
      <div className="mt-10 grid gap-3">
        {popular.map((r) => (
          <RouteTicket key={r.slug} route={r} />
        ))}
      </div>
    </div>
  );
}
