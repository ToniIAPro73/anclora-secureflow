import type { PointerEvent } from 'react';
import type { Locale } from '../i18n';
import { copy } from '../i18n';
import { products } from '../data/products';
import { GlassCard, type GlassOptics } from '@/components/liquid-glass';

const PRODUCT_OPTICS: GlassOptics = {
  bendMode: 'bezel',
  bendDepth: 0.24,
  refraction: 1.55,
  dispersion: 0.52,
  zoom: 1.03,
  rimShine: 0.72,
  light: 0.9,
  rim: 1.18,
  fresnel: 1.25,
  caustic: 0.85,
  mirror: 1.2,
  cursorLight: true,
  saturation: 1.55,
  borderColor: '#ffffff',
  borderAlpha: 0.36,
  outlineColor: '#0c5c7b',
  outlineAlpha: 0.16,
  dark: {
    tintColor: '#071d32',
    tint: 0.34,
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
  const rx = Math.min(0, -ny * 4.2).toFixed(2);
  const ry = (nx * 4.8).toFixed(2);
  card.style.setProperty('--rx', `${rx}deg`);
  card.style.setProperty('--ry', `${ry}deg`);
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

export function ProductGrid({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const categories = locale === 'en' ? { Prepare: 'PREPARE', Protect: 'PROTECT', Extract: 'EXTRACT', Automate: 'AUTOMATE' } : { Prepare: 'PREPARAR', Protect: 'PROTEGER', Extract: 'EXTRAER', Automate: 'AUTOMATIZAR' };
  return (
    <section id="products" className="section section--products">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">{t.products.eyebrow}</p>
          <h2>{t.products.title}</h2>
        </div>
        <div className="solution-stage">
          <div className="solution-stage__art" aria-hidden="true" />
          <div className="product-grid">
            {products.map((product, index) => (
              <GlassCard
                key={product.id}
                role="article"
                tint={0.48}
                blur={4}
                optics={PRODUCT_OPTICS}
                className={`product-card product-card--${product.id} rounded-[18px]`}
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
              >
                <div className="product-card__top">
                  <p className="product-card__category">
                    <span className="product-card__dot" aria-hidden="true" />
                    {categories[product.category]}
                  </p>
                  <span className="product-card__index">0{index + 1}</span>
                </div>
                <h3>{product.name}</h3>
                <p className="product-card__desc">
                  {locale === 'en'
                    ? ({
                        filestudio: 'Prepare, convert and organise your files.',
                        purgedoc: 'Protect and anonymise sensitive information.',
                        tableextract: 'Extract tables and structured data from documents.',
                        cleansheet: 'Clean, transform and automate your data.',
                      }[product.id])
                    : product.description}
                </p>
                <a className="card-link" href="#access">
                  {t.products.link}
                  <span aria-hidden="true">→</span>
                </a>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
