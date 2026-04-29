import React, { useEffect, useState } from 'react';
import './index.css';

const TWEAK_DEFAULTS = {
  accentColor: '#07D568',
  heroGlow: true,
  sectionGap: 112,
  roundedScale: 28,
  decisionMode: 'action',
};

function LogoMark() {
  return (
    <div className="flex items-center">
      <img src="/logo.jpeg" alt="Reordify" className="h-10 w-auto object-contain" />
    </div>
  );
}

function CountUp({ value, prefix = '', suffix = '', duration = 1200 }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let frame;
    const startTime = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, duration]);
  return <span className="count-up">{prefix}{count.toLocaleString('en-IN')}{suffix}</span>;
}

function Nav({ current, onNavigate, onCta }) {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-line)] bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        {/* Logo — always navigates to home */}
        <button onClick={() => onNavigate('home')} className="focus-ring rounded-2xl text-left">
          <LogoMark />
        </button>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          <button
            onClick={() => onNavigate('product')}
            className={`hover-lift focus-ring rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              current === 'product'
                ? 'text-[var(--color-text)]'
                : 'text-[var(--color-muted)] hover:text-[var(--color-text)]'
            }`}
          >
            Product
          </button>
          {[
            { key: 'pricing', label: 'Pricing' },
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => onNavigate(item.key)}
              className={`hover-lift focus-ring rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                current === item.key
                  ? 'text-[var(--color-text)]'
                  : 'text-[var(--color-muted)] hover:text-[var(--color-text)]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-2 md:flex">
          <button
            onClick={() => onCta('signup')}
            className="hover-lift focus-ring rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-[#062912] shadow-[0_14px_30px_rgba(7,213,104,0.28)]"
          >
            Sign Up
          </button>
        </div>

        {/* Mobile Nav */}
        <div className="flex items-center gap-2 md:hidden">
          {[
            { key: 'product', label: 'Product' },
            { key: 'pricing', label: 'Pricing' },
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => onNavigate(item.key)}
              className={`hover-lift focus-ring rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                current === item.key
                  ? 'text-[var(--color-text)]'
                  : 'text-[var(--color-muted)]'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => onCta('signup')}
            className="hover-lift focus-ring rounded-full bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-[#062912]"
          >
            Sign Up
          </button>
        </div>
      </div>
      <div className="h-[3px] bg-[rgba(18,21,31,0.04)]">
        <div id="scrollProgress" className="progress-bar h-full bg-[var(--color-accent)]" style={{ transform: 'scaleX(0)' }} />
      </div>
    </header>
  );
}

function FlowLine() {
  return (
    <svg className="flow-line block" viewBox="0 0 980 4400" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(140,102,255,0.24)" />
          <stop offset="60%" stopColor="rgba(7,213,104,0.28)" />
          <stop offset="100%" stopColor="rgba(7,213,104,0.08)" />
        </linearGradient>
        <linearGradient id="flowGradient2" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(140,102,255,0.26)" />
          <stop offset="100%" stopColor="rgba(7,213,104,0.72)" />
        </linearGradient>
      </defs>
      <path className="flow-path" d="M520 40 C760 180, 760 340, 530 520 C260 730, 260 920, 540 1130 C810 1330, 740 1580, 450 1770 C170 1960, 190 2210, 490 2410 C780 2590, 760 2860, 450 3070 C190 3250, 200 3490, 520 3710 C760 3880, 750 4140, 520 4340" />
      <path id="activeFlow" className="flow-active" d="M520 40 C760 180, 760 340, 530 520 C260 730, 260 920, 540 1130 C810 1330, 740 1580, 450 1770 C170 1960, 190 2210, 490 2410 C780 2590, 760 2860, 450 3070 C190 3250, 200 3490, 520 3710 C760 3880, 750 4140, 520 4340" style={{ strokeDashoffset: 9000 }} />
    </svg>
  );
}

function Hero({ onCta }) {
  return (
    <section className="reveal relative mx-auto grid max-w-7xl items-center gap-16 px-6 pb-12 pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:px-10 lg:pt-20">
      <div className="relative z-10">
        <div className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-[var(--color-text)] shadow-sm">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-accent)]" />
          <span className="font-medium">Integrated with Shopify</span>
        </div>
        <h1 className="mt-7 max-w-3xl font-display text-[3rem] font-[800] leading-[0.96] tracking-[-0.06em] text-[var(--color-text)] sm:text-[4.2rem] lg:text-[5.25rem]">
          Stop <span className="text-red-500">Losing Sales</span>. Know What to Restock Today.
        </h1>
        <p className="mt-6 max-w-xl text-[1.125rem] leading-8 text-[var(--color-muted)]">
          See what's running out, how much money is at risk, and what to do next.
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <button onClick={() => onCta('trial')} className="hover-lift focus-ring rounded-full bg-[var(--color-accent)] px-6 py-4 text-base font-semibold text-[#062912] shadow-[0_18px_40px_rgba(7,213,104,0.24)]">
            Start Free Trial
          </button>
          <button onClick={() => onCta('demo')} className="hover-lift focus-ring rounded-full border border-[var(--color-line)] bg-white px-6 py-4 text-base font-semibold text-[var(--color-text)]">
            Free Demo
          </button>
        </div>
        <div className="mt-12 grid max-w-xl grid-cols-3 gap-4">
          {[
            ['7 days', 'to first decision'],
            ['$3.8L', 'revenue risk surfaced'],
            ['42 sec', 'to clear next action'],
          ].map((item) => (
            <div key={item[0]} className="rounded-[22px] border border-[var(--color-line)] bg-white p-4 shadow-sm">
              <div className="font-display text-3xl font-[700] tracking-[-0.05em]">{item[0]}</div>
              <div className="mt-2 text-sm leading-6 text-[var(--color-muted)]">{item[1]}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="relative z-10 flex justify-center lg:justify-end">
        <div className="relative w-full max-w-[560px]">
          {TWEAK_DEFAULTS.heroGlow && (
            <div
              className="absolute -right-10 -top-10 h-56 w-56 rounded-full blur-3xl"
              style={{ background: 'radial-gradient(circle, rgba(140,102,255,0.20) 0%, rgba(7,213,104,0.14) 42%, transparent 72%)' }}
            />
          )}
          <div className="hero-float rounded-[32px] border border-[var(--color-line)] bg-white p-5 shadow-[0_40px_100px_rgba(23,28,45,0.10)]">
            <div className="mb-4 flex items-center justify-between rounded-[22px] border border-[var(--color-line)] bg-[rgba(18,21,31,0.02)] px-4 py-3">
              <div>
                <div className="text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">Decision feed</div>
                <div className="mt-1 text-sm font-semibold text-[var(--color-text)]">Thursday, 09:42</div>
              </div>
              <div className="rounded-full bg-[var(--color-accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--color-accent)]">Live recommendation</div>
            </div>
            <article className="decision-pulse hover-lift rounded-[28px] border border-[rgba(229,72,77,0.16)] bg-[linear-gradient(180deg,#ffffff_0%,#fff7f7_100%)] p-6 shadow-[0_18px_40px_rgba(229,72,77,0.10)]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="h-3 w-3 rounded-full bg-[var(--color-alert)]" />
                    <h2 className="font-display text-[1.7rem] font-[700] tracking-[-0.05em]">Hydration Pack</h2>
                  </div>
                  <p className="mt-3 text-base font-medium text-[var(--color-text)]">Stockout in <CountUp value={5} /> days</p>
                  <p className="mt-2 text-[1.05rem] text-[var(--color-alert)]">
                    <CountUp value={1240} prefix="$" /> at risk
                  </p>
                </div>
                <div className="rounded-2xl bg-[var(--color-alert-soft)] px-3 py-2 text-right text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-alert)]">Urgent</div>
              </div>
              <div className="mt-5 rounded-[22px] border border-[rgba(7,213,104,0.16)] bg-[var(--color-accent-soft)] p-4">
                <div className="text-xs uppercase tracking-[0.16em] text-[var(--color-muted)]">Recommended action</div>
                <div className="mt-2 font-display text-[1.8rem] font-[700] tracking-[-0.05em] text-[var(--color-text)]">Order 120 units today</div>
                <button onClick={() => onCta('action')} className="hover-lift focus-ring mt-4 rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-[#062912]">
                  Review order plan
                </button>
              </div>
            </article>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[24px] border border-[var(--color-line)] bg-white p-4 shadow-sm">
                <div className="text-xs uppercase tracking-[0.16em] text-[var(--color-muted)]">Units to reorder</div>
                <div className="mt-2 font-display text-5xl font-[700] tracking-[-0.05em] text-[var(--color-text)]">
                  <CountUp value={120} />
                </div>
                <p className="mt-2 text-sm text-[var(--color-muted)]">Based on sales velocity and lead time.</p>
              </div>
              <div className="rounded-[24px] border border-[var(--color-line)] bg-white p-4 shadow-sm">
                <div className="text-xs uppercase tracking-[0.16em] text-[var(--color-muted)]">Cash protected</div>
                <div className="mt-2 font-display text-5xl font-[700] tracking-[-0.05em] text-[var(--color-text)]">
                  <CountUp value={381200} prefix="$" />
                </div>
                <p className="mt-2 text-sm text-[var(--color-muted)]">Estimated revenue preserved this cycle.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProblemSection() {
  return (
    <section className="reveal mx-auto max-w-7xl px-6 py-28 lg:px-10">
      <div className="mb-16 max-w-2xl">
        <div className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-alert)]">The problem</div>
        <h2 className="mt-4 font-display text-[2.6rem] font-[800] leading-tight tracking-[-0.05em] text-[var(--color-text)] sm:text-[3.4rem]">
          Every wrong inventory decision costs you money
        </h2>
        <p className="mt-4 text-base text-[var(--color-muted)]">Two ways you lose money</p>
      </div>
      <div className="grid gap-8 lg:grid-cols-2">

        {/* Card 1 — Missed Sales */}
        <article className="hover-lift rounded-[32px] border border-[rgba(229,72,77,0.12)] bg-[linear-gradient(180deg,#fff_0%,#fff7f7_100%)] p-10 shadow-sm">
          {/* Label */}
          <div className="mb-5">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-alert)]">Missed sales</span>
          </div>

          {/* Main Number */}
          <div className="font-display text-[3.5rem] font-[800] leading-none tracking-[-0.06em] text-[var(--color-text)]">$86K</div>

          {/* Mini Info Box */}
          <div className="mt-5 rounded-[16px] border border-[rgba(229,72,77,0.15)] bg-white px-4 py-3">
            <span className="text-sm font-medium text-[var(--color-text)]">2 bestsellers run out this week</span>
          </div>

          {/* Supporting line */}
          <p className="mt-5 text-sm text-[var(--color-muted)]">Customers couldn't buy what was out of stock</p>
        </article>

        {/* Card 2 — Blocked Cash */}
        <article className="hover-lift rounded-[32px] border border-[rgba(229,72,77,0.12)] bg-[linear-gradient(180deg,#fff_0%,#fff7f7_100%)] p-10 shadow-sm">
          {/* Label */}
          <div className="mb-5">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-alert)]">Blocked cash</span>
          </div>

          {/* Main Number */}
          <div className="font-display text-[3.5rem] font-[800] leading-none tracking-[-0.06em] text-[var(--color-text)]">$190K</div>

          {/* Mini Info Box */}
          <div className="mt-5 rounded-[16px] border border-[rgba(229,72,77,0.15)] bg-white px-4 py-3">
            <span className="text-sm font-medium text-[var(--color-text)]">39 days of unsold stock on average</span>
          </div>

          {/* Supporting line */}
          <p className="mt-5 text-sm text-[var(--color-muted)]">Money stuck in inventory that isn't selling</p>
        </article>

      </div>
    </section>
  );
}

function ShiftSection() {
  return (
    <section className="reveal mx-auto max-w-7xl px-6 py-28 lg:px-10">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <div className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">The shift</div>
          <h2 className="mt-4 font-display text-[2.6rem] font-[800] leading-tight tracking-[-0.05em] sm:text-[3.4rem]">
            Stop guessing. Start deciding.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-[var(--color-muted)]">
            From scattered data to one clear action at the moment it matters.
          </p>
        </div>
        <div className="grid gap-12 md:grid-cols-2">

          {/* Before Card — muted, structured */}
          <article className="rounded-[32px] border border-[rgba(18,21,31,0.08)] bg-white/50 p-9 shadow-sm opacity-75">
            <div className="mb-6 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-muted)]">Before</div>
            <h3 className="font-display text-[1.6rem] font-[700] tracking-[-0.04em] text-[var(--color-text)]">Spreadsheets & guesswork</h3>
            <ul className="mt-6 space-y-[14px] text-[0.95rem] leading-6 text-[var(--color-muted)]">
              {['Checked too late', 'Risk hidden across tabs', 'Debate instead of action'].map((text) => (
                <li key={text} className="flex items-start gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-[rgba(18,21,31,0.18)] flex-shrink-0" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </article>

          {/* After Card — dominant, structured */}
          <article className="relative z-10 rounded-[32px] border border-[rgba(7,213,104,0.16)] bg-[linear-gradient(180deg,rgba(7,213,104,0.06)_0%,#fff_100%)] p-9 shadow-sm">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[rgba(7,213,104,0.10)] px-4 py-1.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">After</span>
            </div>
            <h3 className="font-display text-[1.6rem] font-[700] tracking-[-0.04em] text-[var(--color-text)]">Clear actions. Fast decisions.</h3>
            <ul className="mt-6 space-y-[14px] text-[0.95rem] leading-6 text-[var(--color-muted)]">
              {['See what needs attention first', 'Know money at risk instantly', 'Take action in one click'].map((text) => (
                <li key={text} className="flex items-start gap-3">
                  <span className="mt-2 h-2 w-2 rounded-full bg-[var(--color-accent)] flex-shrink-0" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </article>

        </div>
      </div>
    </section>
  );
}

function WalkthroughSection({ onCta, copied, onCopy }) {
  return (
    <section className="reveal mx-auto max-w-7xl px-6 py-28 lg:px-10">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <div className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">Product walkthrough</div>
          <h2 className="mt-4 font-display text-[2.4rem] font-[800] leading-tight tracking-[-0.05em] sm:text-[3.2rem]">
            From alert to action in one screen
          </h2>
          <p className="mt-4 text-base text-[var(--color-muted)]">
            See what's at risk, understand the impact, and take action instantly.
          </p>
        </div>
        <div className="tooltip-wrap relative">
          <button onClick={onCopy} className="hover-lift focus-ring rounded-full border border-[var(--color-line)] bg-white px-4 py-3 text-sm font-semibold text-[var(--color-text)]">
            {copied ? 'Copied ✓' : 'Copy decision ID'}
          </button>
          <div role="tooltip" className="tooltip absolute right-0 top-[calc(100%+10px)] w-52 rounded-2xl border border-[var(--color-line)] bg-white p-3 text-xs leading-5 text-[var(--color-muted)] shadow-lg">
            Quick-share the flagged decision with your buyer or ops lead.
          </div>
        </div>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">

        {/* Main card — 3-step flow */}
        <article className="hover-lift rounded-[32px] border border-[var(--color-line)] bg-white p-8 shadow-[0_24px_70px_rgba(23,28,45,0.08)]">
          {/* Header */}
          <div className="mb-8">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-muted)]">Stockout alert</div>
            <div className="mt-1 flex items-center gap-3">
              <span className="text-sm font-semibold text-[var(--color-text)]">Hydration Pack</span>
              <span className="rounded-full bg-[var(--color-alert-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-alert)]">5 days left</span>
            </div>
          </div>

          {/* 3-step flow */}
          <div className="space-y-4">
            {/* Step 1 — Alert */}
            <div className="flex items-center gap-4 rounded-[20px] border border-[var(--color-line)] bg-[rgba(18,21,31,0.02)] p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[rgba(229,72,77,0.10)] text-sm font-bold text-[var(--color-alert)]">1</div>
              <div className="flex-1">
                <div className="text-xs uppercase tracking-[0.14em] text-[var(--color-muted)]">Step 1</div>
                <div className="mt-1 text-sm font-semibold text-[var(--color-text)]">Stockout detected</div>
              </div>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-alert)" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
            </div>

            {/* Step 2 — Impact */}
            <div className="flex items-center gap-4 rounded-[20px] border border-[var(--color-line)] bg-[rgba(18,21,31,0.02)] p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[rgba(229,72,77,0.10)] text-sm font-bold text-[var(--color-alert)]">2</div>
              <div className="flex-1">
                <div className="text-xs uppercase tracking-[0.14em] text-[var(--color-muted)]">Step 2</div>
                <div className="mt-1 text-sm font-semibold text-[var(--color-text)]">$1,240 at risk</div>
                <div className="mt-0.5 text-xs text-[var(--color-muted)]">Revenue exposed</div>
              </div>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-alert)" strokeWidth="2">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                <line x1="12" y1="9" x2="12" y2="13"/>
                <line x1="12" y1="17" x2="12.01" y2="17"/>
              </svg>
            </div>

            {/* Step 3 — Action (dominant) */}
            <div className="rounded-[24px] border-2 border-[rgba(7,213,104,0.25)] bg-[var(--color-accent-soft)] p-6">
              <div className="mb-2 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-sm font-bold text-[var(--color-accent)]">3</div>
                <span className="text-xs uppercase tracking-[0.14em] text-[var(--color-accent)]">Step 3 — Action</span>
              </div>
              <div className="font-display text-[2.2rem] font-[800] tracking-[-0.05em] text-[var(--color-text)]">Order 120 units today</div>
              <div className="mt-2 text-sm text-[var(--color-muted)]">Before 4:00 PM to avoid weekend stockout</div>
            </div>
          </div>

          {/* Final action bar */}
          <div className="mt-6 rounded-[24px] border border-[rgba(7,213,104,0.15)] bg-white px-6 py-5 shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-sm font-medium text-[var(--color-text)]">Place PO-2841 now to avoid weekend stockout</div>
                <div className="mt-1 text-xs text-[var(--color-muted)]">BluePeak Fulfillment · $42,600 · Est. Tue</div>
              </div>
              <button onClick={() => onCta('purchase')} className="hover-lift focus-ring shrink-0 rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-[#062912] shadow-[0_14px_30px_rgba(7,213,104,0.25)]">
                Approve Order
              </button>
            </div>
          </div>
        </article>

        {/* Right side cards */}
        <div className="grid gap-5">
          {/* Card 1 — No analysis needed */}
          <article className="rounded-[28px] border border-[var(--color-line)] bg-white p-6 shadow-sm">
            <div className="mb-4 text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">No analysis needed</div>
            <h3 className="font-display text-[1.3rem] font-[700] tracking-[-0.04em] text-[var(--color-text)]">
              Everything you need in one view
            </h3>
            <div className="mt-5 space-y-3">
              {[
                { label: 'SKU to act on' },
                { label: 'Money at risk' },
                { label: 'What to do next' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3 rounded-[14px] bg-[rgba(18,21,31,0.03)] px-4 py-3">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-accent-soft)]">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  </span>
                  <span className="text-sm font-medium text-[var(--color-text)]">{item.label}</span>
                </div>
              ))}
            </div>
          </article>

          {/* Card 2 — Nothing urgent */}
          <article className="rounded-[28px] border border-[var(--color-line)] bg-white p-6 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[rgba(7,213,104,0.10)]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold text-[var(--color-text)]">Nothing urgent? You're covered.</div>
                <div className="mt-1 text-sm text-[var(--color-muted)]">All products are within safe stock levels.</div>
                <button onClick={() => onCta('review-slow')} className="hover-lift focus-ring mt-4 rounded-full border border-[var(--color-line)] px-4 py-2 text-sm font-semibold text-[var(--color-text)]">
                  Review inventory
                </button>
              </div>
            </div>
          </article>

          {/* View Product CTA */}
          <button
            onClick={() => onCta('view-product')}
            className="hover-lift focus-ring w-full rounded-[24px] border border-[var(--color-line)] bg-white px-6 py-5 text-left shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold text-[var(--color-text)]">Explore the full product experience</div>
                <div className="mt-1 text-xs text-[var(--color-muted)]">See how Reordify tracks inventory, predicts demand, and guides every decision</div>
              </div>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-muted)" strokeWidth="2">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}

function ImpactSection() {
  return (
    <section className="reveal mx-auto max-w-7xl px-6 py-28 lg:px-10">
      <div className="max-w-2xl">
        <div className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">Economic impact</div>
        <h2 className="mt-4 font-display text-[2.4rem] font-[800] leading-tight tracking-[-0.05em] sm:text-[3.2rem]">
          Built for real business impact
        </h2>
      </div>
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {[
          ['Reduce dead inventory', 'Free up cash that would otherwise get trapped in low-velocity variants.', '19-day faster correction window'],
          ['Improve cash flow', 'Order only what your near-term demand and lead time justify.', '$2.4L less excess buying'],
          ['Prevent lost sales', 'Catch risk before your top SKU disappears from the shelf.', '87% fewer surprise stockouts'],
        ].map((card, idx) => (
          <article key={card[0]} className="hover-lift rounded-[30px] border border-[var(--color-line)] bg-white p-7 shadow-sm">
            <div className={`h-1.5 w-14 rounded-full ${idx === 0 ? 'bg-[rgba(140,102,255,0.42)]' : idx === 1 ? 'bg-[var(--color-accent)]' : 'bg-[var(--color-alert)]'}`} />
            <h3 className="mt-6 font-display text-[1.8rem] font-[700] tracking-[-0.05em]">{card[0]}</h3>
            <p className="mt-3 text-base leading-8 text-[var(--color-muted)]">{card[1]}</p>
            <div className="mt-8 rounded-[22px] bg-[rgba(18,21,31,0.03)] px-4 py-3 text-sm font-semibold text-[var(--color-text)]">{card[2]}</div>
          </article>
        ))}
      </div>
    </section>
  );
}

function TrustSection() {
  return (
    <section className="reveal mx-auto max-w-7xl px-6 py-24 lg:px-10">
      <div className="rounded-[34px] border border-[var(--color-line)] bg-[linear-gradient(135deg,rgba(140,102,255,0.08),rgba(7,213,104,0.08),#fff)] p-8 shadow-sm lg:p-10">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">Trust</div>
            <h2 className="mt-4 font-display text-[2.2rem] font-[800] leading-tight tracking-[-0.05em] sm:text-[2.8rem]">
              Fast enough for operators, simple enough for founders
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              ['Works with Shopify', 'Pulls live inventory and sales context directly into your decision flow.'],
              ['No setup required', 'Connect the store, let the system flag what matters first.'],
              ['Decisions in seconds', 'From risk surfaced to clear action without digging through tabs.'],
            ].map((item) => (
              <article key={item[0]} className="rounded-[24px] border border-[rgba(18,21,31,0.08)] bg-white/90 p-5 backdrop-blur">
                <h3 className="font-semibold text-[var(--color-text)]">{item[0]}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--color-muted)]">{item[1]}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductViewSection({ mode, setMode, onCta }) {
  const modes = [
    { key: 'risk', label: 'Risk' },
    { key: 'revenue', label: 'Revenue' },
    { key: 'action', label: 'Action' },
  ];
  return (
    <section className="reveal mx-auto max-w-7xl px-6 py-28 lg:px-10">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <div className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">Product</div>
          <h2 className="mt-4 font-display text-[2.4rem] font-[800] leading-tight tracking-[-0.05em] sm:text-[3.2rem]">
            See exactly what to do next
          </h2>
        </div>
        <div className="inline-flex rounded-full border border-[var(--color-line)] bg-white p-1 shadow-sm">
          {modes.map((item) => (
            <button
              key={item.key}
              onClick={() => setMode(item.key)}
              className={`hover-lift focus-ring rounded-full px-4 py-2 text-sm font-semibold ${mode === item.key ? 'bg-[rgba(18,21,31,0.06)] text-[var(--color-text)] shadow-sm' : 'text-[var(--color-muted)]'}`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-12 grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
        <article className="rounded-[34px] border border-[var(--color-line)] bg-white p-5 shadow-[0_30px_80px_rgba(23,28,45,0.08)] lg:p-7">
          <div className="flex items-center justify-between rounded-[22px] border border-[var(--color-line)] px-4 py-3">
            <div>
              <div className="text-xs uppercase tracking-[0.16em] text-[var(--color-muted)]">Stockout alert</div>
              <div className="mt-1 text-base font-semibold text-[var(--color-alert)]">Hydration Pack</div>
            </div>
            <div className="rounded-full bg-[rgba(18,21,31,0.04)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-muted)]">
              5 days left
            </div>
          </div>

          {mode === 'risk' && (
            <div className="view-panel mt-6">
              <div className="rounded-[28px] border border-[rgba(229,72,77,0.12)] bg-[linear-gradient(180deg,#fff_0%,#fff7f7_100%)] p-6">
                <div className="text-xs uppercase tracking-[0.16em] text-[var(--color-alert)]">Risk</div>
                <div className="mt-3 font-display text-[2.5rem] font-[800] tracking-[-0.05em] text-[var(--color-text)]">$1,240</div>
                <div className="mt-3 rounded-[16px] border border-[rgba(229,72,77,0.10)] bg-white px-4 py-3 text-sm text-[var(--color-muted)]">
                  Revenue at risk if stock runs out before reorder arrives.
                </div>
              </div>
              <div className="mt-4 rounded-[28px] border border-[var(--color-line)] bg-[rgba(18,21,31,0.02)] p-6">
                <div className="text-xs uppercase tracking-[0.16em] text-[var(--color-muted)] mb-4">Supporting signals</div>
                <div className="space-y-3">
                  {['Lead time: 9 days', 'Avg. daily sales: 24 units', 'Current stock: 132 units'].map((t) => (
                    <div key={t} className="rounded-[14px] bg-white px-4 py-3 text-sm font-medium text-[var(--color-text)]">{t}</div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {mode === 'revenue' && (
            <div className="view-panel mt-6">
              <div className="rounded-[28px] border border-[var(--color-line)] bg-[linear-gradient(180deg,rgba(7,213,104,0.08),#fff)] p-6">
                <div className="text-xs uppercase tracking-[0.16em] text-[var(--color-accent)]">Revenue</div>
                <div className="mt-3 font-display text-[2.5rem] font-[800] tracking-[-0.05em] text-[var(--color-text)]">$8,920</div>
                <div className="mt-3 text-sm text-[var(--color-muted)]">7-day run rate protected by keeping stock available.</div>
              </div>
              <div className="mt-4 rounded-[28px] border border-[var(--color-line)] bg-white p-6">
                <div className="space-y-3">
                  {[['Today', '$1,180'], ['Tomorrow', '$1,260'], ['3 days', '$1,410'], ['7 days', '$8,920']].map((row) => (
                    <div key={row[0]} className="flex items-center justify-between rounded-[14px] bg-[rgba(18,21,31,0.03)] px-4 py-3">
                      <span className="text-sm text-[var(--color-muted)]">{row[0]}</span>
                      <span className="font-semibold text-[var(--color-text)]">{row[1]}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {mode === 'action' && (
            <div className="view-panel mt-6">
              {/* Decision — most dominant */}
              <div className="rounded-[28px] border border-[rgba(7,213,104,0.20)] bg-[var(--color-accent-soft)] p-6">
                <div className="text-xs uppercase tracking-[0.16em] text-[var(--color-accent)] mb-2">Decision</div>
                <div className="font-display text-[2.8rem] font-[800] leading-[1] tracking-[-0.05em] text-[var(--color-text)]">Order 120 units today</div>
                <div className="mt-3 text-sm text-[var(--color-muted)]">Before 4:00 PM to avoid weekend stockout</div>
              </div>

              {/* Secondary metrics */}
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="rounded-[20px] border border-[var(--color-line)] bg-white p-5">
                  <div className="text-xs uppercase tracking-[0.14em] text-[var(--color-alert)]">Risk</div>
                  <div className="mt-2 font-display text-[1.8rem] font-[700] tracking-[-0.04em] text-[var(--color-text)]">$1,240</div>
                </div>
                <div className="rounded-[20px] border border-[var(--color-line)] bg-white p-5">
                  <div className="text-xs uppercase tracking-[0.14em] text-[var(--color-accent)]">Revenue</div>
                  <div className="mt-2 font-display text-[1.8rem] font-[700] tracking-[-0.04em] text-[var(--color-text)]">$8,920</div>
                </div>
              </div>

              {/* Action box */}
              <div className="mt-4 rounded-[24px] border border-[rgba(7,213,104,0.12)] bg-white px-5 py-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-sm font-medium text-[var(--color-text)]">Place PO-2841 now to avoid weekend stockout</div>
                    <div className="mt-1 text-xs text-[var(--color-muted)]">BluePeak Fulfillment · $42,600 · Est. Tue</div>
                  </div>
                  <button onClick={() => onCta('approve')} className="hover-lift focus-ring shrink-0 rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-[#062912] shadow-[0_14px_30px_rgba(7,213,104,0.28)]">
                    Approve Order
                  </button>
                </div>
              </div>
            </div>
          )}
        </article>

        {/* Right side cards */}
        <div className="grid gap-5">
          {/* Card 1 — Everything in one view */}
          <article className="rounded-[28px] border border-[var(--color-line)] bg-white p-6 shadow-sm">
            <div className="text-xs uppercase tracking-[0.18em] text-[var(--color-muted)] mb-4">One view</div>
            <h3 className="font-display text-[1.3rem] font-[700] tracking-[-0.04em] text-[var(--color-text)]">
              Everything you need, nothing you don't
            </h3>
            <div className="mt-4 space-y-3">
              {[
                { icon: '📦', label: 'SKU' },
                { icon: '⚠️', label: 'Risk' },
                { icon: '💰', label: 'Money' },
                { icon: '✅', label: 'Action' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3 rounded-[14px] bg-[rgba(18,21,31,0.03)] px-4 py-3">
                  <span className="text-base">{item.icon}</span>
                  <span className="text-sm font-medium text-[var(--color-text)]">{item.label}</span>
                </div>
              ))}
            </div>
          </article>

          {/* Card 2 — No urgent decisions */}
          <article className="rounded-[28px] border border-[var(--color-line)] bg-white p-6 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[rgba(7,213,104,0.10)]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold text-[var(--color-text)]">No urgent decisions right now</div>
                <div className="mt-1 text-sm text-[var(--color-muted)]">All SKUs are in safe range. Check slower movers next.</div>
                <button onClick={() => onCta('review-slow')} className="hover-lift focus-ring mt-4 rounded-full border border-[var(--color-line)] px-4 py-2 text-sm font-semibold text-[var(--color-text)]">
                  Review inventory
                </button>
              </div>
            </div>
          </article>

          {/* View full product CTA */}
          <button
            onClick={() => onCta('view-product')}
            className="hover-lift focus-ring w-full rounded-[24px] border border-[var(--color-line)] bg-white px-6 py-5 text-left shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold text-[var(--color-text)]">View full product</div>
                <div className="mt-1 text-xs text-[var(--color-muted)]">Explore how Reordify works in detail</div>
              </div>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-muted)" strokeWidth="2">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}

function PricingSection({ openFaq, setOpenFaq, onCta }) {
  const faqs = [
    ['How does it work?', 'Reordify connects to Shopify, reads current sales and stock context, and surfaces the next inventory action instead of another dashboard.'],
    ['Is setup complicated?', 'No. Most stores connect in minutes and start seeing recommendations without a long onboarding process.'],
    ['How is pricing structured?', 'You can start on Free for basic alerts, then move to Pro for forecasting, advanced alerts, and deeper decision support.'],
    ["What's the difference between Free and Pro?", 'Free helps you spot risk. Pro helps you make higher-confidence reorder decisions with forecasting and advanced signals.'],
  ];
  return (
    <section className="reveal mx-auto max-w-7xl px-6 py-28 lg:px-10">
      <div className="max-w-2xl">
        <div className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">Pricing</div>
        <h2 className="mt-4 font-display text-[2.4rem] font-[800] leading-tight tracking-[-0.05em] sm:text-[3.2rem]">
          Simple pricing for decisive teams
        </h2>
      </div>
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <article className="hover-lift rounded-[32px] border border-[var(--color-line)] bg-white p-8 shadow-sm">
          <div className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-muted)]">Free</div>
          <div className="mt-4 font-display text-[4rem] font-[800] leading-none tracking-[-0.06em]">$0</div>
          <div className="mt-2 text-base text-[var(--color-muted)]">For brands getting started with stock alerts</div>
          <ul className="mt-8 space-y-4 text-base leading-7 text-[var(--color-text)]">
            {['Basic alerts', 'Limited usage', 'Shopify connection'].map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[rgba(18,21,31,0.24)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <button onClick={() => onCta('free')} className="hover-lift focus-ring mt-8 rounded-full border border-[var(--color-line)] px-5 py-3 text-sm font-semibold text-[var(--color-text)]">
            Start Free Trial
          </button>
        </article>
        <article className="hover-lift rounded-[32px] border border-[rgba(7,213,104,0.16)] bg-[linear-gradient(180deg,rgba(7,213,104,0.08),#fff)] p-8 shadow-[0_22px_60px_rgba(7,213,104,0.10)]">
          <div className="flex items-center justify-between gap-4">
            <div className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">Pro</div>
            <div className="rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent)] shadow-sm">
              Most popular
            </div>
          </div>
          <div className="mt-4 font-display text-[4rem] font-[800] leading-none tracking-[-0.06em]">$29</div>
          <div className="mt-2 text-base text-[var(--color-muted)]">For operators who need smarter reorder decisions</div>
          <ul className="mt-8 space-y-4 text-base leading-7 text-[var(--color-text)]">
            {['Forecasting', 'Advanced alerts', 'Insights'].map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[var(--color-accent)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <button onClick={() => onCta('pro')} className="hover-lift focus-ring mt-8 rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-[#062912]">
            Choose Pro
          </button>
        </article>
      </div>
      <div className="mt-16 rounded-[32px] border border-[var(--color-line)] bg-white p-6 shadow-sm lg:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <h3 className="font-display text-[2rem] font-[700] tracking-[-0.05em]">FAQ</h3>
          <div className="text-sm text-[var(--color-muted)]">Everything teams ask before switching from spreadsheets</div>
        </div>
        <div className="mt-8 space-y-4">
          {faqs.map((faq, idx) => (
            <article key={faq[0]} className="rounded-[24px] border border-[var(--color-line)] px-5 py-4">
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="hover-lift focus-ring flex w-full items-center justify-between gap-4 rounded-2xl text-left"
              >
                <span className="text-base font-semibold text-[var(--color-text)]">{faq[0]}</span>
                <span className="text-xl text-[var(--color-muted)]">{openFaq === idx ? '−' : '+'}</span>
              </button>
              {openFaq === idx && <div className="view-panel pt-4 text-sm leading-7 text-[var(--color-muted)]">{faq[1]}</div>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA({ onCta }) {
  return (
    <section className="reveal mx-auto max-w-7xl px-6 py-28 lg:px-10">
      <div className="rounded-[38px] border border-[rgba(18,21,31,0.08)] bg-[linear-gradient(135deg,rgba(140,102,255,0.10),rgba(7,213,104,0.12),#ffffff)] p-10 shadow-[0_28px_70px_rgba(23,28,45,0.08)] lg:p-14">
        <div className="max-w-3xl">
          <div className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">Ready when you are</div>
          <h2 className="mt-4 font-display text-[2.6rem] font-[800] leading-[1.02] tracking-[-0.05em] sm:text-[3.6rem]">
            Make your next inventory decision in seconds
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--color-muted)]">
            Connect your store, surface the highest-risk SKU, and move from uncertainty to action fast.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <button onClick={() => onCta('trial')} className="hover-lift focus-ring rounded-full bg-[var(--color-accent)] px-6 py-4 text-base font-semibold text-[#062912] shadow-[0_18px_40px_rgba(7,213,104,0.22)]">
              Start Free Trial
            </button>
            <button onClick={() => onCta('demo')} className="hover-lift focus-ring rounded-full border border-[var(--color-line)] bg-white px-6 py-4 text-base font-semibold text-[var(--color-text)]">
              Free Demo
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function PrivacyPolicyPage({ onNavigate }) {
  return (
    <div className="mx-auto max-w-[720px] px-6 py-20 lg:px-8">
      {/* Header */}
      <div className="mb-12">
        <h1 className="font-display text-3xl font-bold tracking-[-0.03em] text-[var(--color-text)]">Privacy Policy</h1>
        <p className="mt-3 text-sm text-[var(--color-muted)]">Last updated: April 2026</p>
      </div>

      {/* Intro */}
      <section className="mb-10">
        <p className="text-base leading-relaxed text-[var(--color-text)]">
          Reordify is an inventory forecasting tool for Shopify merchants. This policy explains what data we collect, why we collect it, and how we keep it safe. We've written it to be plain and readable, not legalese.
        </p>
      </section>

      {/* Who we are */}
      <section className="mb-10">
        <h2 className="mb-4 font-display text-xl font-bold tracking-[-0.02em] text-[var(--color-text)]">Who we are</h2>
        <p className="text-base leading-relaxed text-[var(--color-muted)]">
          Reordify is a product built for Shopify and D2C brands. We help teams know exactly what to restock before they lose sales. Our team is small, focused, and genuinely cares about getting inventory decisions right for your business.
        </p>
      </section>

      {/* What data we collect */}
      <section className="mb-10">
        <h2 className="mb-4 font-display text-xl font-bold tracking-[-0.02em] text-[var(--color-text)]">What data we collect</h2>
        <ul className="space-y-3">
          {[
            { label: 'Order history', desc: 'Your past sales data to forecast future demand' },
            { label: 'Product & inventory data', desc: 'SKUs, stock levels, and lead times to calculate replenishment needs' },
            { label: 'Store metadata', desc: 'Shopify store information needed to connect and sync properly' },
          ].map((item) => (
            <li key={item.label} className="flex gap-3 text-base">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
              <span className="text-[var(--color-text)]">{item.label} — {item.desc}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* How we use your data */}
      <section className="mb-10">
        <h2 className="mb-4 font-display text-xl font-bold tracking-[-0.02em] text-[var(--color-text)]">How we use your data</h2>
        <p className="text-base leading-relaxed text-[var(--color-muted)]">
          We use your data to generate inventory forecasts, highlight products at risk of stockout, and suggest reorder quantities based on your sales velocity and lead times. That's it. We don't use your data for ads, analytics dashboards sold to third parties, or any purpose beyond improving your inventory decisions.
        </p>
      </section>

      {/* Data sharing */}
      <section className="mb-10">
        <h2 className="mb-4 font-display text-xl font-bold tracking-[-0.02em] text-[var(--color-text)]">Data sharing & third parties</h2>
        <p className="mb-4 rounded-2xl border border-[rgba(7,213,104,0.2)] bg-[var(--color-accent-soft)] px-5 py-4 text-base font-medium text-[var(--color-text)]">
          We do not sell, rent, or share your store data with any third party. Period.
        </p>
        <p className="mb-3 text-base text-[var(--color-muted)]">We work with a small number of trusted providers:</p>
        <ul className="space-y-2">
          <li className="flex gap-3 text-base">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-muted)]" />
            <span className="text-[var(--color-text)]"><strong>Neon</strong> — our cloud database where your data is stored securely</span>
          </li>
          <li className="flex gap-3 text-base">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-muted)]" />
            <span className="text-[var(--color-text)]"><strong>Shopify</strong> — your store platform, connected via official OAuth</span>
          </li>
        </ul>
      </section>

      {/* Data retention & deletion */}
      <section className="mb-10">
        <h2 className="mb-4 font-display text-xl font-bold tracking-[-0.02em] text-[var(--color-text)]">Data retention & deletion</h2>
        <p className="text-base leading-relaxed text-[var(--color-muted)]">
          You can delete your account and all associated data at any time from your settings. When you delete your account, we remove your data from our systems within 30 days. We keep some anonymized usage data for product improvement purposes, but this data cannot be linked back to your store.
        </p>
      </section>

      {/* Security */}
      <section className="mb-10">
        <h2 className="mb-4 font-display text-xl font-bold tracking-[-0.02em] text-[var(--color-text)]">Security</h2>
        <ul className="space-y-3">
          {[
            'Data encrypted in transit and at rest',
            'Row-level security so each store only sees its own data',
            'Secure OAuth storage — we never store your Shopify credentials',
            "No customer PII stored beyond what's needed for app functionality",
          ].map((item) => (
            <li key={item} className="flex gap-3 text-base">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
              <span className="text-[var(--color-text)]">{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Your rights */}
      <section className="mb-10">
        <h2 className="mb-4 font-display text-xl font-bold tracking-[-0.02em] text-[var(--color-text)]">Your rights</h2>
        <ul className="space-y-3">
          {[
            'Access your data at any time',
            'Export your data in a portable format',
            'Delete your account and all associated data',
            'Contact us with any privacy concerns — we respond within 48 hours',
          ].map((item) => (
            <li key={item} className="flex gap-3 text-base">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-accent)]" />
              <span className="text-[var(--color-muted)]">{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Contact */}
      <section className="mb-10 border-t border-[var(--color-line)] pt-10">
        <h2 className="mb-4 font-display text-xl font-bold tracking-[-0.02em] text-[var(--color-text)]">Contact us</h2>
        <p className="mb-2 text-base text-[var(--color-text)]">Reordify</p>
        <p className="text-base text-[var(--color-muted)]">
          Email: <a href="mailto:privacy@reordify.com" className="text-[var(--color-accent)] hover:underline">privacy@reordify.com</a>
        </p>
      </section>

      {/* Back to home */}
      <div className="mt-12">
        <button
          onClick={() => onNavigate('home')}
          className="text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--color-text)]"
        >
          ← Back to home
        </button>
      </div>
    </div>
  );
}

function ProductPage({ onCta }) {
  return (
    <div className="min-h-screen">
      {/* SECTION 1 — ENTRY (Centered walkthrough UI) */}
      <section className="mx-auto max-w-4xl px-6 py-20 lg:px-10">
        <div className="rounded-[28px] border border-[var(--color-line)] bg-white p-8 shadow-[0_20px_60px_rgba(23,28,45,0.08)] lg:p-10">
          <div className="flex items-center justify-between border-b border-[var(--color-line)] pb-4">
            <div className="flex items-center gap-3">
              <div className="h-3 w-3 rounded-full bg-[var(--color-alert)]" />
              <span className="font-medium text-[var(--color-text)]">Stockout Alert</span>
            </div>
            <span className="text-sm text-[var(--color-muted)]">2 hours ago</span>
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="flex items-end gap-4">
                <div>
                  <div className="text-sm text-[var(--color-muted)]">SKU</div>
                  <div className="mt-1 font-display text-xl font-bold text-[var(--color-text)]">WRN-BLK-L</div>
                </div>
                <div className="h-10 w-px bg-[var(--color-line)]" />
                <div>
                  <div className="text-sm text-[var(--color-muted)]">Days left</div>
                  <div className="mt-1 font-display text-2xl font-bold text-[var(--color-alert)]">3</div>
                </div>
                <div className="h-10 w-px bg-[var(--color-line)]" />
                <div>
                  <div className="text-sm text-[var(--color-muted)]">Revenue at risk</div>
                  <div className="mt-1 font-display text-2xl font-bold text-[var(--color-text)]">$12,480</div>
                </div>
              </div>
              <div className="mt-6">
                <div className="text-sm text-[var(--color-muted)]">Recommended action</div>
                <div className="mt-2 rounded-2xl bg-[rgba(7,213,104,0.08)] p-4">
                  <span className="font-display text-2xl font-bold text-[var(--color-accent)]">Order 120 units today</span>
                </div>
              </div>
            </div>
            <div className="flex items-end">
              <button className="hover-lift focus-ring w-full rounded-full bg-[var(--color-accent)] py-4 text-sm font-semibold text-[#062912] shadow-[0_14px_30px_rgba(7,213,104,0.28)]">
                Approve Order
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — BREAKDOWN (3 cards) */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Alert Card */}
          <div className="rounded-[24px] border border-[var(--color-line)] bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-3 w-3 rounded-full bg-[var(--color-alert)]" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-alert)]">Alert</span>
            </div>
            <div className="space-y-3">
              <div className="rounded-xl bg-[var(--color-alert-soft)] px-3 py-2">
                <div className="text-xs text-[var(--color-alert)]">Stockout risk</div>
                <div className="font-display text-lg font-bold text-[var(--color-alert)]">3 days left</div>
              </div>
              <div className="rounded-xl border border-[var(--color-line)] px-3 py-2">
                <div className="text-xs text-[var(--color-muted)]">SKU</div>
                <div className="font-medium text-[var(--color-text)]">WRN-BLK-L</div>
              </div>
            </div>
            <p className="mt-4 text-sm text-[var(--color-muted)]">We detect risk before it happens</p>
          </div>

          {/* Impact Card */}
          <div className="rounded-[24px] border border-[var(--color-line)] bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-3 w-3 rounded-full bg-[var(--color-text)]" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text)]">Impact</span>
            </div>
            <div className="space-y-3">
              <div className="rounded-xl bg-[rgba(18,21,31,0.04)] px-3 py-2">
                <div className="text-xs text-[var(--color-muted)]">Revenue at risk</div>
                <div className="font-display text-2xl font-bold text-[var(--color-text)]">$12,480</div>
              </div>
              <div className="rounded-xl border border-[var(--color-line)] px-3 py-2">
                <div className="text-xs text-[var(--color-muted)]">Daily sales velocity</div>
                <div className="font-medium text-[var(--color-text)]">8 units/day</div>
              </div>
            </div>
            <p className="mt-4 text-sm text-[var(--color-muted)]">See exactly how much money is on the line</p>
          </div>

          {/* Action Card */}
          <div className="rounded-[24px] border-2 border-[var(--color-accent)] bg-white p-6 shadow-[0_14px_40px_rgba(7,213,104,0.12)]">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-3 w-3 rounded-full bg-[var(--color-accent)]" />
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-accent)]">Action</span>
            </div>
            <div className="space-y-3">
              <div className="rounded-xl bg-[var(--color-accent-soft)] px-3 py-2">
                <div className="text-xs text-[var(--color-accent)]">Recommended</div>
                <div className="font-display text-lg font-bold text-[var(--color-accent)]">Order 120 units</div>
              </div>
              <button className="hover-lift focus-ring w-full rounded-full bg-[var(--color-accent)] py-3 text-sm font-semibold text-[#062912]">
                Approve Order
              </button>
            </div>
            <p className="mt-4 text-sm text-[var(--color-muted)]">Take action in one click</p>
          </div>
        </div>
      </section>

      {/* SECTION 3 — NAVIGATION (Tabs) */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* At Risk Tab */}
          <div className="rounded-[24px] border border-[var(--color-line)] bg-white shadow-sm">
            <div className="flex border-b border-[var(--color-line)]">
              <button className="flex-1 border-b-2 border-[var(--color-accent)] px-4 py-3 text-sm font-medium text-[var(--color-text)]">At Risk</button>
              <button className="flex-1 px-4 py-3 text-sm font-medium text-[var(--color-muted)]">All</button>
              <button className="flex-1 px-4 py-3 text-sm font-medium text-[var(--color-muted)]">Insights</button>
            </div>
            <div className="space-y-3 p-4">
              <div className="flex items-center justify-between rounded-xl border border-[var(--color-line)] p-3">
                <div>
                  <div className="text-xs text-[var(--color-muted)]">WRN-BLK-L</div>
                  <div className="font-medium text-[var(--color-text)]">3 days</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-[var(--color-alert)]">$12,480</div>
                  <div className="text-xs text-[var(--color-accent)]">Order 120</div>
                </div>
              </div>
            </div>
            <div className="border-t border-[var(--color-line)] p-4">
              <p className="text-xs text-[var(--color-muted)]">See what needs attention first</p>
            </div>
          </div>

          {/* All Products Tab */}
          <div className="rounded-[24px] border border-[var(--color-line)] bg-white shadow-sm">
            <div className="flex border-b border-[var(--color-line)]">
              <button className="flex-1 px-4 py-3 text-sm font-medium text-[var(--color-muted)]">At Risk</button>
              <button className="flex-1 border-b-2 border-[var(--color-accent)] px-4 py-3 text-sm font-medium text-[var(--color-text)]">All</button>
              <button className="flex-1 px-4 py-3 text-sm font-medium text-[var(--color-muted)]">Insights</button>
            </div>
            <div className="space-y-3 p-4">
              {['WRN-BLK-L', 'CRG-NAV-M', 'HOD-WHT-S'].map((sku) => (
                <div key={sku} className="flex items-center justify-between rounded-xl border border-[var(--color-line)] p-3">
                  <div className="text-xs text-[var(--color-muted)]">{sku}</div>
                  <div className="h-2 w-24 rounded-full bg-[rgba(18,21,31,0.08)]">
                    <div className="h-2 w-16 rounded-full bg-[var(--color-accent)]" />
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-[var(--color-line)] p-4">
              <p className="text-xs text-[var(--color-muted)]">Track everything in one place</p>
            </div>
          </div>

          {/* Insights Tab */}
          <div className="rounded-[24px] border border-[var(--color-line)] bg-white shadow-sm">
            <div className="flex border-b border-[var(--color-line)]">
              <button className="flex-1 px-4 py-3 text-sm font-medium text-[var(--color-muted)]">At Risk</button>
              <button className="flex-1 px-4 py-3 text-sm font-medium text-[var(--color-muted)]">All</button>
              <button className="flex-1 border-b-2 border-[var(--color-accent)] px-4 py-3 text-sm font-medium text-[var(--color-text)]">Insights</button>
            </div>
            <div className="space-y-3 p-4">
              <div className="rounded-xl border border-[var(--color-line)] p-3">
                <div className="text-xs text-[var(--color-muted)]">Top seller</div>
                <div className="font-medium text-[var(--color-text)]">WRN-BLK-L</div>
              </div>
              <div className="rounded-xl border border-[var(--color-line)] p-3">
                <div className="text-xs text-[var(--color-muted)]">Velocity trend</div>
                <div className="font-medium text-[var(--color-accent)]">+12% this week</div>
              </div>
            </div>
            <div className="border-t border-[var(--color-line)] p-4">
              <p className="text-xs text-[var(--color-muted)]">Understand demand patterns</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — DECISION LOGIC */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="mx-auto max-w-md text-center">
          <div className="rounded-[24px] border border-[var(--color-line)] bg-white p-8 shadow-sm">
            <div className="mb-4 text-sm text-[var(--color-muted)]">Your decision</div>
            <div className="rounded-2xl bg-[var(--color-accent-soft)] p-6">
              <span className="font-display text-4xl font-bold text-[var(--color-accent)]">Order 120 units</span>
            </div>
            <p className="mt-6 text-sm text-[var(--color-muted)]">Based on recent sales and trends</p>
          </div>
        </div>
      </section>

      {/* SECTION 5 — EMPTY STATE */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="mx-auto max-w-sm text-center">
          <div className="rounded-[24px] border border-[var(--color-line)] bg-white p-8 shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-accent-soft)]">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <h3 className="mt-6 font-display text-xl font-bold text-[var(--color-text)]">No urgent decisions</h3>
            <p className="mt-2 text-sm text-[var(--color-muted)]">Everything is under control</p>
          </div>
        </div>
      </section>

      {/* SECTION 6 — CTA */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button
            onClick={() => onCta('trial')}
            className="hover-lift focus-ring rounded-full bg-[var(--color-accent)] px-8 py-4 text-sm font-semibold text-[#062912] shadow-[0_14px_30px_rgba(7,213,104,0.28)]"
          >
            Start Free Trial
          </button>
          <button
            onClick={() => onCta('demo')}
            className="hover-lift focus-ring rounded-full border border-[var(--color-line)] bg-white px-8 py-4 text-sm font-semibold text-[var(--color-text)]"
          >
            Free Demo
          </button>
        </div>
      </section>
    </div>
  );
}

function Footer({ onNavigate }) {
  return (
    <footer className="border-t border-[var(--color-line)] bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-6 px-8 py-5">
        <span className="text-xs text-[var(--color-muted)]">© 2026 Reordify. All rights reserved.</span>
        <button onClick={() => onNavigate('privacy')} className="text-xs text-[var(--color-muted)] transition-colors hover:text-[var(--color-text)]">
          Privacy Policy
        </button>
        <a href="#" className="text-xs text-[var(--color-muted)] transition-colors hover:text-[var(--color-text)]">
          Terms of Service
        </a>
      </div>
    </footer>
  );
}

function DemoModal({ open, onClose, type, triggerToast }) {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ businessName: '', email: '', storeUrl: '', orders: '', category: '' });
  const [focused, setFocused] = useState(null);

  useEffect(() => {
    if (!open) {
      setTimeout(() => {
        setStep(1);
        setSubmitted(false);
        setForm({ businessName: '', email: '', storeUrl: '', orders: '', category: '' });
        setFocused(null);
      }, 300);
    }
  }, [open]);

  if (!open) return null;

  const handleContinue = () => {
    if (form.businessName && form.email && form.storeUrl) setStep(2);
  };
  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => {
      triggerToast('Demo request queued');
      onClose();
    }, 4000);
  };

  const inputBase = 'focus-ring w-full rounded-[18px] border bg-white py-4 pl-12 pr-4 text-base outline-none placeholder:text-[var(--color-muted)] transition-all duration-200';
  const inputIdle = 'border-[var(--color-line)]';
  const inputFocus = 'border-[var(--color-accent)] shadow-[0_0_0_3px_rgba(7,213,104,0.12)]';
  const inputError = 'border-[var(--color-alert)]';

  const btnPrimary = 'hover-lift focus-ring w-full rounded-full py-4 text-sm font-semibold bg-[var(--color-accent)] text-[#062912] shadow-[0_14px_30px_rgba(7,213,104,0.28)] transition-all duration-200 active:scale-[0.98]';
  const btnDisabled = 'w-full rounded-full py-4 text-sm font-semibold bg-[rgba(18,21,31,0.08)] text-[var(--color-muted)] cursor-not-allowed';

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-[rgba(18,21,31,0.32)] p-4 backdrop-blur-sm">
      <div className="view-panel relative w-full max-w-[440px] rounded-[28px] border border-[var(--color-line)] bg-white p-8 shadow-[0_30px_90px_rgba(18,21,31,0.18)]">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 text-[var(--color-muted)] transition-colors hover:bg-[rgba(18,21,31,0.04)] hover:text-[var(--color-text)]"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {!submitted ? (
          <>
            {/* Header */}
            <div className="mb-8">
              <div className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">Book demo</div>
              <div className="mb-4 text-xs text-[var(--color-muted)]">Step {step} of 2</div>
              {/* Progress bar */}
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[rgba(18,21,31,0.06)]">
                <div
                  className="h-full rounded-full bg-[var(--color-accent)] transition-all duration-500 ease-out"
                  style={{ width: step === 1 ? '50%' : '100%' }}
                />
              </div>
            </div>

            {/* Step 1 — Business Info */}
            {step === 1 && (
              <div className="animate-[fadeIn_300ms_ease-out]">
                <h3 className="font-display text-[1.6rem] font-[700] tracking-[-0.04em] text-[var(--color-text)]">
                  Tell us about your store
                </h3>
                <p className="mt-1 text-sm text-[var(--color-muted)]">We'll personalize your demo around your inventory.</p>

                <div className="mt-7 space-y-4">
                  {/* Business Name */}
                  <div className="relative">
                    <div
                      className={`pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-200 ${
                        focused === 'businessName' ? 'text-[var(--color-accent)]' : 'text-[var(--color-muted)]'
                      }`}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                        <polyline points="9 22 9 12 15 12 15 22" />
                      </svg>
                    </div>
                    <input
                      type="text"
                      className={`${inputBase} ${focused === 'businessName' ? inputFocus : inputIdle}`}
                      placeholder="Business name"
                      value={form.businessName}
                      onFocus={() => setFocused('businessName')}
                      onBlur={() => setFocused(null)}
                      onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                    />
                  </div>

                  {/* Email */}
                  <div className="relative">
                    <div
                      className={`pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-200 ${
                        focused === 'email' ? 'text-[var(--color-accent)]' : 'text-[var(--color-muted)]'
                      }`}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                        <polyline points="22,6 12,13 2,6" />
                      </svg>
                    </div>
                    <input
                      type="email"
                      className={`${inputBase} ${focused === 'email' ? inputFocus : inputIdle}`}
                      placeholder="Email address"
                      value={form.email}
                      onFocus={() => setFocused('email')}
                      onBlur={() => setFocused(null)}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>

                  {/* Shopify Store URL */}
                  <div className="relative">
                    <div
                      className={`pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-200 ${
                        focused === 'storeUrl' ? 'text-[var(--color-accent)]' : 'text-[var(--color-muted)]'
                      }`}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <path d="M2 12h20" />
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                      </svg>
                    </div>
                    <input
                      type="text"
                      className={`${inputBase} ${focused === 'storeUrl' ? inputFocus : inputIdle}`}
                      placeholder="yourstore.myshopify.com"
                      value={form.storeUrl}
                      onFocus={() => setFocused('storeUrl')}
                      onBlur={() => setFocused(null)}
                      onChange={(e) => setForm({ ...form, storeUrl: e.target.value })}
                    />
                  </div>
                </div>

                <button
                  onClick={handleContinue}
                  disabled={!form.businessName || !form.email || !form.storeUrl}
                  className={`mt-6 ${form.businessName && form.email && form.storeUrl ? btnPrimary : btnDisabled}`}
                >
                  Continue
                </button>
              </div>
            )}

            {/* Step 2 — Context */}
            {step === 2 && (
              <div className="animate-[fadeIn_300ms_ease-out]">
                <h3 className="font-display text-[1.6rem] font-[700] tracking-[-0.04em] text-[var(--color-text)]">
                  Help us understand your inventory
                </h3>
                <p className="mt-1 text-sm text-[var(--color-muted)]">Takes 10 seconds. No spreadsheets required.</p>

                <div className="mt-7 space-y-4">
                  {/* Monthly Orders */}
                  <div className="relative">
                    <select
                      className={`focus-ring w-full appearance-none rounded-[18px] border bg-white py-4 px-4 text-base outline-none transition-all duration-200 ${
                        focused === 'orders' ? 'border-[var(--color-accent)] shadow-[0_0_0_3px_rgba(7,213,104,0.12)]' : 'border-[var(--color-line)]'
                      } ${form.orders ? 'text-[var(--color-text)]' : 'text-[var(--color-muted)]'}`}
                      value={form.orders}
                      onFocus={() => setFocused('orders')}
                      onBlur={() => setFocused(null)}
                      onChange={(e) => setForm({ ...form, orders: e.target.value })}
                    >
                      <option value="" disabled>Monthly orders</option>
                      <option value="0-100">0 – 100</option>
                      <option value="100-500">100 – 500</option>
                      <option value="500-2000">500 – 2000</option>
                      <option value="2000+">2000+</option>
                    </select>
                    <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[var(--color-muted)]">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </div>
                  </div>

                  {/* Category */}
                  <div className="relative">
                    <select
                      className={`focus-ring w-full appearance-none rounded-[18px] border bg-white py-4 px-4 text-base outline-none transition-all duration-200 ${
                        focused === 'category' ? 'border-[var(--color-accent)] shadow-[0_0_0_3px_rgba(7,213,104,0.12)]' : 'border-[var(--color-line)]'
                      } ${form.category ? 'text-[var(--color-text)]' : 'text-[var(--color-muted)]'}`}
                      value={form.category}
                      onFocus={() => setFocused('category')}
                      onBlur={() => setFocused(null)}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                    >
                      <option value="" disabled>Category</option>
                      <option value="Fashion">Fashion</option>
                      <option value="Beauty">Beauty</option>
                      <option value="Home">Home</option>
                      <option value="Other">Other</option>
                    </select>
                    <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[var(--color-muted)]">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={!form.orders || !form.category}
                  className={`mt-6 ${form.orders && form.category ? btnPrimary : btnDisabled}`}
                >
                  Get My Demo
                </button>

                <button
                  onClick={() => setStep(1)}
                  className="mt-3 w-full text-center text-sm text-[var(--color-muted)] transition-colors hover:text-[var(--color-text)]"
                >
                  Back
                </button>
              </div>
            )}
          </>
        ) : (
          /* Success Screen */
          <div className="animate-[fadeIn_400ms_ease-out] py-4 text-center">
            {/* Pulsing check icon */}
            <div className="mb-6 flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 animate-ping rounded-full bg-[var(--color-accent)] opacity-20" />
                <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-accent-soft)]">
                  <svg className="animate-spin" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2">
                    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
                  </svg>
                </div>
              </div>
            </div>

            <h3 className="font-display text-[1.6rem] font-[700] tracking-[-0.04em] text-[var(--color-text)]">
              We're preparing your demo
            </h3>
            <p className="mt-2 text-[var(--color-muted)]">
              You'll get access shortly. We'll show exactly what to restock.
            </p>

            {/* Mock preview cards */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-[20px] border border-[rgba(229,72,77,0.16)] bg-[linear-gradient(180deg,#fff_0%,#fff7f7_100%)] p-5 text-left">
                <div className="font-display text-[2rem] font-[700] tracking-[-0.05em] text-[var(--color-alert)]">$4,320</div>
                <div className="mt-1 text-xs uppercase tracking-[0.14em] text-[var(--color-muted)]">at risk</div>
              </div>
              <div className="rounded-[20px] border border-[var(--color-line)] bg-[rgba(18,21,31,0.02)] p-5 text-left">
                <div className="font-display text-[2rem] font-[700] tracking-[-0.05em] text-[var(--color-text)]">5</div>
                <div className="mt-1 text-xs uppercase tracking-[0.14em] text-[var(--color-muted)]">products running out</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Toast({ message, show, onClose }) {
  return (
    <div className={`toast fixed bottom-5 right-5 z-[80] rounded-[24px] border border-[var(--color-line)] bg-white px-5 py-4 shadow-[0_20px_60px_rgba(18,21,31,0.12)] ${show ? 'show' : ''}`}>
      <div className="flex items-center gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--color-accent-soft)] font-bold text-[var(--color-accent)]">✓</div>
        <div>
          <div className="font-semibold text-[var(--color-text)]">{message}</div>
          <div className="text-sm text-[var(--color-muted)]">We saved your request for follow-up.</div>
        </div>
        <button onClick={onClose} className="hover-lift focus-ring rounded-full border border-[var(--color-line)] px-3 py-2 text-xs font-semibold">
          Close
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [view, setView] = useState('home');
  const [mode, setMode] = useState(TWEAK_DEFAULTS.decisionMode);
  const [openFaq, setOpenFaq] = useState(0);
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [copied, setCopied] = useState(false);

  const triggerToast = (message) => {
    setToast(message);
    setShowToast(true);
    window.setTimeout(() => setShowToast(false), 2500);
  };

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setModal(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    }, { threshold: 0.14 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [view]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [view]);

  useEffect(() => {
    const onScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
      const progressBar = document.getElementById('scrollProgress');
      const activeFlow = document.getElementById('activeFlow');
      if (progressBar) progressBar.style.transform = `scaleX(${Math.min(progress, 1)})`;
      if (activeFlow) activeFlow.style.strokeDashoffset = String(9000 - progress * 7200);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [view]);

  const onCopy = async () => {
    try {
      if (navigator.clipboard) await navigator.clipboard.writeText('REO-DEC-2841');
    } catch (e) {}
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };

  const handleCta = (type) => {
    if (type === 'demo') setModal('demo');
    else if (type === 'trial' || type === 'free' || type === 'pro') setModal('trial');
    else if (type === 'view-product') setView('product-page');
    else triggerToast('Action queued for review');
  };

  return (
    <div className="relative min-h-screen">
      <FlowLine />
      <Nav current={view} onNavigate={setView} onCta={handleCta} />
      <main>
        <div className="mx-auto max-w-[1600px]">
          {view === 'home' ? (
            <>
              <Hero onCta={handleCta} />
              <ProblemSection />
              <ShiftSection />
              <WalkthroughSection onCta={handleCta} copied={copied} onCopy={onCopy} />
              <ImpactSection />
              <TrustSection />
              <FinalCTA onCta={handleCta} />
            </>
          ) : view === 'product' ? (
            <>
              <ProductViewSection mode={mode} setMode={setMode} onCta={handleCta} />
              <FinalCTA onCta={handleCta} />
            </>
          ) : view === 'privacy' ? (
            <PrivacyPolicyPage onNavigate={setView} />
          ) : view === 'product-page' ? (
            <ProductPage onCta={handleCta} />
          ) : (
            <>
              <PricingSection openFaq={openFaq} setOpenFaq={setOpenFaq} onCta={handleCta} />
              <FinalCTA onCta={handleCta} />
            </>
          )}
        </div>
      </main>
      <Footer onNavigate={setView} />
      <DemoModal open={modal !== null} onClose={() => setModal(null)} type={modal} triggerToast={triggerToast} />
      <Toast message={toast} show={showToast} onClose={() => setShowToast(false)} />
    </div>
  );
}
