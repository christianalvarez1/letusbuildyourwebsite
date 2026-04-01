export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
      {/* Animated gradient orbs */}
      <div className="orb orb-1" aria-hidden="true" />
      <div className="orb orb-2" aria-hidden="true" />
      <div className="orb orb-3" aria-hidden="true" />

      {/* Grid overlay */}
      <div className="grid-bg pointer-events-none fixed inset-0 z-0" aria-hidden="true" />

      {/* Header */}
      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 md:px-12">
        <p className="text-xl font-bold tracking-tight text-white">
          Let Us Build Your Website
        </p>
        <nav className="hidden items-center gap-8 text-sm text-slate-400 md:flex">
          <a href="#demos" className="transition hover:text-white">Demos</a>
          <a href="#process" className="transition hover:text-white">Process</a>
          <a href="#results" className="transition hover:text-white">Results</a>
        </nav>
        <a
          href="#contact"
          className="pulse-glow rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
        >
          Book a Call
        </a>
      </header>

      {/* Hero */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-16 pt-12 md:px-12 md:pb-28 md:pt-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="animate-rise inline-flex rounded-full border border-[var(--surface-border)] bg-[var(--surface)] px-4 py-1.5 text-sm text-[var(--secondary)]">
            Websites built for home service businesses
          </p>
          <h1 className="animate-rise delay-1 mt-8 text-5xl font-extrabold leading-[1.1] tracking-tight md:text-7xl lg:text-8xl">
            <span className="text-white">Sites that turn </span>
            <span className="text-gradient">traffic into booked jobs.</span>
          </h1>
          <p className="animate-rise delay-2 mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-400 md:text-xl">
            We design and launch conversion-focused websites for contractors,
            HVAC companies, roofers, cleaners, and local service teams that
            need more calls, quote requests, and reliable growth.
          </p>
          <div className="animate-rise delay-3 mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#demos"
              className="rounded-full bg-[var(--primary)] px-8 py-3.5 font-semibold text-white transition hover:bg-[var(--primary-light)] hover:shadow-lg hover:shadow-indigo-500/20"
            >
              See Demo Sites
            </a>
            <a
              href="#process"
              className="rounded-full border border-slate-700 px-8 py-3.5 font-semibold text-slate-300 transition hover:border-slate-500 hover:text-white"
            >
              How It Works
            </a>
          </div>
        </div>
      </section>

      {/* Scrolling trust ticker */}
      <div className="divider-gradient" />
      <div className="relative z-10 overflow-hidden py-5">
        <div className="scroll-ticker flex w-max items-center gap-12 whitespace-nowrap text-sm font-medium tracking-wide text-slate-500">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center gap-12">
              <span>MOBILE-FIRST DESIGN</span>
              <span className="text-slate-700">/</span>
              <span>SEO-OPTIMIZED</span>
              <span className="text-slate-700">/</span>
              <span>CONVERSION FOCUSED</span>
              <span className="text-slate-700">/</span>
              <span>FAST LOADING</span>
              <span className="text-slate-700">/</span>
              <span>LOCAL SERVICE SEO</span>
              <span className="text-slate-700">/</span>
              <span>CLEAR CTA FLOW</span>
              <span className="text-slate-700">/</span>
              <span>LAUNCH SUPPORT</span>
              <span className="text-slate-700">/</span>
            </div>
          ))}
        </div>
      </div>
      <div className="divider-gradient" />

      {/* Stats */}
      <section id="results" className="relative z-10 py-20">
        <div className="mx-auto grid max-w-5xl gap-8 px-6 md:grid-cols-4 md:px-12">
          {[
            { num: "50+", label: "Sites Launched" },
            { num: "3x", label: "Avg Lead Increase" },
            { num: "<2s", label: "Page Load Speed" },
            { num: "100%", label: "Mobile Optimized" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="stat-num text-4xl font-extrabold text-white md:text-5xl">
                {stat.num}
              </p>
              <p className="mt-2 text-sm text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Demo Sites */}
      <section id="demos" className="relative z-10 py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-white md:text-5xl">
              Demo sites included
            </h2>
            <p className="mt-4 text-slate-400">
              Every demo follows the same quality standard: complete sections,
              realistic copy, responsive layouts, and local-business SEO.
            </p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "HVAC Demo",
                subtitle: "ComfortCraft HVAC",
                text: "Built for heating and cooling businesses focused on installs, repairs, and maintenance plans.",
                gradient: "from-blue-500/10 to-cyan-500/10",
                accent: "text-blue-400",
                icon: "M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707",
              },
              {
                title: "Cleaning Demo",
                subtitle: "Sparkle & Co Cleaning",
                text: "Designed for residential and commercial cleaning teams with recurring service packages.",
                gradient: "from-emerald-500/10 to-teal-500/10",
                accent: "text-emerald-400",
                icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
              },
              {
                title: "Roofing Demo",
                subtitle: "Summit Peak Roofing",
                text: "Created for roof replacement and repair companies that need trust and urgency in every section.",
                gradient: "from-amber-500/10 to-orange-500/10",
                accent: "text-amber-400",
                icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
              },
            ].map((demo) => (
              <article
                key={demo.title}
                className={`glass group relative rounded-3xl bg-gradient-to-br ${demo.gradient} p-8`}
              >
                <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 ${demo.accent}`}>
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d={demo.icon} />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white">{demo.title}</h3>
                <p className={`mt-1 text-sm ${demo.accent}`}>{demo.subtitle}</p>
                <p className="mt-4 leading-relaxed text-slate-400">
                  {demo.text}
                </p>
                <div className="mt-6 flex items-center gap-2 text-sm font-medium text-slate-500 transition group-hover:text-white">
                  <span>View demo</span>
                  <svg className="h-4 w-4 transition group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* What You Get */}
      <section className="relative z-10 py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-white md:text-5xl">
              What you get
            </h2>
            <p className="mt-4 text-slate-400">
              Everything your home service business needs to stand out online
              and convert visitors into customers.
            </p>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Mobile-First Design",
                desc: "Every pixel crafted for phones first, then scaled up beautifully for tablets and desktops.",
              },
              {
                title: "SEO-Ready Pages",
                desc: "Structured for search engines with service area pages, keyword targeting, and fast indexing.",
              },
              {
                title: "Clear CTA Flow",
                desc: "Strategic placement of calls, forms, and quote requests that guide visitors to take action.",
              },
              {
                title: "Lightning Fast",
                desc: "Built on modern tech stack with optimized assets for sub-2-second page loads.",
              },
              {
                title: "Launch Support",
                desc: "We handle deployment, DNS setup, and provide clean handoff documentation.",
              },
              {
                title: "Ongoing Flexibility",
                desc: "Easy to update content, add pages, and scale as your business grows.",
              },
            ].map((item) => (
              <div key={item.title} className="glass rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="relative z-10 py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-white md:text-5xl">
              Simple, clear process
            </h2>
            <p className="mt-4 text-slate-400">
              From first call to live site in weeks, not months.
            </p>
          </div>
          <div className="relative mt-16">
            {/* Connecting line */}
            <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-indigo-500/30 via-purple-500/20 to-transparent md:block" aria-hidden="true" />
            <div className="grid gap-8 md:grid-cols-3">
              {[
                {
                  step: "01",
                  title: "Strategy Call",
                  desc: "We define your services, audience, and offer positioning. You tell us the vision; we map the execution.",
                },
                {
                  step: "02",
                  title: "Design & Copy",
                  desc: "A focused pass on credibility, clarity, and conversion. Every section earns its place on the page.",
                },
                {
                  step: "03",
                  title: "Build & Launch",
                  desc: "Development, QA, and deployment with full documentation. Your site goes live fast and clean.",
                },
              ].map((item) => (
                <div key={item.step} className="glass relative rounded-3xl p-8 text-center">
                  <div className="glow-indigo mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--primary)] text-xl font-bold text-white">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="relative z-10 py-24">
        <div className="mx-auto max-w-4xl px-6 text-center md:px-12">
          <div className="glass glow-indigo rounded-[2rem] px-8 py-16 md:px-16">
            <h2 className="text-3xl font-bold text-white md:text-5xl">
              Ready to launch your site?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-slate-400">
              We can spin up a polished, industry-specific site fast and tailor
              it for any local service business.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href="mailto:hello@letusbuildyourwebsite.com"
                className="pulse-glow rounded-full bg-[var(--accent)] px-8 py-4 font-semibold text-white transition hover:brightness-110"
              >
                hello@letusbuildyourwebsite.com
              </a>
              <a
                href="tel:+15551234567"
                className="rounded-full border border-slate-700 px-8 py-4 font-semibold text-slate-300 transition hover:border-slate-500 hover:text-white"
              >
                (555) 123-4567
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 py-8 text-center text-sm text-slate-600">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          &copy; {new Date().getFullYear()} Let Us Build Your Website. Built for
          lead generation and growth.
        </div>
      </footer>
    </div>
  );
}
