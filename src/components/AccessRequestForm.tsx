import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { GlassActionButton, GlassCard, type GlassOptics } from '@/components/liquid-glass';
import { plans, type PlanValue } from '../data/plans';
import { products, type ProductId } from '../data/products';
import type { Locale } from '../i18n';
import { copy } from '../i18n';
import { submitAccessRequest } from '../services/accessRequestService';

type AccessScope = 'single' | 'pack' | 'complete';

const ACCESS_OPTICS: GlassOptics = {
  bendMode: 'bezel',
  refraction: 0.9,
  bendDepth: 0.54,
  bendCurve: 10,
  dispersion: 0.42,
  caustic: 0.25,
  rimShine: 0.56,
  cursorLight: true,
};

function scopeOfPlan(value: PlanValue): AccessScope {
  if (value === 'complete') return 'complete';
  if (value.startsWith('pack-')) return 'pack';
  return 'single';
}

function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
  const el = event.currentTarget;
  const r = el.getBoundingClientRect();
  const x = ((event.clientX - r.left) / r.width) * 100;
  const y = ((event.clientY - r.top) / r.height) * 100;
  el.style.setProperty('--mx', `${x.toFixed(1)}%`);
  el.style.setProperty('--my', `${y.toFixed(1)}%`);
}

export function AccessRequestForm({ locale }: { locale: Locale }) {
  const t = copy[locale].form;
  const planLabelsEn: Partial<Record<PlanValue, string>> = {
    'pack-2': 'Pack of two applications',
    'pack-3': 'Pack of three applications',
    complete: 'Full suite (4 apps)',
  };

  const [scope, setScope] = useState<AccessScope>('single');
  const [product, setProduct] = useState<PlanValue>('filestudio');
  const [packApps, setPackApps] = useState<ProductId[]>(['purgedoc', 'cleansheet']);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [messageText, setMessageText] = useState('');
  const [requestSent, setRequestSent] = useState(false);
  const [error, setError] = useState('');
  const [themeKey, setThemeKey] = useState(
    () => (typeof document !== 'undefined' ? document.documentElement.dataset.theme ?? 'dark' : 'dark'),
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setThemeKey(root.dataset.theme ?? 'dark');
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  const scopedPlans = plans.filter((p) => scopeOfPlan(p.value) === scope);

  const requiredPackCount = product === 'pack-2' ? 2 : product === 'pack-3' ? 3 : 0;

  const togglePackApp = (id: ProductId) => {
    setError('');
    setPackApps((current) => {
      if (current.includes(id)) return current.filter((item) => item !== id);
      if (requiredPackCount > 0 && current.length >= requiredPackCount) {
        return [...current.slice(1), id];
      }
      return [...current, id];
    });
  };

  const onScopeChange = (nextScope: AccessScope) => {
    setScope(nextScope);
    const matching = plans.filter((p) => scopeOfPlan(p.value) === nextScope);
    if (!matching.some((p) => p.value === product) && matching[0]) {
      setProduct(matching[0].value);
      if (matching[0].value === 'pack-2') setPackApps(['purgedoc', 'cleansheet']);
      if (matching[0].value === 'pack-3') setPackApps(['filestudio', 'purgedoc', 'cleansheet']);
    }
    setError('');
  };

  const send = async () => {
    const form = formRef.current;
    if (!form) return;
    if (!form.reportValidity()) throw new Error('invalid');
    if (!product) {
      setError(t.required);
      throw new Error('invalid');
    }
    if (requiredPackCount > 0 && packApps.length !== requiredPackCount) {
      setError(t.packAppsRequired(requiredPackCount));
      throw new Error('invalid');
    }
    setError('');
    const data = new FormData(form);
    try {
      await submitAccessRequest({
        name: String(data.get('name') ?? ''),
        email: String(data.get('email') ?? ''),
        company: String(data.get('company') ?? ''),
        product,
        selectedApps: requiredPackCount > 0 ? packApps : undefined,
        message: String(data.get('message') ?? ''),
        locale,
      });
      setRequestSent(true);
    } catch {
      setError(t.submitError);
      throw new Error('submit_failed');
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLFormElement>) => {
    if (event.key === 'Enter' && (event.target as HTMLElement).tagName === 'INPUT') {
      event.preventDefault();
      formRef.current?.querySelector<HTMLButtonElement>('button[data-glass-host]')?.click();
    }
  };

  return (
    <section id="access" className="section access-section">
      <div className="container access-layout">
        <div className="access-copy">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2>{t.title}</h2>
          <p>{t.body}</p>
          <div className="access-rule" />
          <ol className="access-steps">
            {t.steps.map((step, idx) => (
              <li key={step}>
                <strong>0{idx + 1}</strong>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <GlassCard
          key={`access-${themeKey}-${locale}`}
          tint={0.34}
          blur={16}
          optics={ACCESS_OPTICS}
          className="access-shell rounded-[32px]"
          onPointerMove={handlePointerMove}
        >
          <form
            ref={formRef}
            className="access-chamber"
            noValidate={false}
            onSubmit={(event) => event.preventDefault()}
            onKeyDown={onKeyDown}
          >
            <div className="access-scope-row">
              <span className="access-scope-title">{t.product}</span>
              <div className="access-scope-dock" role="group" aria-label={t.scopesLabel}>
                {t.scopes.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={scope === s.id}
                    className={`access-scope-btn${scope === s.id ? ' is-active' : ''}`}
                    onClick={() => onScopeChange(s.id)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="access-chips" role="radiogroup" aria-label={t.product}>
              {scopedPlans.map((plan) => {
                const label = locale === 'en' ? (planLabelsEn[plan.value] ?? plan.label) : plan.label;
                const isSelected = product === plan.value;
                return (
                  <button
                    key={plan.value}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    className={`access-chip${isSelected ? ' is-selected' : ''}`}
                    onClick={() => {
                      setProduct(plan.value);
                      if (plan.value === 'pack-2') setPackApps((prev) => (prev.length === 2 ? prev : ['purgedoc', 'cleansheet']));
                      if (plan.value === 'pack-3') setPackApps((prev) => (prev.length === 3 ? prev : ['filestudio', 'purgedoc', 'cleansheet']));
                      setError('');
                    }}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {requiredPackCount > 0 && (
              <div className="access-scope-row" style={{ marginTop: '0.75rem' }}>
                <span className="access-scope-title">{t.packAppsLabel(requiredPackCount)}</span>
                <div className="access-chips" role="group" aria-label={t.packAppsLabel(requiredPackCount)}>
                  {products.map((app) => {
                    const selected = packApps.includes(app.id);
                    return (
                      <button
                        key={app.id}
                        type="button"
                        aria-pressed={selected}
                        className={`access-chip${selected ? ' is-selected' : ''}`}
                        onClick={() => togglePackApp(app.id)}
                      >
                        {app.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {product === 'filestudio' && (
              <p className="access-note" style={{ marginTop: '0.5rem' }}>{t.filestudioCoreNote}</p>
            )}

            <div className="form-grid access-form-grid">
              <label className="access-field">
                <span>{t.name}</span>
                <input name="name" required autoComplete="name" placeholder={t.namePh} value={name} onChange={(event) => setName(event.target.value)} />
              </label>
              <label className="access-field">
                <span>{t.email}</span>
                <input name="email" required type="email" autoComplete="email" placeholder={t.emailPh} value={email} onChange={(event) => setEmail(event.target.value)} />
              </label>
            </div>

            <label className="access-field access-field--full">
              <span>{t.company}</span>
              <input name="company" autoComplete="organization" placeholder={t.companyPh} value={company} onChange={(event) => setCompany(event.target.value)} />
            </label>

            <label className="access-field access-field--full">
              <span>{t.message}</span>
              <textarea name="message" rows={3} placeholder={t.messagePh} value={messageText} onChange={(event) => setMessageText(event.target.value)} />
            </label>

            {error && <p className="form-note access-error" role="alert">{error}</p>}

            <div className="access-submit-row">
              <p className="access-note" role={requestSent ? 'status' : undefined}>
                {t.note}
              </p>
              <GlassActionButton
                material="tinted"
                size="lg"
                className="sf-btn font-bold shrink-0"
                pendingLabel={t.sending}
                successLabel={t.done}
                onAction={send}
              >
                {t.submit}
              </GlassActionButton>
            </div>
          </form>
        </GlassCard>
      </div>
    </section>
  );
}
