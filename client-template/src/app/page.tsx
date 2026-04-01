import { clientInfo } from "./clientInfo";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/80 backdrop-blur-lg">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 md:px-12">
          <p className="text-xl font-bold tracking-tight text-[var(--primary)]">
            {clientInfo.businessName}
          </p>
          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <a href="#services" className="transition hover:text-[var(--primary)]">Services</a>
            <a href="#testimonials" className="transition hover:text-[var(--primary)]">Reviews</a>
            <a href="#contact" className="transition hover:text-[var(--primary)]">Contact</a>
          </nav>
          <a
            href={`tel:${clientInfo.phoneHref}`}
            className="rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/20 transition hover:shadow-orange-500/30 hover:brightness-105"
          >
            Call Now
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="hero-mesh relative overflow-hidden pb-16 pt-12 md:pb-24 md:pt-20">
          {/* Decorative shapes */}
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-100/40 blur-3xl" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-orange-100/30 blur-3xl" aria-hidden="true" />

          <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-6 md:grid-cols-2 md:items-center md:px-12">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-1.5 text-sm font-medium text-[var(--secondary)]">
                <span className="inline-block h-2 w-2 rounded-full bg-[var(--secondary)] animate-pulse" />
                {clientInfo.hero.eyebrow}
              </div>
              <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-[var(--primary)] md:text-5xl lg:text-6xl">
                {clientInfo.hero.headline}
              </h1>
              <p className="max-w-lg text-lg leading-relaxed text-slate-600">
                {clientInfo.hero.subheadline}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={`tel:${clientInfo.phoneHref}`}
                  className="cta-shimmer rounded-full px-8 py-3.5 font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:shadow-orange-500/40"
                >
                  Call {clientInfo.phone}
                </a>
                <a
                  href="#services"
                  className="rounded-full border-2 border-[var(--primary)] px-8 py-3.5 font-semibold text-[var(--primary)] transition hover:bg-[var(--primary)] hover:text-white"
                >
                  Explore Services
                </a>
              </div>
              {/* Micro trust badges */}
              <div className="flex items-center gap-4 pt-4 text-sm text-slate-500">
                <span className="flex items-center gap-1">
                  <svg className="h-4 w-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                  Licensed & Insured
                </span>
                <span className="flex items-center gap-1">
                  <svg className="h-4 w-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                  Same-Day Service
                </span>
                <span className="flex items-center gap-1">
                  <svg className="h-4 w-4 star-gold" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                  5-Star Rated
                </span>
              </div>
            </div>

            {/* Trust card */}
            <div className="card-lift rounded-3xl border border-slate-200/60 bg-white p-8 shadow-xl shadow-slate-200/40">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[var(--secondary)]">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg>
                </div>
                <h2 className="text-xl font-bold text-[var(--primary)]">Why clients choose us</h2>
              </div>
              <ul className="space-y-4">
                {clientInfo.trustPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-600">
                      <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                    </span>
                    <span className="text-slate-700">{point}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 p-4 text-center">
                <p className="text-sm font-medium text-[var(--primary)]">
                  Serving {clientInfo.city}, {clientInfo.state} and surrounding areas
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="bg-white py-20">
          <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">What We Offer</p>
              <h2 className="mt-3 text-3xl font-bold text-[var(--primary)] md:text-4xl">
                Our Services
              </h2>
              <p className="mt-4 text-slate-600">
                Professional solutions tailored to your needs with transparent pricing and guaranteed satisfaction.
              </p>
            </div>
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {clientInfo.services.map((service, i) => (
                <article
                  key={service}
                  className="gradient-border-hover card-lift group relative rounded-2xl border border-slate-200/60 bg-white p-7"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 text-[var(--secondary)] transition group-hover:from-blue-100 group-hover:to-indigo-100">
                    <span className="text-lg font-bold">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[var(--primary)]">
                    {service}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    Professional execution with transparent communication and
                    clear expectations from start to finish.
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="py-20">
          <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">Testimonials</p>
              <h2 className="mt-3 text-3xl font-bold text-[var(--primary)] md:text-4xl">
                What our customers say
              </h2>
            </div>
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {clientInfo.testimonials.map((item) => (
                <article
                  key={item.author}
                  className="testimonial-card card-lift rounded-2xl border border-slate-200/60 bg-white p-7"
                >
                  {/* Stars */}
                  <div className="mb-4 flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="h-5 w-5 star-gold" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="leading-relaxed text-slate-700">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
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

        {/* CTA / Contact */}
        <section id="contact" className="relative overflow-hidden bg-[var(--primary)] py-20 text-white">
          {/* Decorative */}
          <div className="pointer-events-none absolute -right-40 -top-40 h-80 w-80 rounded-full bg-white/5 blur-3xl" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-32 -left-32 h-64 w-64 rounded-full bg-[var(--accent)]/10 blur-3xl" aria-hidden="true" />

          <div className="relative mx-auto flex w-full max-w-7xl flex-col items-center gap-8 px-6 text-center md:px-12">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-300">Get Started Today</p>
            <h2 className="max-w-2xl text-3xl font-bold md:text-5xl">
              Get your free estimate
            </h2>
            <p className="max-w-xl text-lg text-blue-200">
              {clientInfo.serviceArea}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <a
                href={`tel:${clientInfo.phoneHref}`}
                className="rounded-full bg-[var(--accent)] px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-orange-500/30 transition hover:shadow-orange-500/50 hover:brightness-110"
              >
                {clientInfo.phone}
              </a>
              <a
                href={`mailto:${clientInfo.email}`}
                className="rounded-full border-2 border-white/20 px-8 py-4 font-semibold text-white transition hover:border-white/40 hover:bg-white/5"
              >
                {clientInfo.email}
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-3 px-6 text-sm text-slate-500 md:flex-row md:justify-between md:px-12">
          <p>&copy; {new Date().getFullYear()} {clientInfo.businessName}. All rights reserved.</p>
          <p>
            Serving {clientInfo.city}, {clientInfo.state} &middot;{" "}
            <a href={`tel:${clientInfo.phoneHref}`} className="font-medium text-[var(--primary)] hover:underline">
              {clientInfo.phone}
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
