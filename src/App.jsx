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
        <button onClick={() => onNavigate('home')} className="hover-lift focus-ring rounded-2xl text-left">
          <LogoMark />
        </button>
        <nav className="hidden items-center gap-2 md:flex">
          {[
            { key: 'home', label: 'Product' },
            { key: 'pricing', label: 'Pricing' },
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => onNavigate(item.key)}
              className={`nav-link hover-lift focus-ring rounded-full px-4 py-2 text-sm text-[var(--color-muted)] ${current === item.key ? 'active' : ''}`}
            >
              {item.label}
            </button>
          ))}
          <button onClick={() => onCta('demo')} className="hover-lift focus-ring ml-2 rounded-full border border-[var(--color-line)] px-5 py-3 text-sm font-semibold text-[var(--color-text)]">
            Free Demo
          </button>
          <button onClick={() => onCta('trial')} className="hover-lift focus-ring rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-[#062912] shadow-[0_14px_30px_rgba(7,213,104,0.28)]">
            Start Free Trial
          </button>
        </nav>
        <div className="flex items-center gap-2 md:hidden">
          <button onClick={() => onNavigate(current === 'home' ? 'pricing' : 'home')} className="hover-lift focus-ring rounded-full border border-[var(--color-line)] px-4 py-2 text-sm font-semibold">
            {current === 'home' ? 'Pricing' : 'Product'}
          </button>
          <button onClick={() => onCta('trial')} className="hover-lift focus-ring rounded-full bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-[#062912]">
            Trial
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
          Know What to Restock Before You Lose Sales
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
      <div className="max-w-3xl">
        <div className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">The problem</div>
        <h2 className="mt-4 font-display text-[2.4rem] font-[800] leading-tight tracking-[-0.05em] sm:text-[3.4rem]">
          Every wrong inventory decision costs you money
        </h2>
      </div>
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <article className="hover-lift rounded-[32px] border border-[rgba(229,72,77,0.14)] bg-[linear-gradient(180deg,#fff_0%,#fff7f7_100%)] p-8 shadow-sm">
          <div className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-alert)]">Lost sales</div>
          <div className="mt-4 font-display text-[4rem] font-[800] leading-none tracking-[-0.06em] text-[var(--color-text)]">$86k</div>
          <p className="mt-3 max-w-md text-lg leading-8 text-[var(--color-muted)]">
            When bestsellers run dry, high-intent demand disappears before your team can react.
          </p>
          <div className="mt-8 rounded-[24px] border border-[rgba(229,72,77,0.10)] bg-white p-5">
            <div className="text-sm font-medium text-[var(--color-text)]">2 flagship SKUs projected to stock out this week</div>
            <div className="mt-2 text-sm text-[var(--color-muted)]">
              Without action, paid traffic keeps sending buyers into unavailable inventory.
            </div>
          </div>
        </article>
        <article className="hover-lift rounded-[32px] border border-[var(--color-line)] bg-[linear-gradient(180deg,#fff_0%,#f8fff9_100%)] p-8 shadow-sm">
          <div className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">Dead stock</div>
          <div className="mt-4 font-display text-[4rem] font-[800] leading-none tracking-[-0.06em] text-[var(--color-text)]">$1.9L</div>
          <p className="mt-3 max-w-md text-lg leading-8 text-[var(--color-muted)]">
            Buying the wrong volume ties up cash, storage, and attention in inventory that sits too long.
          </p>
          <div className="mt-8 rounded-[24px] border border-[var(--color-line)] bg-white p-5">
            <div className="text-sm font-medium text-[var(--color-text)]">14 slow-moving variants holding 39 days of excess stock</div>
            <div className="mt-2 text-sm text-[var(--color-muted)]">
              Reordify flags what not to reorder, not just what to panic about.
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

function ShiftSection() {
  return (
    <section className="reveal mx-auto max-w-7xl px-6 py-28 lg:px-10">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <div className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">The shift</div>
          <h2 className="mt-4 font-display text-[2.4rem] font-[800] leading-tight tracking-[-0.05em] sm:text-[3.2rem]">
            Stop guessing. Start deciding.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-[var(--color-muted)]">
            Replace noisy spreadsheets and weekly guesswork with one clear recommendation at the moment it matters.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <article className="relative z-10 rounded-[30px] border border-[var(--color-line)] bg-white p-7 shadow-sm">
            <div className="text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">Before</div>
            <h3 className="mt-3 font-display text-3xl font-[700] tracking-[-0.05em]">Spreadsheets + confusion</h3>
            <ul className="mt-6 space-y-4 text-[1rem] leading-7 text-[var(--color-muted)]">
              {['Lead times checked too late', 'Revenue risk hidden across tabs', 'Teams debate instead of act'].map((text) => (
                <li key={text} className="flex gap-3">
                  <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[rgba(18,21,31,0.24)]" />
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </article>
          <article className="rounded-[30px] border border-[rgba(7,213,104,0.16)] bg-[linear-gradient(180deg,rgba(7,213,104,0.07)_0%,#fff_100%)] p-7 shadow-sm">
            <div className="text-xs uppercase tracking-[0.18em] text-[var(--color-accent)]">After</div>
            <h3 className="mt-3 font-display text-3xl font-[700] tracking-[-0.05em]">Clear actions + decisions</h3>
            <ul className="mt-6 space-y-4 text-[1rem] leading-7 text-[var(--color-muted)]">
              {['See which SKU needs attention first', 'Know the money at risk instantly', 'Take the recommended reorder action today'].map((text) => (
                <li key={text} className="flex gap-3">
                  <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[var(--color-accent)]" />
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
            A product view built around the next decision
          </h2>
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
        <article className="hover-lift rounded-[32px] border border-[var(--color-line)] bg-white p-6 shadow-[0_24px_70px_rgba(23,28,45,0.08)]">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">Urgent recommendation</div>
              <h3 className="mt-2 font-display text-[2rem] font-[700] tracking-[-0.05em]">Stockout alert</h3>
            </div>
            <div className="rounded-full bg-[var(--color-alert-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-alert)]">5 days left</div>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              ['Risk', '$1,240', 'Revenue exposed'],
              ['Revenue', '$8,920', '7-day run rate'],
              ['Action', '120 units', 'Order today'],
            ].map((item) => (
              <div key={item[0]} className="rounded-[24px] border border-[var(--color-line)] p-4">
                <div className="text-xs uppercase tracking-[0.14em] text-[var(--color-muted)]">{item[0]}</div>
                <div className="mt-3 font-display text-[2.4rem] font-[700] tracking-[-0.05em]">{item[1]}</div>
                <div className="mt-2 text-sm text-[var(--color-muted)]">{item[2]}</div>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-[24px] border border-[rgba(7,213,104,0.16)] bg-[var(--color-accent-soft)] p-5">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <div className="text-xs uppercase tracking-[0.14em] text-[var(--color-muted)]">Recommended next move</div>
                <div className="mt-2 text-lg font-semibold text-[var(--color-text)]">
                  Place PO-2841 before 4:00 PM to avoid a weekend stockout
                </div>
              </div>
              <button onClick={() => onCta('purchase')} className="hover-lift focus-ring rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-[#062912]">
                Approve action
              </button>
            </div>
          </div>
        </article>
        <div className="grid gap-6">
          <article className="rounded-[30px] border border-[var(--color-line)] bg-[rgba(18,21,31,0.02)] p-6">
            <div className="text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">No extra reading</div>
            <p className="mt-3 text-lg leading-8 text-[var(--color-text)]">
              Reordify surfaces the SKU, the urgency, the money at risk, and the action — all in one frame.
            </p>
          </article>
          <article className="rounded-[30px] border border-[var(--color-line)] bg-white p-6 shadow-sm">
            <div className="text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">Empty state</div>
            <div className="mt-5 flex items-center gap-4 rounded-[24px] border border-dashed border-[var(--color-line)] bg-[rgba(18,21,31,0.02)] p-5">
              <svg width="46" height="46" viewBox="0 0 46 46" fill="none" aria-hidden="true">
                <rect x="7" y="10" width="32" height="24" rx="12" fill="rgba(7,213,104,0.10)" />
                <path d="M15 23L21 28L31 17" stroke="var(--color-accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div>
                <div className="font-semibold text-[var(--color-text)]">No urgent decisions right now</div>
                <div className="mt-1 text-sm leading-6 text-[var(--color-muted)]">
                  All tracked SKUs are within healthy reorder windows. Check slower movers next.
                </div>
                <button onClick={() => onCta('review-slow')} className="hover-lift focus-ring mt-3 rounded-full border border-[var(--color-line)] px-4 py-2 text-sm font-semibold">
                  Review slower SKUs
                </button>
              </div>
            </div>
          </article>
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
          <div className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">Product page</div>
          <h2 className="mt-4 font-display text-[2.4rem] font-[800] leading-tight tracking-[-0.05em] sm:text-[3.2rem]">
            Understand the product visually, not verbally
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
              <div className="text-xs uppercase tracking-[0.16em] text-[var(--color-muted)]">Reordify workspace</div>
              <div className="mt-1 text-base font-semibold text-[var(--color-text)]">Purchase recommendations</div>
            </div>
            <div className="rounded-full bg-[var(--color-accent-soft)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
              Connected to Shopify
            </div>
          </div>
          {mode === 'risk' && (
            <div className="view-panel mt-6 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-[28px] border border-[rgba(229,72,77,0.14)] bg-[linear-gradient(180deg,#fff_0%,#fff7f7_100%)] p-6">
                <div className="text-xs uppercase tracking-[0.16em] text-[var(--color-alert)]">Risk view</div>
                <div className="mt-4 font-display text-[3.8rem] font-[800] leading-none tracking-[-0.06em]">$1,240</div>
                <div className="mt-2 text-base font-semibold text-[var(--color-text)]">Revenue at risk in 5 days</div>
                <div className="mt-6 rounded-[22px] border border-[rgba(229,72,77,0.10)] bg-white p-4 text-sm leading-7 text-[var(--color-muted)]">
                  Hydration Pack will cross the minimum safe buffer before your next inbound shipment.
                </div>
              </div>
              <div className="rounded-[28px] border border-[var(--color-line)] bg-[rgba(18,21,31,0.02)] p-6">
                <div className="text-xs uppercase tracking-[0.16em] text-[var(--color-muted)]">Supporting signals</div>
                <div className="mt-4 space-y-4">
                  {['Lead time: 9 days', 'Avg. daily sales: 24 units', 'Current stock: 132 units'].map((t) => (
                    <div key={t} className="rounded-[18px] bg-white px-4 py-3 text-sm font-medium text-[var(--color-text)]">{t}</div>
                  ))}
                </div>
              </div>
            </div>
          )}
          {mode === 'revenue' && (
            <div className="view-panel mt-6 grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
              <div className="rounded-[28px] border border-[var(--color-line)] bg-[linear-gradient(180deg,rgba(7,213,104,0.09),#fff)] p-6">
                <div className="text-xs uppercase tracking-[0.16em] text-[var(--color-accent)]">Revenue view</div>
                <div className="mt-4 font-display text-[3.8rem] font-[800] leading-none tracking-[-0.06em]">$8,920</div>
                <div className="mt-2 text-base font-semibold text-[var(--color-text)]">7-day run rate protected</div>
                <div className="mt-6 text-sm leading-7 text-[var(--color-muted)]">
                  The reorder keeps your highest-converting SKU available through the strongest conversion window this week.
                </div>
              </div>
              <div className="rounded-[28px] border border-[var(--color-line)] bg-white p-6">
                <div className="space-y-4">
                  {[['Today', '$1,180'], ['Tomorrow', '$1,260'], ['3 days', '$1,410'], ['7 days', '$8,920']].map((row) => (
                    <div key={row[0]} className="flex items-center justify-between rounded-[18px] bg-[rgba(18,21,31,0.03)] px-4 py-3">
                      <span className="text-sm text-[var(--color-muted)]">{row[0]}</span>
                      <span className="font-semibold text-[var(--color-text)]">{row[1]}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          {mode === 'action' && (
            <div className="view-panel mt-6 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="rounded-[28px] border border-[rgba(7,213,104,0.16)] bg-[var(--color-accent-soft)] p-6">
                <div className="text-xs uppercase tracking-[0.16em] text-[var(--color-accent)]">Action view</div>
                <div className="mt-4 font-display text-[3.5rem] font-[800] leading-none tracking-[-0.06em]">Order 120</div>
                <div className="mt-2 text-base font-semibold text-[var(--color-text)]">Units today before 4:00 PM</div>
                <button onClick={() => onCta('approve')} className="hover-lift focus-ring mt-6 rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-[#062912]">
                  Approve reorder
                </button>
              </div>
              <div className="rounded-[28px] border border-[var(--color-line)] bg-white p-6">
                <div className="space-y-4">
                  {[['Supplier', 'BluePeak Fulfillment'], ['PO value', '$42,600'], ['Expected arrival', 'Next Tuesday'], ['Decision confidence', 'High']].map((row) => (
                    <div key={row[0]} className="flex items-center justify-between rounded-[18px] border border-[var(--color-line)] px-4 py-3">
                      <span className="text-sm text-[var(--color-muted)]">{row[0]}</span>
                      <span className="font-semibold text-[var(--color-text)]">{row[1]}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </article>
        <article className="rounded-[34px] border border-[var(--color-line)] bg-[rgba(18,21,31,0.02)] p-5 shadow-sm">
          <div className="text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">Mobile preview</div>
          <div className="mx-auto mt-5 max-w-[290px] rounded-[38px] border-[10px] border-[var(--color-text)] bg-white p-3 shadow-[0_24px_60px_rgba(18,21,31,0.12)]">
            <div className="mx-auto mb-4 h-1.5 w-20 rounded-full bg-[rgba(18,21,31,0.16)]" />
            <div className="rounded-[28px] bg-[linear-gradient(180deg,rgba(140,102,255,0.08),rgba(7,213,104,0.10),#fff)] p-4">
              <div className="text-xs uppercase tracking-[0.16em] text-[var(--color-muted)]">Today's call</div>
              <div className="mt-2 font-display text-[1.8rem] font-[700] tracking-[-0.05em]">Order 120</div>
              <div className="mt-2 text-sm leading-6 text-[var(--color-muted)]">Hydration Pack will stock out in 5 days.</div>
              <button onClick={() => onCta('mobile-approve')} className="hover-lift focus-ring mt-4 w-full rounded-full bg-[var(--color-accent)] px-4 py-3 text-sm font-semibold text-[#062912]">
                Approve now
              </button>
            </div>
            <div className="mt-4 rounded-[24px] border border-[var(--color-line)] p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-[var(--color-muted)]">Revenue protected</span>
                <span className="font-semibold text-[var(--color-text)]">$8,920</span>
              </div>
              <div className="mt-3 h-2 rounded-full bg-[rgba(18,21,31,0.06)]">
                <div className="h-full w-[72%] rounded-full bg-[var(--color-accent)]" />
              </div>
            </div>
          </div>
        </article>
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

function Footer() {
  return (
    <footer className="mx-auto flex max-w-7xl flex-col gap-3 px-6 pb-10 pt-4 text-sm text-[var(--color-muted)] lg:flex-row lg:items-center lg:justify-between lg:px-10">
      <div>Reordify — inventory decisions for Shopify / D2C brands</div>
      <div>Built to tell teams what to do next</div>
    </footer>
  );
}

function DemoModal({ open, onClose, type, triggerToast }) {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ businessName: '', email: '', orders: '', category: '' });
  const [focused, setFocused] = useState(null);

  useEffect(() => {
    if (!open) {
      setTimeout(() => {
        setStep(1);
        setSubmitted(false);
        setForm({ businessName: '', email: '', orders: '', category: '' });
        setFocused(null);
      }, 300);
    }
  }, [open]);

  if (!open) return null;

  const handleContinue = () => {
    if (form.businessName && form.email) setStep(2);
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
                </div>

                <button
                  onClick={handleContinue}
                  disabled={!form.businessName || !form.email}
                  className={`mt-6 ${form.businessName && form.email ? btnPrimary : btnDisabled}`}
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
          ) : (
            <>
              <ProductViewSection mode={mode} setMode={setMode} onCta={handleCta} />
              <PricingSection openFaq={openFaq} setOpenFaq={setOpenFaq} onCta={handleCta} />
              <FinalCTA onCta={handleCta} />
            </>
          )}
        </div>
      </main>
      <Footer />
      <DemoModal open={modal !== null} onClose={() => setModal(null)} type={modal} triggerToast={triggerToast} />
      <Toast message={toast} show={showToast} onClose={() => setShowToast(false)} />
    </div>
  );
}
