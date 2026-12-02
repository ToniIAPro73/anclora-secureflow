import type { Locale } from '../i18n';

const options: { value: Locale; label: string }[] = [{ value: 'es', label: 'ES' }, { value: 'en', label: 'EN' }];

export function LanguageToggle({ locale, onChange }: { locale: Locale; onChange: (locale: Locale) => void }) {
  const aria = locale === 'es' ? 'Idioma' : 'Language';
  return <div className="lang-switch" role="group" aria-label={aria} data-testid="language-toggle-button">{options.map((option) => <button key={option.value} type="button" className={locale === option.value ? 'is-active' : ''} aria-pressed={locale === option.value} onClick={() => onChange(option.value)}>{option.label}</button>)}</div>;
}
