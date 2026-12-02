import type { Locale } from '../i18n';
import { copy } from '../i18n';
import { GlassButton } from '@/components/liquid-glass';
import { Icon } from './Icon';

export function Hero({ locale }: { locale: Locale }) {
  const t = copy[locale].hero;
  return <section id="top" className="hero"><div className="hero__background" aria-hidden="true" /><div className="container hero__content"><p className="eyebrow">{t.eyebrow}</p><h1>{t.title}</h1><p className="hero__lead">{t.body}</p><div className="hero__actions"><GlassButton asChild material="tinted" size="xl" className="sf-btn hero-cta font-bold"><a href="#access">{t.primary}</a></GlassButton><GlassButton asChild size="xl" tint={0.55} className="sf-ghost sf-soft hero-cta font-bold"><a href="#products">{t.secondary}<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6" /></svg></a></GlassButton></div></div><div className="hero__signal" aria-hidden="true"><span className="signal-chip"><span className="signal-icon"><Icon name="pulse" size={18} /></span>{t.signals[0]}</span><i /><span className="signal-chip"><span className="signal-icon"><Icon name="shield" size={18} /></span>{t.signals[1]}</span><i /><span className="signal-chip"><span className="signal-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg></span>{t.signals[2]}</span></div></section>;
}
