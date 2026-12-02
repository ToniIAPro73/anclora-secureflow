import type { Locale } from '../i18n';
import { GlassButton } from '@/components/liquid-glass';
import { Icon } from './Icon';

export function ThemeToggle({ dark, locale, onToggle }: { dark: boolean; locale: Locale; onToggle: () => void }) {
  const labels = locale === 'es' ? { dark: 'Activar modo oscuro', light: 'Activar modo claro', title: 'Cambiar tema' } : { dark: 'Enable dark mode', light: 'Enable light mode', title: 'Change theme' };
  return <GlassButton className="theme-toggle sf-soft w-11 px-0" size="md" tint={0.55} data-testid="theme-toggle-button" onClick={onToggle} aria-label={dark ? labels.light : labels.dark} aria-pressed={dark} title={labels.title}><Icon name={dark ? 'moon' : 'sun'} size={19} /></GlassButton>;
}
