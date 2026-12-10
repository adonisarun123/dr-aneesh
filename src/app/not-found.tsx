import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-site flex flex-col items-center py-28 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 text-4xl font-extrabold text-ink">Page not found</h1>
      <p className="mt-4 max-w-md text-muted">The page you are looking for may have moved. Try the home page or our treatments.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="rounded-full bg-brand-600 px-6 py-3 font-semibold text-white">Home</Link>
        <Link href="/services" className="rounded-full border border-line px-6 py-3 font-semibold text-ink">Treatments</Link>
        <Link href="/contact#appointment" className="rounded-full border border-line px-6 py-3 font-semibold text-ink">Book appointment</Link>
      </div>
    </section>
  );
}
