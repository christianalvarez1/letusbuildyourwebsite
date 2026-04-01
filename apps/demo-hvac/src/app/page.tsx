export default function Home() {
  const services = [
    { name: "AC Repair & Diagnostics", desc: "Fast diagnosis and expert repair for all makes and models. Same-day appointments available." },
    { name: "Furnace Installation", desc: "Energy-efficient heating systems installed by NATE-certified technicians with warranty coverage." },
    { name: "Seasonal Tune-Ups", desc: "Preventive maintenance that extends equipment life and keeps energy bills low." },
    { name: "Heat Pump Replacement", desc: "Modern heat pump systems for year-round comfort with maximized efficiency." },
    { name: "Ductwork Sealing", desc: "Stop energy loss and improve air quality with professional duct sealing and repair." },
    { name: "Indoor Air Quality Solutions", desc: "Filtration, humidifiers, and UV purification for healthier indoor air." },
  ];

  const trustPoints = [
    "NATE-certified technicians",
    "Same-day appointments available",
    "Upfront pricing before work begins",
    "Financing options for full system installs",
  ];

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-blue-100/60 bg-white/80 backdrop-blur-lg">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 md:px-12">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--primary)] text-white">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
              </svg>
            </div>
            <p className="text-xl font-bold text-[var(--primary)]">ComfortCraft HVAC</p>
          </div>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <a href="#services" className="transition hover:text-[var(--primary)]">Services</a>
            <a href="#why-us" className="transition hover:text-[var(--primary)]">Why Us</a>
            <a href="#quote" className="transition hover:text-[var(--primary)]">Contact</a>
          </nav>
          <a
            href="#quote"
            className="emergency-pulse rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
          >
            Request Service
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="hero-gradient relative overflow-hidden pb-16 pt-12 md:pb-24 md:pt-20">
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl" aria-hidden="true" />
          <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-6 md:grid-cols-2 md:items-center md:px-12">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-red-100 bg-red-50 px-4 py-1.5 text-sm font-medium text-[var(--accent)]">
                <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-[var(--accent)]" />
                24/7 Emergency Heating & Cooling
              </div>
              <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-[var(--primary)] md:text-5xl lg:text-6xl">
                Keep every room comfortable in every season.
              </h1>
              <p className="max-w-lg text-lg leading-relaxed text-slate-600">
                Trusted local HVAC specialists for AC repair, furnace replacement,
                indoor air quality upgrades, and annual maintenance memberships.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="tel:+15550119870"
                  className="rounded-full bg-[var(--primary)] px-8 py-3.5 font-semibold text-white shadow-lg shadow-blue-900/20 transition hover:bg-[var(--primary-light)]"
                >
                  Call (555) 011-9870
                </a>
                <a
                  href="#services"
                  className="rounded-full border-2 border-[var(--primary)] px-8 py-3.5 font-semibold text-[var(--primary)] transition hover:bg-[var(--primary)] hover:text-white"
                >
                  Explore Services
                </a>
              </div>
            </div>

            {/* Stats card */}
            <div className="card-lift rounded-3xl border border-blue-100/60 bg-white p-8 shadow-xl shadow-blue-100/30">
              <div className="grid grid-cols-2 gap-6">
                {[
                  { num: "15+", label: "Years Experience" },
                  { num: "5,000+", label: "Jobs Completed" },
                  { num: "4.9", label: "Star Rating" },
                  { num: "24/7", label: "Emergency Service" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="text-3xl font-extrabold text-[var(--primary)]">{stat.num}</p>
                    <p className="mt-1 text-sm text-slate-500">{stat.label}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 p-4 text-center text-sm font-medium text-[var(--primary)]">
                Serving North Dallas, Plano, Frisco & McKinney
              </div>
            </div>
          </div>
        </section>

        {/* Why Us */}
        <section id="why-us" className="border-y border-blue-100/60 bg-white py-16">
          <div className="mx-auto max-w-7xl px-6 md:px-12">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {trustPoints.map((point, i) => (
                <div key={point} className="flex items-start gap-3 rounded-2xl border border-blue-50 bg-blue-50/50 p-5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--secondary)] text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="font-medium text-[var(--primary)]">{point}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="py-20">
          <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-[var(--secondary)]">What We Do</p>
              <h2 className="mt-3 text-3xl font-bold text-[var(--primary)] md:text-4xl">HVAC Services</h2>
              <p className="mt-4 text-slate-600">
                Complete heating and cooling solutions for homes and businesses.
              </p>
            </div>
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service, i) => (
                <article
                  key={service.name}
                  className="gradient-border-hover card-lift group relative rounded-2xl border border-blue-100/60 bg-white p-7"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-sky-50 text-[var(--secondary)] transition group-hover:from-blue-100 group-hover:to-sky-100">
                    <span className="text-lg font-bold">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[var(--primary)]">{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{service.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="quote" className="relative overflow-hidden bg-[var(--primary)] py-20 text-white">
          <div className="pointer-events-none absolute -right-40 -top-40 h-80 w-80 rounded-full bg-white/5 blur-3xl" aria-hidden="true" />
          <div className="relative mx-auto max-w-4xl px-6 text-center md:px-12">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-300">Emergency Dispatch Ready</p>
            <h2 className="mt-4 text-3xl font-bold md:text-5xl">Need urgent HVAC help?</h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-blue-200">
              Our dispatch team is standing by for emergency repairs and same-week
              installations across the North Dallas metro area.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href="tel:+15550119870"
                className="emergency-pulse rounded-full bg-[var(--accent)] px-8 py-4 text-lg font-semibold text-white transition hover:brightness-110"
              >
                Call (555) 011-9870
              </a>
              <a
                href="mailto:office@comfortcrafthvac.com"
                className="rounded-full border-2 border-white/20 px-8 py-4 font-semibold text-white transition hover:border-white/40 hover:bg-white/5"
              >
                office@comfortcrafthvac.com
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-blue-100 bg-white py-8 text-center text-sm text-slate-500">
        &copy; {new Date().getFullYear()} ComfortCraft HVAC. Serving the North Dallas metro area.
      </footer>
    </div>
  );
}
