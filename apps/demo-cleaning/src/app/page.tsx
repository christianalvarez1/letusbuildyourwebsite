export default function Home() {
  const services = [
    { name: "Recurring Home Cleaning", desc: "Weekly, bi-weekly, or monthly plans with consistent cleaner assignments for your home." },
    { name: "Deep Cleaning Reset", desc: "Top-to-bottom intensive cleaning that brings your space back to move-in condition." },
    { name: "Move-In / Move-Out Cleaning", desc: "Professional transition cleaning for landlords, property managers, and new homeowners." },
    { name: "Airbnb Turnover Service", desc: "Quick-turnaround cleaning between guests with linen change and restocking available." },
    { name: "Commercial Office Cleaning", desc: "Reliable after-hours office cleaning with flexible schedules and quality checks." },
    { name: "Post-Construction Cleanup", desc: "Specialized dust removal, surface polishing, and debris cleanup after renovation projects." },
  ];

  const trustPoints = [
    "Fully insured, background-checked teams",
    "Consistent cleaner assignments when possible",
    "Simple recurring scheduling and reminders",
    "Eco-friendly products available on request",
  ];

  const testimonials = [
    { quote: "Our home has never felt this clean. The team is amazing and always on time.", author: "S. Martinez" },
    { quote: "Switched from another service and the difference is night and day. True professionals.", author: "K. O'Brien" },
    { quote: "The Airbnb turnover service has been a game changer for our rental business.", author: "J. Pham" },
  ];

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-green-100/60 bg-white/80 backdrop-blur-lg">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 md:px-12">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--secondary)] text-white">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
              </svg>
            </div>
            <p className="text-xl font-bold text-[var(--primary)]">Sparkle & Co Cleaning</p>
          </div>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <a href="#services" className="transition hover:text-[var(--primary)]">Services</a>
            <a href="#reviews" className="transition hover:text-[var(--primary)]">Reviews</a>
            <a href="#quote" className="transition hover:text-[var(--primary)]">Quote</a>
          </nav>
          <a
            href="#quote"
            className="cta-shine rounded-full px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
          >
            Get a Quote
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="hero-gradient relative overflow-hidden pb-16 pt-12 md:pb-24 md:pt-20">
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-green-200/30 blur-3xl" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-purple-200/20 blur-3xl" aria-hidden="true" />

          <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-6 md:grid-cols-2 md:items-center md:px-12">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-1.5 text-sm font-medium text-[var(--secondary)]">
                <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-[var(--secondary)]" />
                Reliable Residential & Commercial Cleaning
              </div>
              <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-[var(--primary)] md:text-5xl lg:text-6xl">
                Walk into a spotless space every time.
              </h1>
              <p className="max-w-lg text-lg leading-relaxed text-slate-600">
                Flexible cleaning plans for busy households, offices, and
                property managers. Weekly, bi-weekly, one-time deep cleaning,
                and move-in/move-out packages.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="tel:+15550112211"
                  className="rounded-full bg-[var(--primary)] px-8 py-3.5 font-semibold text-white shadow-lg shadow-green-900/15 transition hover:bg-[var(--primary-light)]"
                >
                  Call (555) 011-2211
                </a>
                <a
                  href="#services"
                  className="rounded-full border-2 border-[var(--primary)] px-8 py-3.5 font-semibold text-[var(--primary)] transition hover:bg-[var(--primary)] hover:text-white"
                >
                  View Services
                </a>
              </div>
              <div className="flex items-center gap-4 pt-4 text-sm text-slate-500">
                <span className="flex items-center gap-1">
                  <svg className="h-4 w-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                  Insured & Bonded
                </span>
                <span className="flex items-center gap-1">
                  <svg className="h-4 w-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                  Background Checked
                </span>
                <span className="flex items-center gap-1">
                  <svg className="h-4 w-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                  Eco-Friendly
                </span>
              </div>
            </div>

            {/* Trust card */}
            <div className="card-lift rounded-3xl border border-green-100/60 bg-white p-8 shadow-xl shadow-green-100/30">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-[var(--secondary)]">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg>
                </div>
                <h2 className="text-xl font-bold text-[var(--primary)]">Why clients stay with us</h2>
              </div>
              <ul className="space-y-4">
                {trustPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-600">
                      <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                    </span>
                    <span className="text-slate-700">{point}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 rounded-2xl bg-gradient-to-r from-green-50 to-emerald-50 p-4 text-center text-sm font-medium text-[var(--primary)]">
                Serving Austin, Round Rock, Cedar Park & surrounding areas
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="bg-white py-20">
          <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-[var(--secondary)]">Our Packages</p>
              <h2 className="mt-3 text-3xl font-bold text-[var(--primary)] md:text-4xl">Cleaning Services</h2>
              <p className="mt-4 text-slate-600">Transparent packages, fast scheduling, and quality checks on every visit.</p>
            </div>
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service, i) => (
                <article
                  key={service.name}
                  className="gradient-border-hover card-lift group relative rounded-2xl border border-green-100/60 bg-white p-7"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-green-50 to-emerald-50 text-[var(--secondary)] transition group-hover:from-green-100 group-hover:to-emerald-100">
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
              <p className="text-sm font-semibold uppercase tracking-widest text-[var(--secondary)]">Happy Clients</p>
              <h2 className="mt-3 text-3xl font-bold text-[var(--primary)] md:text-4xl">What our customers say</h2>
            </div>
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {testimonials.map((item) => (
                <article key={item.author} className="testimonial-card card-lift rounded-2xl border border-green-100/60 bg-white p-7">
                  <div className="mb-4 flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="h-5 w-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="leading-relaxed text-slate-700">&ldquo;{item.quote}&rdquo;</p>
                  <div className="mt-6 flex items-center gap-3 border-t border-green-50 pt-4">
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
        <section id="quote" className="relative overflow-hidden bg-[var(--primary)] py-20 text-white">
          <div className="pointer-events-none absolute -right-40 -top-40 h-80 w-80 rounded-full bg-white/5 blur-3xl" aria-hidden="true" />
          <div className="relative mx-auto max-w-4xl px-6 text-center md:px-12">
            <p className="text-sm font-semibold uppercase tracking-widest text-green-300">Fast Estimates in Minutes</p>
            <h2 className="mt-4 text-3xl font-bold md:text-5xl">Get your free cleaning quote</h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-green-200">
              Tell us your square footage, frequency, and priorities. We send
              a customized quote within one business day.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href="tel:+15550112211"
                className="rounded-full bg-[var(--accent)] px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-purple-500/25 transition hover:brightness-110"
              >
                Call (555) 011-2211
              </a>
              <a
                href="mailto:hello@sparkleco-cleaning.com"
                className="rounded-full border-2 border-white/20 px-8 py-4 font-semibold text-white transition hover:border-white/40 hover:bg-white/5"
              >
                hello@sparkleco-cleaning.com
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-green-100 bg-white py-8 text-center text-sm text-slate-500">
        &copy; {new Date().getFullYear()} Sparkle & Co Cleaning. Serving the greater Austin area.
      </footer>
    </div>
  );
}
