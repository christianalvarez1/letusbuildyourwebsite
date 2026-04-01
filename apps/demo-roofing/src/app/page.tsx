export default function Home() {
  const services = [
    { name: "Emergency Leak Repair", desc: "Rapid-response leak detection and repair to prevent water damage before it spreads." },
    { name: "Full Roof Replacement", desc: "Complete tear-off and installation with premium materials and manufacturer warranties." },
    { name: "Hail & Wind Damage Restoration", desc: "Storm damage assessment, documentation, and restoration with insurance coordination." },
    { name: "Shingle and Metal Roof Systems", desc: "Expert installation of architectural shingles, standing seam metal, and flat roofing." },
    { name: "Gutter and Flashing Repair", desc: "Precision gutter installation and flashing work to protect against water intrusion." },
    { name: "Annual Roof Maintenance", desc: "Preventive inspection programs that catch small issues before they become major repairs." },
  ];

  const trustPoints = [
    "GAF-certified installation crews",
    "Photo-documented inspection reports",
    "Insurance paperwork assistance",
    "10-year workmanship warranty",
  ];

  const testimonials = [
    { quote: "After the hail storm, they had our roof inspected and replaced within a week. Incredible.", author: "R. Henderson" },
    { quote: "Professional crew, clean work site, and the new roof looks amazing. Highly recommend.", author: "M. Castellano" },
    { quote: "They handled our insurance claim from start to finish. Zero stress on our end.", author: "B. Williams" },
  ];

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-amber-100/60 bg-white/80 backdrop-blur-lg">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 md:px-12">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--primary)] text-white">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 0h.008v.008h-.008V7.5z" />
              </svg>
            </div>
            <p className="text-xl font-bold text-[var(--primary)]">Summit Peak Roofing</p>
          </div>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <a href="#services" className="transition hover:text-[var(--primary)]">Services</a>
            <a href="#reviews" className="transition hover:text-[var(--primary)]">Reviews</a>
            <a href="#inspection" className="transition hover:text-[var(--primary)]">Contact</a>
          </nav>
          <a
            href="#inspection"
            className="urgent-pulse rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
          >
            Free Inspection
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="hero-gradient relative overflow-hidden pb-16 pt-12 md:pb-24 md:pt-20">
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-amber-200/20 blur-3xl" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-red-200/10 blur-3xl" aria-hidden="true" />

          <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-6 md:grid-cols-2 md:items-center md:px-12">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-red-100 bg-red-50 px-4 py-1.5 text-sm font-medium text-[var(--accent)]">
                <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-[var(--accent)]" />
                Storm Damage Specialists
              </div>
              <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-[var(--primary)] md:text-5xl lg:text-6xl">
                Protect your home with a roof built to last.
              </h1>
              <p className="max-w-lg text-lg leading-relaxed text-slate-600">
                Licensed roofing experts for leak repair, full replacement, and
                insurance claim support with clear communication through every
                project milestone.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="tel:+15550448822"
                  className="rounded-full bg-[var(--primary)] px-8 py-3.5 font-semibold text-white shadow-lg shadow-stone-900/15 transition hover:bg-[var(--primary-light)]"
                >
                  Call (555) 044-8822
                </a>
                <a
                  href="#services"
                  className="rounded-full border-2 border-[var(--primary)] px-8 py-3.5 font-semibold text-[var(--primary)] transition hover:bg-[var(--primary)] hover:text-white"
                >
                  Roofing Services
                </a>
              </div>
              <div className="flex items-center gap-4 pt-4 text-sm text-slate-500">
                <span className="flex items-center gap-1">
                  <svg className="h-4 w-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                  GAF Certified
                </span>
                <span className="flex items-center gap-1">
                  <svg className="h-4 w-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                  10-Year Warranty
                </span>
                <span className="flex items-center gap-1">
                  <svg className="h-4 w-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                  Free Inspections
                </span>
              </div>
            </div>

            {/* Stats + Trust */}
            <div className="card-lift rounded-3xl border border-amber-100/60 bg-white p-8 shadow-xl shadow-amber-100/20">
              <div className="grid grid-cols-2 gap-6">
                {[
                  { num: "20+", label: "Years in Business" },
                  { num: "3,000+", label: "Roofs Completed" },
                  { num: "4.9", label: "Star Rating" },
                  { num: "100%", label: "Insurance Approved" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="text-3xl font-extrabold text-[var(--primary)]">{stat.num}</p>
                    <p className="mt-1 text-sm text-slate-500">{stat.label}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 space-y-3">
                {trustPoints.map((point) => (
                  <div key={point} className="flex items-center gap-3 rounded-xl bg-amber-50/60 px-4 py-2.5 text-sm font-medium text-[var(--primary)]">
                    <svg className="h-4 w-4 shrink-0 text-[var(--secondary)]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                    {point}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="bg-white py-20">
          <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-[var(--secondary)]">Built to Protect</p>
              <h2 className="mt-3 text-3xl font-bold text-[var(--primary)] md:text-4xl">Roofing Services</h2>
              <p className="mt-4 text-slate-600">
                Durable materials, quality control, and clean work sites on every project.
              </p>
            </div>
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service, i) => (
                <article
                  key={service.name}
                  className="gradient-border-hover card-lift group relative rounded-2xl border border-amber-100/60 bg-white p-7"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-amber-50 to-orange-50 text-[var(--secondary)] transition group-hover:from-amber-100 group-hover:to-orange-100">
                    <span className="text-lg font-bold">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[var(--primary)]">{service.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{service.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="reviews" className="py-20">
          <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-[var(--secondary)]">Trusted Results</p>
              <h2 className="mt-3 text-3xl font-bold text-[var(--primary)] md:text-4xl">What homeowners say</h2>
            </div>
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {testimonials.map((item) => (
                <article key={item.author} className="testimonial-card card-lift rounded-2xl border border-amber-100/60 bg-white p-7">
                  <div className="mb-4 flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="h-5 w-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="leading-relaxed text-slate-700">&ldquo;{item.quote}&rdquo;</p>
                  <div className="mt-6 flex items-center gap-3 border-t border-amber-50 pt-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] text-sm font-bold text-white">
                      {item.author.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-[var(--primary)]">{item.author}</p>
                      <p className="text-xs text-slate-500">Verified Customer</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="inspection" className="relative overflow-hidden bg-[var(--primary)] py-20 text-white">
          <div className="pointer-events-none absolute -right-40 -top-40 h-80 w-80 rounded-full bg-white/5 blur-3xl" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-32 -left-32 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl" aria-hidden="true" />

          <div className="relative mx-auto max-w-4xl px-6 text-center md:px-12">
            <p className="text-sm font-semibold uppercase tracking-widest text-amber-300">No-Cost Inspection</p>
            <h2 className="mt-4 text-3xl font-bold md:text-5xl">Book your free roof check</h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-amber-100/80">
              We inspect, document, and provide a clear action plan so you can
              make confident decisions quickly. Serving Tampa, Brandon, Riverview, and the surrounding metro area.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href="tel:+15550448822"
                className="urgent-pulse rounded-full bg-[var(--accent)] px-8 py-4 text-lg font-semibold text-white transition hover:brightness-110"
              >
                Call (555) 044-8822
              </a>
              <a
                href="mailto:estimates@summitpeakroofing.com"
                className="rounded-full border-2 border-white/20 px-8 py-4 font-semibold text-white transition hover:border-white/40 hover:bg-white/5"
              >
                estimates@summitpeakroofing.com
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-amber-100 bg-white py-8 text-center text-sm text-slate-500">
        &copy; {new Date().getFullYear()} Summit Peak Roofing. Serving the greater Tampa metro area.
      </footer>
    </div>
  );
}
