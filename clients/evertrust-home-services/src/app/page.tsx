import { clientInfo } from "./clientInfo";

export default function Home() {
  return (
    <div className="bg-background text-foreground">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 md:px-10">
        <p className="text-xl font-bold text-[var(--primary)]">
          {clientInfo.businessName}
        </p>
        <a
          href="#contact"
          className="rounded-full bg-[var(--accent)] px-5 py-2 text-sm font-semibold text-white transition hover:opacity-90"
        >
          Request Quote
        </a>
      </header>

      <main>
        <section className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-12 md:grid-cols-2 md:px-10 md:py-20">
          <div className="space-y-6">
            <p className="inline-flex rounded-full bg-white px-4 py-1 text-sm font-medium text-[var(--secondary)] ring-1 ring-[var(--secondary)]/20">
              {clientInfo.hero.eyebrow}
            </p>
            <h1 className="text-4xl leading-tight font-bold text-[var(--primary)] md:text-6xl">
              {clientInfo.hero.headline}
            </h1>
            <p className="max-w-xl text-lg text-slate-700">
              {clientInfo.hero.subheadline}
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={`tel:${clientInfo.phoneHref}`}
                className="rounded-full bg-[var(--primary)] px-6 py-3 font-semibold text-white transition hover:opacity-90"
              >
                Call {clientInfo.phone}
              </a>
              <a
                href="#services"
                className="rounded-full border border-[var(--primary)] px-6 py-3 font-semibold text-[var(--primary)] transition hover:bg-white"
              >
                Explore Services
              </a>
            </div>
          </div>
          <div className="rounded-3xl bg-white p-7 shadow-xl shadow-slate-200/80 ring-1 ring-slate-200">
            <h2 className="mb-4 text-2xl font-semibold text-[var(--primary)]">
              Why clients choose us
            </h2>
            <ul className="space-y-3 text-slate-700">
              {clientInfo.trustPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="services" className="bg-white py-16">
          <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
            <h2 className="text-3xl font-bold text-[var(--primary)] md:text-4xl">
              Services
            </h2>
            <p className="mt-3 max-w-2xl text-slate-600">
              Replace each item in <code>clientInfo.ts</code> with your actual
              service offerings to instantly personalize this section.
            </p>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {clientInfo.services.map((service) => (
                <article
                  key={service}
                  className="rounded-2xl bg-[var(--background)] p-6 ring-1 ring-slate-200"
                >
                  <h3 className="text-xl font-semibold text-[var(--primary)]">
                    {service}
                  </h3>
                  <p className="mt-3 text-slate-700">
                    Professional execution with transparent communication and
                    clear expectations from start to finish.
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
            <h2 className="text-3xl font-bold text-[var(--primary)] md:text-4xl">
              Customer testimonials
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {clientInfo.testimonials.map((item) => (
                <article key={item.author} className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
                  <p className="text-slate-700">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <p className="mt-4 font-semibold text-[var(--primary)]">
                    {item.author}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="bg-[var(--primary)] py-16 text-white">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-6 md:px-10">
            <h2 className="text-3xl font-bold md:text-4xl">Get your estimate</h2>
            <p className="max-w-2xl text-blue-100">
              {clientInfo.serviceArea}
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${clientInfo.email}`}
                className="rounded-full bg-[var(--accent)] px-6 py-3 font-semibold text-white transition hover:opacity-90"
              >
                {clientInfo.email}
              </a>
              <a
                href={`tel:${clientInfo.phoneHref}`}
                className="rounded-full border border-white/40 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                {clientInfo.phone}
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
