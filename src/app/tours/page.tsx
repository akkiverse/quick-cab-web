import { PageHeader } from "@/components/sections/PageHeader";
import { tours } from "@/data/tours";
import { buildMetadata } from "@/lib/seo";
import { TourFilter } from "./TourFilter";

export const metadata = buildMetadata({
  title: "Tours and packages from Deoghar",
  description: "Local darshan, the Baidyanath–Basukinath day, Ranchi arrivals, the Bodh Gaya–Rajgir–Nalanda circuit and Shravani Mela packages.",
  path: "/tours",
});

export default function ToursPage() {
  return (
    <>
      <PageHeader
        title="Tours and packages"
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Tours", path: "/tours" },
        ]}
        intro="One car and one driver for the whole trip. Add a local guide to any package."
      />
      <div className="container-page py-12 md:py-14">
        <TourFilter tours={tours} />
      </div>
    </>
  );
}
