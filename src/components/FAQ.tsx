import { useEffect, useState, type CSSProperties, type PointerEvent } from 'react';
import { GlassButton, GlassCard, type GlassOptics } from '@/components/liquid-glass';
import type { Locale } from '../i18n';
import { copy } from '../i18n';

const FAQ_SURFACE_OPTICS: GlassOptics = {
  bendMode: 'bezel',
  refraction: 0.92,
  bendDepth: 0.56,
  bendCurve: 10,
  dispersion: 0.42,
  caustic: 0.28,
  rimShine: 0.52,
  cursorLight: true,
};

function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  const nx = (event.clientX - rect.left) / rect.width - 0.5;
  const ny = (event.clientY - rect.top) / rect.height - 0.5;
  // Rotación centrada muy sutil + elevación frontal Z/scale en CSS (nunca desplazamiento hacia arriba)
  card.style.setProperty('--rx', `${(-ny * 1.8).toFixed(2)}deg`);
  card.style.setProperty('--ry', `${(nx * 2.4).toFixed(2)}deg`);
  card.style.setProperty('--mx', `${((nx + 0.5) * 100).toFixed(1)}%`);
  card.style.setProperty('--my', `${((ny + 0.5) * 100).toFixed(1)}%`);
}

function handlePointerLeave(event: PointerEvent<HTMLDivElement>) {
  const card = event.currentTarget;
  card.style.setProperty('--rx', '0deg');
  card.style.setProperty('--ry', '0deg');
  card.style.setProperty('--mx', '50%');
  card.style.setProperty('--my', '50%');
}

export function FAQ({ locale }: { locale: Locale }) {
  const t = copy[locale].faq;
  const [activeIndex, setActiveIndex] = useState(0);
  const [themeKey, setThemeKey] = useState(
    () => (typeof document !== 'undefined' ? document.documentElement.dataset.theme ?? 'dark' : 'dark'),
  );

  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setThemeKey(root.dataset.theme ?? 'dark');
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  const items = t.items;
  const active = items[activeIndex] ?? items[0];
  const spotlightStyle = { '--acc': active.rgb } as CSSProperties;

  return (
    <section id="faq" className="section faq-section">
      <div className="container faq-layout">
        <div className="faq-aside">
          <div className="section-heading faq-heading">
            <p className="eyebrow">{t.eyebrow}</p>
            <h2>{t.title}</h2>
            <p className="faq-subtitle">{t.subtitle}</p>
          </div>

          <GlassCard
            key={`spot-${themeKey}-${locale}`}
            tint={0.28}
            blur={14}
            optics={FAQ_SURFACE_OPTICS}
            className="faq-spotlight rounded-[24px]"
            style={spotlightStyle}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
          >
            <div className="faq-spot-top">
              <span className="faq-spot-kicker">{active.num} · {active.tag}</span>
              <span className="faq-spot-count">{activeIndex + 1} / {items.length}</span>
            </div>
            <h3 className="faq-spot-badge">{active.badge}</h3>
            <p className="faq-spot-note">{t.guideNote}</p>
            <div className="faq-spot-controls">
              <div className="faq-nav-btns">
                <button
                  type="button"
                  className="faq-step-btn"
                  aria-label={t.prevLabel}
                  onClick={() => setActiveIndex((prev) => (prev - 1 + items.length) % items.length)}
                >
                  ←
                </button>
                <button
                  type="button"
                  className="faq-step-btn"
                  aria-label={t.nextLabel}
                  onClick={() => setActiveIndex((prev) => (prev + 1) % items.length)}
                >
                  →
                </button>
              </div>
              <GlassButton asChild material="tinted" size="md" className="sf-btn">
                <a href="#access">{t.cta}</a>
              </GlassButton>
            </div>
          </GlassCard>
        </div>

        <div className="faq-tiles">
          {items.map((item, idx) => {
            const isOpen = idx === activeIndex;
            const isBefore = idx === activeIndex - 1;
            const isAfter = idx === activeIndex + 1;
            const answerId = `faq-answer-${idx}`;
            const radiusClass = isOpen || (idx === 0 && idx === items.length - 1)
              ? 'rounded-[22px]'
              : idx === 0
                ? 'rounded-t-[22px] rounded-b-[8px]'
                : idx === items.length - 1
                  ? 'rounded-t-[8px] rounded-b-[22px]'
                  : 'rounded-[8px]';
            const cls = [
              'faq-tile',
              isOpen ? 'is-open' : '',
              isBefore ? 'is-before-open' : '',
              isAfter ? 'is-after-open' : '',
              radiusClass,
            ].filter(Boolean).join(' ');

            return (
              <GlassCard
                key={`${item.id}-${themeKey}-${locale}`}
                tint={isOpen ? 0.34 : 0.24}
                blur={14}
                optics={FAQ_SURFACE_OPTICS}
                className={cls}
                style={{ '--acc': item.rgb } as CSSProperties}
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
              >
                <button
                  className="faq-question"
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => setActiveIndex(idx)}
                >
                  <span className="faq-q-wrap">
                    <i className="faq-dot" aria-hidden="true" />
                    <span className="faq-q-text">{item.question}</span>
                  </span>
                  <span className="faq-chevron" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </span>
                </button>
                <div id={answerId} className="faq-answer-panel" hidden={!isOpen}>
                  <div className="faq-answer-inner">
                    <div className="faq-drawer">
                      <p>{item.answer}</p>
                      <span className="faq-meta">{item.num} · {item.badge}</span>
                    </div>
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
