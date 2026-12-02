import type { Locale } from '../i18n';
import { copy } from '../i18n';
import { BrandMark } from './BrandMark';
import { Icon } from './Icon';
import { LanguageToggle } from './LanguageToggle';
import { ThemeToggle } from './ThemeToggle';
import { GlassButton } from '@/components/liquid-glass';
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuSeparator, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu';

const goTo = (hash: string) => () => { window.location.hash = hash; };

export function Header({ locale, dark, onLocaleChange, onThemeToggle }: { locale: Locale; dark: boolean; onLocaleChange: (locale: Locale) => void; onThemeToggle: () => void }) {
  const t = copy[locale];
  const ui = locale === 'es' ? { nav: 'Navegación principal', open: 'Abrir menú', lang: 'Cambiar a inglés', light: 'Activar modo claro', dark: 'Activar modo oscuro' } : { nav: 'Main navigation', open: 'Open menu', lang: 'Switch to Spanish', light: 'Enable light mode', dark: 'Enable dark mode' };
  const cta = 'sf-btn font-bold';
  return <header className="site-header"><a className="brand-link" href="#top" aria-label="Anclora SecureFlow"><BrandMark /></a><nav className="desktop-nav" aria-label={ui.nav}><a href="#products">{t.nav.products}</a><a href="#security">{t.nav.security}</a><a href="#faq">{t.nav.faq}</a></nav><div className="header-actions"><LanguageToggle locale={locale} onChange={onLocaleChange} /><ThemeToggle locale={locale} dark={dark} onToggle={onThemeToggle} /><GlassButton asChild material="tinted" size="md" className={cta}><a href="#access">{t.nav.access}</a></GlassButton></div><div className="mobile-menu"><GlassMenu><GlassMenuTrigger className="sf-soft w-11 px-0" data-glass-fill="" style={{ backgroundColor: 'var(--soft-b)' }} aria-label={ui.open}><Icon name="menu" size={20} /></GlassMenuTrigger><GlassMenuContent side="bottom" align="end"><GlassMenuItem onSelect={goTo('#products')}>{t.nav.products}</GlassMenuItem><GlassMenuItem onSelect={goTo('#security')}>{t.nav.security}</GlassMenuItem><GlassMenuItem onSelect={goTo('#faq')}>{t.nav.faq}</GlassMenuItem><GlassMenuSeparator /><GlassMenuItem onSelect={() => onLocaleChange(locale === 'es' ? 'en' : 'es')}>{ui.lang}</GlassMenuItem><GlassMenuItem onSelect={onThemeToggle}>{dark ? ui.light : ui.dark}</GlassMenuItem><GlassMenuSeparator /><GlassMenuItem onSelect={goTo('#access')}>{t.nav.access}</GlassMenuItem></GlassMenuContent></GlassMenu></div></header>;
}
