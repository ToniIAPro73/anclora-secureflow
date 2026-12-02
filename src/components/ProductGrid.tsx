import type { Locale } from '../i18n';
import { copy } from '../i18n';
import { products } from '../data/products';
import { GlassCard } from '@/components/liquid-glass';

export function ProductGrid({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const categories = locale === 'en' ? { Prepare: 'Prepare', Protect: 'Protect', Extract: 'Extract', Automate: 'Automate' } : { Prepare: 'PREPARAR', Protect: 'PROTEGER', Extract: 'EXTRAER', Automate: 'AUTOMATIZAR' };
  return <section id="products" className="section section--products"><div className="container"><div className="section-heading"><p className="eyebrow">{t.products.eyebrow}</p><h2>{t.products.title}</h2></div><div className="solution-stage"><div className="solution-stage__art" aria-hidden="true" /><div className="product-grid">{products.map((product, index) => <GlassCard role="article" tint={0.38} className={`product-card product-card--${product.id} rounded-[18px]`} key={product.id}><span className="product-card__index">0{index + 1}</span><p className="product-card__category">{categories[product.category]}</p><h3>{product.name}</h3><p>{locale === 'en' ? ({ filestudio: 'Prepare, convert and organise your files.', purgedoc: 'Protect and anonymise sensitive information.', tableextract: 'Extract tables and structured data from documents.', cleansheet: 'Clean, transform and automate your data.' }[product.id]) : product.description}</p><a className="card-link" href="#access">{t.products.link}<span aria-hidden="true">→</span></a></GlassCard>)}</div></div></div></section>;
}
