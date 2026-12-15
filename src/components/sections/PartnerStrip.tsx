import Link from "next/link";

export function PartnerStrip() {
  return (
    <section className="bg-saffron-deep text-white" aria-labelledby="partner-strip-h">
      <div className="container-page flex flex-col gap-5 py-12 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 id="partner-strip-h" className="text-[1.9rem] md:text-[2.3rem]">
            Own a car or drive professionally? Grow with us.
          </h2>
          <p lang="hi" className="mt-2 text-[1.0625rem] text-white/90">
            गाड़ी मालिक, ड्राइवर, गाइड और होटल पार्टनर: हमारी संस्थापक टीम से जुड़ें।
          </p>
        </div>
        <Link href="/partner-with-us" className="btn bg-white text-saffron-deep hover:bg-saffron-wash">
          See partner options
        </Link>
      </div>
    </section>
  );
}
