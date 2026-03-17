export default function Home() {
  return (
    <div className="bg-background text-foreground">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 md:px-10">
        <p className="text-xl font-bold tracking-tight text-[var(--primary)]">
          Let Us Build Your Website
        </p>
        <a
          href="#contact"
          className="rounded-full bg-[var(--accent)] px-5 py-2 text-sm font-semibold text-white transition hover:opacity-90"
        >
          Book a Call
        </a>
      </header>

      <main>
        <section className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-12 md:grid-cols-2 md:px-10 md:py-20">
          <div className="space-y-6">
            <p className="inline-flex rounded-full bg-white px-4 py-1 text-sm font-medium text-[var(--secondary)] ring-1 ring-[var(--secondary)]/20">
              Websites built for home service businesses
            </p>
            <h1 className="text-4xl leading-tight font-bold text-[var(--primary)] md:text-6xl">
              Agency-quality sites that turn traffic into booked jobs.
            </h1>
            <p className="max-w-xl text-lg text-slate-700">
              We design and launch conversion-focused websites for contractors,
              HVAC companies, roofers, cleaners, and local service teams that
              need more calls, quote requests, and reliable growth.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#demos"
                className="rounded-full bg-[var(--primary)] px-6 py-3 font-semibold text-white transition hover:opacity-90"
              >
                See Demo Sites
              </a>
              <a
                href="#process"
                className="rounded-full border border-[var(--primary)] px-6 py-3 font-semibold text-[var(--primary)] transition hover:bg-white"
              >
                View Process
              </a>
            </div>
          </div>
          <div className="rounded-3xl bg-white p-7 shadow-xl shadow-slate-200/80 ring-1 ring-slate-200">
            <h2 className="mb-4 text-2xl font-semibold text-[var(--primary)]">
              What you get
            </h2>
            <ul className="space-y-3 text-slate-700">
              <li>Mobile-first design customized to your services</li>
              <li>SEO-ready pages for service areas and keywords</li>
              <li>Clear CTA flow: call, form, and quote requests</li>
              <li>Fast loading with clean modern tech stack</li>
              <li>Launch support and easy handoff documentation</li>
            </ul>
          </div>
        </section>

        <section id="demos" className="bg-white py-16">
          <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
            <h2 className="text-3xl font-bold text-[var(--primary)] md:text-4xl">
              Demo sites included in this build
            </h2>
            <p className="mt-3 max-w-2xl text-slate-600">
              Every demo follows the same quality standard: complete sections,
              realistic copy, responsive layouts, and local-business SEO.
            </p>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {[
                {
                  title: "HVAC Demo",
                  text: "Built for heating and cooling businesses focused on installs, repairs, and maintenance plans.",
                },
                {
                  title: "Cleaning Demo",
                  text: "Designed for residential and commercial cleaning teams with recurring service packages.",
                },
                {
                  title: "Roofing Demo",
                  text: "Created for roof replacement and repair companies that need trust and urgency in every section.",
                },
              ].map((demo) => (
                <article
                  key={demo.title}
                  className="rounded-2xl bg-[var(--background)] p-6 ring-1 ring-slate-200"
                >
                  <h3 className="text-xl font-semibold text-[var(--primary)]">
                    {demo.title}
                  </h3>
                  <p className="mt-3 text-slate-700">{demo.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="py-16">
          <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
            <h2 className="text-3xl font-bold text-[var(--primary)] md:text-4xl">
              Simple, clear process
            </h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {[
                "1) Strategy call to define services, audience, and offer positioning.",
                "2) Design + copy pass focused on credibility, clarity, and conversion.",
                "3) Build, QA, and launch with docs for edits and deployment.",
              ].map((step) => (
                <p
                  key={step}
                  className="rounded-2xl bg-white p-6 text-slate-700 ring-1 ring-slate-200"
                >
                  {step}
                </p>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="bg-[var(--primary)] py-16 text-white">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-6 md:px-10">
            <h2 className="text-3xl font-bold md:text-4xl">
              Ready to launch your next client website?
            </h2>
            <p className="max-w-2xl text-blue-100">
              We can spin up a polished, industry-specific site fast and tailor
              it for any local service business.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:hello@letusbuildyourwebsite.com"
                className="rounded-full bg-[var(--accent)] px-6 py-3 font-semibold text-white transition hover:opacity-90"
              >
                hello@letusbuildyourwebsite.com
              </a>
              <a
                href="tel:+15551234567"
                className="rounded-full border border-white/40 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                (555) 123-4567
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto w-full max-w-6xl px-6 py-8 text-sm text-slate-600 md:px-10">
        © {new Date().getFullYear()} Let Us Build Your Website. Built for lead
        generation and growth.
      </footer>
    </div>
  );
}
