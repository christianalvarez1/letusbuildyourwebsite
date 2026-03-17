export default function Home() {
  return (
    <div className="bg-background text-foreground">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 md:px-10">
        <p className="text-xl font-bold text-[var(--primary)]">Summit Peak Roofing</p>
        <a
          href="#inspection"
          className="rounded-full bg-[var(--accent)] px-5 py-2 text-sm font-semibold text-white"
        >
          Free Inspection
        </a>
      </header>
      <main>
        <section className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-10 md:grid-cols-2 md:px-10 md:py-18">
          <div className="space-y-5">
            <p className="inline-flex rounded-full bg-white px-4 py-1 text-sm text-[var(--secondary)] ring-1 ring-[var(--secondary)]/20">
              Storm Damage Specialists
            </p>
            <h1 className="text-4xl font-bold leading-tight text-[var(--primary)] md:text-6xl">
              Protect your home with a roof built to last.
            </h1>
            <p className="text-lg text-slate-700">
              Licensed roofing experts for leak repair, full replacement, and
              insurance claim support with clear communication through every
              project milestone.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="tel:+15550448822"
                className="rounded-full bg-[var(--primary)] px-6 py-3 font-semibold text-white"
              >
                Call (555) 044-8822
              </a>
              <a
                href="#services"
                className="rounded-full border border-[var(--primary)] px-6 py-3 font-semibold text-[var(--primary)]"
              >
                Roofing Services
              </a>
            </div>
          </div>
          <aside className="rounded-3xl bg-white p-6 ring-1 ring-slate-200 shadow-lg">
            <h2 className="text-2xl font-semibold text-[var(--primary)]">
              Why choose Summit Peak
            </h2>
            <ul className="mt-4 space-y-2 text-slate-700">
              <li>GAF-certified installation crews</li>
              <li>Photo-documented inspection reports</li>
              <li>Insurance paperwork assistance</li>
              <li>10-year workmanship warranty</li>
            </ul>
          </aside>
        </section>

        <section id="services" className="bg-white py-16">
          <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
            <h2 className="text-3xl font-bold text-[var(--primary)] md:text-4xl">
              Roofing services
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                "Emergency Leak Repair",
                "Full Roof Replacement",
                "Hail & Wind Damage Restoration",
                "Shingle and Metal Roof Systems",
                "Gutter and Flashing Repair",
                "Annual Roof Maintenance",
              ].map((service) => (
                <article
                  key={service}
                  className="rounded-2xl bg-[var(--background)] p-5 ring-1 ring-slate-200"
                >
                  <h3 className="font-semibold text-[var(--primary)]">{service}</h3>
                  <p className="mt-2 text-sm text-slate-700">
                    Durable materials, quality control, and clean work sites on
                    every project.
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="inspection" className="py-16">
          <div className="mx-auto grid w-full max-w-6xl gap-6 px-6 md:grid-cols-2 md:px-10">
            <div className="rounded-2xl bg-[var(--primary)] p-6 text-white">
              <h2 className="text-3xl font-bold">Book your free roof check</h2>
              <p className="mt-3 text-blue-100">
                We inspect, document, and provide a clear action plan so you can
                make confident decisions quickly.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
              <h3 className="text-xl font-semibold text-[var(--primary)]">
                Service area
              </h3>
              <p className="mt-2 text-slate-700">
                Serving Tampa, Brandon, Riverview, and the surrounding metro
                area.
              </p>
              <p className="mt-4 font-semibold text-[var(--primary)]">
                estimates@summitpeakroofing.com
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
