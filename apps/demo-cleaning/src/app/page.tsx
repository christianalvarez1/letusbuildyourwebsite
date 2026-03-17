export default function Home() {
  return (
    <div className="bg-background text-foreground">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 md:px-10">
        <p className="text-xl font-bold text-[var(--primary)]">Sparkle & Co Cleaning</p>
        <a
          href="#quote"
          className="rounded-full bg-[var(--accent)] px-5 py-2 text-sm font-semibold text-white"
        >
          Get a Quote
        </a>
      </header>
      <main>
        <section className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-10 md:grid-cols-2 md:px-10 md:py-18">
          <div className="space-y-5">
            <p className="inline-flex rounded-full bg-white px-4 py-1 text-sm text-[var(--secondary)] ring-1 ring-[var(--secondary)]/20">
              Reliable Residential & Commercial Cleaning
            </p>
            <h1 className="text-4xl font-bold leading-tight text-[var(--primary)] md:text-6xl">
              Walk into a spotless space every time.
            </h1>
            <p className="text-lg text-slate-700">
              Flexible cleaning plans for busy households, offices, and
              property managers. Weekly, bi-weekly, one-time deep cleaning, and
              move-in/move-out packages.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="tel:+15550112211"
                className="rounded-full bg-[var(--primary)] px-6 py-3 font-semibold text-white"
              >
                Call (555) 011-2211
              </a>
              <a
                href="#services"
                className="rounded-full border border-[var(--primary)] px-6 py-3 font-semibold text-[var(--primary)]"
              >
                View Services
              </a>
            </div>
          </div>
          <aside className="rounded-3xl bg-white p-6 ring-1 ring-slate-200 shadow-lg">
            <h2 className="text-2xl font-semibold text-[var(--primary)]">
              Why clients stay with us
            </h2>
            <ul className="mt-4 space-y-2 text-slate-700">
              <li>Fully insured, background-checked teams</li>
              <li>Consistent cleaner assignments when possible</li>
              <li>Simple recurring scheduling and reminders</li>
              <li>Eco-friendly products available on request</li>
            </ul>
          </aside>
        </section>

        <section id="services" className="bg-white py-16">
          <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
            <h2 className="text-3xl font-bold text-[var(--primary)] md:text-4xl">
              Cleaning services
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                "Recurring Home Cleaning",
                "Deep Cleaning Reset",
                "Move-In / Move-Out Cleaning",
                "Airbnb Turnover Service",
                "Commercial Office Cleaning",
                "Post-Construction Cleanup",
              ].map((service) => (
                <article
                  key={service}
                  className="rounded-2xl bg-[var(--background)] p-5 ring-1 ring-slate-200"
                >
                  <h3 className="font-semibold text-[var(--primary)]">{service}</h3>
                  <p className="mt-2 text-sm text-slate-700">
                    Transparent packages, fast scheduling, and quality checks on
                    every visit.
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="quote" className="py-16">
          <div className="mx-auto grid w-full max-w-6xl gap-6 px-6 md:grid-cols-2 md:px-10">
            <div className="rounded-2xl bg-[var(--primary)] p-6 text-white">
              <h2 className="text-3xl font-bold">Fast estimates in minutes</h2>
              <p className="mt-3 text-blue-100">
                Tell us your square footage, frequency, and priorities. We send
                a customized quote within one business day.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
              <h3 className="text-xl font-semibold text-[var(--primary)]">
                Service area
              </h3>
              <p className="mt-2 text-slate-700">
                Serving downtown Austin, Round Rock, Cedar Park, and neighboring
                communities.
              </p>
              <p className="mt-4 font-semibold text-[var(--primary)]">
                hello@sparkleco-cleaning.com
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
