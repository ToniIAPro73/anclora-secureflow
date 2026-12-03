import { useEffect, useState, type CSSProperties, type PointerEvent } from 'react';
import type { Locale } from '../i18n';
import { copy } from '../i18n';
import { Icon } from './Icon';
import { GlassButton, GlassCard, GlassTabs, type GlassOptics } from '@/components/liquid-glass';

type PillarId = 'confidentiality' | 'integrity' | 'compliance';

const PILLAR_ICONS: Record<PillarId, 'lock' | 'shield' | 'users'> = {
  confidentiality: 'lock',
  integrity: 'shield',
  compliance: 'users',
};

const SECURITY_OPTICS: GlassOptics = {
  bendMode: 'bezel',
  bendDepth: 0.22,
  refraction: 1.45,
  dispersion: 0.45,
  zoom: 1.02,
  rimShine: 0.55,
  light: 0.85,
  rim: 1.1,
  fresnel: 1.15,
  caustic: 0.35,
  mirror: 1.15,
  cursorLight: true,
  saturation: 1.5,
  borderColor: '#ffffff',
  borderAlpha: 0.38,
  outlineColor: '#0c5c7b',
  outlineAlpha: 0.16,
  dark: {
    tintColor: '#071d32',
    tint: 0.36,
    borderColor: '#66efff',
    borderAlpha: 0.34,
    outlineColor: '#000000',
    outlineAlpha: 0.18,
  },
};

function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  const nx = (event.clientX - rect.left) / rect.width - 0.5;
  const ny = (event.clientY - rect.top) / rect.height - 0.5;
  card.style.setProperty('--rx', `${Math.min(0, -ny * 3.2).toFixed(2)}deg`);
  card.style.setProperty('--ry', `${(nx * 3.8).toFixed(2)}deg`);
  card.style.setProperty('--mx', `${((nx + 0.5) * 100).toFixed(1)}%`);
  card.style.setProperty('--my', `${((ny + 0.5) * 100).toFixed(1)}%`);
}

function handlePointerLeave(event: PointerEvent<HTMLDivElement>) {
  const card = event.currentTarget;
  card.style.setProperty('--rx', '0deg');
  card.style.setProperty('--ry', '0deg');
  card.style.setProperty('--mx', '50%');
  card.style.setProperty('--my', '16%');
}

export function SecuritySection({ locale }: { locale: Locale }) {
  const t = copy[locale].security;
  const [activeId, setActiveId] = useState<PillarId>('confidentiality');
  const [themeKey, setThemeKey] = useState(() => document.documentElement.dataset.theme ?? 'dark');

  useEffect(() => {
    const el = document.documentElement;
    const obs = new MutationObserver(() => setThemeKey(el.dataset.theme ?? 'dark'));
    obs.observe(el, { attributes: true, attributeFilter: ['data-theme'] });
    return () => obs.disconnect();
  }, []);

  const active = t.pillars.find((pillar) => pillar.id === activeId) ?? t.pillars[0];

  return (
    <section id="security" className="section security-section">
      <div className="container security-console-shell">
        <div className="section-heading security-heading">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2>{t.title}</h2>
        </div>

        <div className="security-dock-wrap">
          <GlassTabs<PillarId>
            key={`${themeKey}-${locale}`}
            aria-label={t.tabsLabel}
            size="md"
            value={activeId}
            onValueChange={setActiveId}
            className="security-dock"
            highlightClassName="bg-cyan-100/95 dark:bg-cyan-500/30 security-dock__highlight"
            options={t.pillars.map((pillar) => ({
              value: pillar.id,
              label: pillar.title,
            }))}
          />
        </div>

        <GlassCard
          role="region"
          aria-label={active.title}
          tint={0.48}
          blur={4}
          optics={SECURITY_OPTICS}
          className="security-console-card rounded-[22px]"
          style={{ '--acc': active.rgb } as CSSProperties}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          <div className="security-console-emblem" aria-hidden="true">
            <Icon name={PILLAR_ICONS[active.id]} size={34} />
          </div>
          <div className="security-console-body">
            <p className="security-console-tag">{active.tag}</p>
            <h3>{active.title}</h3>
            <p className="security-console-lead">{active.description}</p>
            <p className="security-console-detail">{active.detail}</p>
            <div className="security-console-matrix">
              {t.pillars.map((pillar) => {
                const isSelected = pillar.id === active.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    aria-pressed={isSelected}
                    className={`security-matrix-pill${isSelected ? ' is-active' : ''}`}
                    style={{ '--acc': pillar.rgb } as CSSProperties}
                    onClick={() => setActiveId(pillar.id)}
                  >
                    <span className="security-matrix-dot" aria-hidden="true" />
                    <span>{pillar.metric}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </GlassCard>

        <div className="security-cta-wrap">
          <GlassButton asChild size="lg" tint={0.55} className="sf-soft font-bold">
            <a href="#access">{t.cta}</a>
          </GlassButton>
        </div>
      </div>
    </section>
  );
}
