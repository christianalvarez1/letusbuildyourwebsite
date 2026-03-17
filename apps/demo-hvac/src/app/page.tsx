export default function Home() {
  return (
    <div className="bg-background text-foreground">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 md:px-10">
        <p className="text-xl font-bold text-[var(--primary)]">ComfortCraft HVAC</p>
        <a
          href="#quote"
          className="rounded-full bg-[var(--accent)] px-5 py-2 text-sm font-semibold text-white transition hover:opacity-90"
        >
          Request Service
        </a>
      </header>
      <main>
        <section className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-10 md:grid-cols-2 md:px-10 md:py-18">
          <div className="space-y-5">
            <p className="inline-flex rounded-full bg-white px-4 py-1 text-sm text-[var(--secondary)] ring-1 ring-[var(--secondary)]/20">
              24/7 Emergency Heating & Cooling
            </p>
            <h1 className="text-4xl font-bold leading-tight text-[var(--primary)] md:text-6xl">
              Keep every room comfortable in every season.
            </h1>
            <p className="text-lg text-slate-700">
              Trusted local HVAC specialists for AC repair, furnace replacement,
              indoor air quality upgrades, and annual maintenance memberships.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="tel:+15550119870"
                className="rounded-full bg-[var(--primary)] px-6 py-3 font-semibold text-white"
              >
                Call (555) 011-9870
              </a>
              <a
                href="#services"
                className="rounded-full border border-[var(--primary)] px-6 py-3 font-semibold text-[var(--primary)]"
              >
                Explore Services
              </a>
            </div>
          </div>
          <aside className="rounded-3xl bg-white p-6 ring-1 ring-slate-200 shadow-lg">
            <h2 className="text-2xl font-semibold text-[var(--primary)]">
              Why homeowners choose us
            </h2>
            <ul className="mt-4 space-y-2 text-slate-700">
              <li>NATE-certified technicians</li>
              <li>Same-day appointments available</li>
              <li>Upfront pricing before work begins</li>
              <li>Financing options for full system installs</li>
            </ul>
          </aside>
        </section>

        <section id="services" className="bg-white py-16">
          <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
            <h2 className="text-3xl font-bold text-[var(--primary)] md:text-4xl">
              HVAC services
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                "AC Repair & Diagnostics",
                "Furnace Installation",
                "Seasonal Tune-Ups",
                "Heat Pump Replacement",
                "Ductwork Sealing",
                "Indoor Air Quality Solutions",
              ].map((service) => (
                <article
                  key={service}
                  className="rounded-2xl bg-[var(--background)] p-5 ring-1 ring-slate-200"
                >
                  <h3 className="font-semibold text-[var(--primary)]">{service}</h3>
                  <p className="mt-2 text-sm text-slate-700">
                    Reliable workmanship and clear communication from start to
                    finish.
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="quote" className="py-16">
          <div className="mx-auto grid w-full max-w-6xl gap-6 px-6 md:grid-cols-2 md:px-10">
            <div className="rounded-2xl bg-[var(--primary)] p-6 text-white">
              <h2 className="text-3xl font-bold">Need urgent HVAC help?</h2>
              <p className="mt-3 text-blue-100">
                Dispatch is standing by for emergency repairs and same-week
                installations.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
              <h3 className="text-xl font-semibold text-[var(--primary)]">
                Service area
              </h3>
              <p className="mt-2 text-slate-700">
                Serving North Dallas, Plano, Frisco, McKinney, and nearby
                neighborhoods.
              </p>
              <p className="mt-4 font-semibold text-[var(--primary)]">
                office@comfortcrafthvac.com
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
