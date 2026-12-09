import { LazyVideo } from "@/components/media/lazy-video";

export function HeroIntroSection() {
  return (
    <section className="relative isolate min-h-[530px] overflow-visible bg-[var(--surface-hero)] px-[max(7vw,calc((100vw-1160px)/2))] pt-7 pb-[45px] font-sans dark:bg-[var(--surface-dark)] max-[760px]:min-h-0 max-[760px]:px-[6vw] max-[760px]:pt-6 max-[760px]:pb-12">
      <div className="pointer-events-none absolute inset-x-0 -top-[60px] bottom-0 -z-10 overflow-hidden max-[760px]:-top-[119px]" aria-hidden="true">
        <div className="absolute inset-0 bg-[url('/dev-hero-poster.jpg')] bg-cover bg-[center_43%] grayscale max-[760px]:bg-[58%_center]" />
        <LazyVideo
          className="absolute inset-0 h-full w-full object-cover opacity-80 max-[760px]:object-[58%_center] motion-reduce:hidden"
          src="/videos/sagmatic-header.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/dev-hero-poster.jpg"
          style={{ filter: "grayscale(1) contrast(0.72) brightness(1.32)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-white/100 via-white/70 to-transparent dark:bg-[var(--surface-dark-hero)]/80" />
        <div className="hero-grid-overlay absolute -inset-[20%] bg-[linear-gradient(to_right,var(--grid-line-hero)_1px,transparent_0px),linear-gradient(to_bottom,var(--grid-line-hero)_1px,transparent_0px)] bg-[length:5vw_50px] opacity-[.43] max-[760px]:bg-[length:25px_25px]" />
      </div>

      <div className="mx-auto w-full max-w-[1160px]">
        <div className="flex items-center justify-between font-mono text-[9px] font-semibold tracking-[.14em] text-[var(--text-label)] max-[760px]:items-start max-[760px]:gap-4 max-[760px]:text-[7px] max-[760px]:tracking-[.1em] dark:text-[var(--text-light-hero)]">
          <span className="inline-flex items-center gap-[9px] max-[760px]:gap-[7px]"><i className="h-[9px] w-[9px] bg-[var(--accent)] max-[760px]:h-[7px] max-[760px]:w-[7px]" />ACCEPTING Q4 BUILDS · 10-DAY START</span>
          <span>DOC. 00 / OVERVIEW</span>
        </div>

        <h1 id="hero-title" className="-ml-[3.6px] mt-[34px] mb-7 w-[calc(100%+4px)] text-[clamp(54px,6.68vw,90.156px)] font-semibold leading-[.92] tracking-[-.05em] text-[var(--text-hero)] max-[760px]:mt-[39px] max-[760px]:mb-[21px] max-[760px]:text-[clamp(45px,10.5vw,70px)] max-[760px]:leading-none max-[760px]:tracking-[-.065em] dark:text-[var(--text-light-hero)]">
          Your Software Development Company <span className="text-[var(--accent)]">for AI</span>
        </h1>

        <div className="h-px bg-[var(--line-hero)] dark:bg-white/35" />

        <div className="grid grid-cols-[.72fr_1.28fr] gap-[9vw] pt-[18px] max-[760px]:grid-cols-1 max-[760px]:gap-6 max-[760px]:pt-3">
          <ol className="m-0 list-none p-0">
            {[
              "Fixed-price scopes",
              "You own the code",
              "US-based senior team",
              "12+ years shipping",
            ].map((promise, index) => (
              <li className="grid min-h-[51px] grid-cols-[44px_1fr] items-center border-b border-[var(--line-hero-soft)] max-[760px]:min-h-[45px] dark:border-white/30" key={promise}>
                <span className="font-mono text-[9px] font-semibold text-[var(--text-body)] dark:text-[var(--text-light-hero)]">{String(index + 1).padStart(2, "0")}</span>
                <strong className="text-sm font-semibold tracking-[-.025em] max-[760px]:text-[13px]">{promise}</strong>
              </li>
            ))}
          </ol>

          <div>
            <p className="m-0 max-w-[552px] text-[clamp(16px,1.517vw,20.49px)] leading-[1.4] tracking-[-.012em]  max-[760px]:max-w-none max-[760px]:text-sm max-[760px]:leading-[1.6] dark:text-[var(--text-light-hero)]">
              Sagmetic.co is a US software development company that builds custom software, web and mobile applications, SaaS platforms, and AI systems for businesses that have outgrown the tools they can buy. Senior US engineers, a fixed scope and price agreed before the first commit, and a codebase that belongs to you on day one.
            </p>
            <div className="mt-[25px] flex flex-wrap items-center gap-3 max-[760px]:flex-col max-[760px]:items-stretch">
              <a className="inline-flex min-h-11 min-w-[220px] items-center justify-center gap-[17px] border border-[var(--accent)] bg-[var(--accent)] px-[18px] text-[9px] font-semibold tracking-[.035em] text-white uppercase hover:bg-[var(--accent-hover)] max-[760px]:min-h-[47px] max-[760px]:justify-between" href="/contact">Scope your project <span aria-hidden="true">→</span></a>
              <a className="inline-flex min-h-11 min-w-[260px] items-center justify-center gap-[17px] border border-[var(--accent)] bg-white/75 px-[18px] text-[9px] font-semibold tracking-[.035em] text-[var(--text-body)] uppercase hover:bg-white max-[760px]:min-h-[47px] max-[760px]:justify-between dark:bg-[var(--surface-dark-translucent)] dark:text-white dark:hover:bg-[var(--surface-dark-button)]" href="/services">Software development services</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
