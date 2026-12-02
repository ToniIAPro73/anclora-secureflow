import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import type { Locale } from '../i18n';
import { copy } from '../i18n';
import { plans } from '../data/plans';
import { submitAccessRequest } from '../services/accessRequestService';
import { GlassActionButton, GlassCard } from '@/components/liquid-glass';
import { GlassSelect } from '@/components/liquid-glass/glass-select';

export function AccessRequestForm({ locale }: { locale: Locale }) {
  const t = copy[locale].form;
  const planLabels = locale === 'en' ? { 'pack-2': 'Pack of two applications', 'pack-3': 'Pack of three applications' } : { 'pack-2': 'Pack de dos aplicaciones', 'pack-3': 'Pack de tres aplicaciones' };
  const ui = locale === 'es' ? { select: 'Selecciona una opción', sending: 'Preparando', done: 'Solicitud preparada', required: 'Selecciona un producto o pack.' } : { select: 'Select an option', sending: 'Preparing', done: 'Request prepared', required: 'Select a product or pack.' };
  const [message, setMessage] = useState('');
  const [product, setProduct] = useState<string | null>(null);
  const [error, setError] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  // El selector de cristal toma el color de marca solo si su disparador declara un relleno propio.
  useEffect(() => {
    const trigger = formRef.current?.querySelector<HTMLElement>('.glass-teal [data-glass-host]');
    if (!trigger) return;
    trigger.dataset.glassFill = '';
    trigger.style.backgroundColor = 'var(--soft-b)';
  }, []);
  const send = async () => {
    const form = formRef.current;
    if (!form) return;
    if (!form.reportValidity()) throw new Error('invalid');
    if (!product) { setError(ui.required); throw new Error('invalid'); }
    setError('');
    const data = new FormData(form);
    await submitAccessRequest({ name: String(data.get('name') ?? ''), email: String(data.get('email') ?? ''), company: String(data.get('company') ?? ''), product, message: String(data.get('message') ?? '') });
    setMessage(t.note);
  };
  const onKeyDown = (event: KeyboardEvent<HTMLFormElement>) => {
    if (event.key === 'Enter' && (event.target as HTMLElement).tagName === 'INPUT') { event.preventDefault(); formRef.current?.querySelector<HTMLButtonElement>('button[data-glass-host]')?.click(); }
  };
  return <section id="access" className="section access-section"><div className="container access-layout"><div className="access-copy"><p className="eyebrow">{t.eyebrow}</p><h2>{t.title}</h2><p>{t.body}</p><div className="access-rule" /></div><GlassCard tint={0.4} className="access-card rounded-[32px]"><form ref={formRef} className="access-form" noValidate={false} onSubmit={(event) => event.preventDefault()} onKeyDown={onKeyDown}><div className="form-grid"><label>{t.name}<input name="name" required autoComplete="name" /></label><label>{t.email}<input name="email" required type="email" autoComplete="email" /></label><label>{t.company}<input name="company" autoComplete="organization" /></label><GlassSelect className="w-full! glass-teal" label={t.product} name="product" placeholder={ui.select} value={product} onValueChange={(value) => { setProduct(value); setError(''); }} options={plans.map((plan) => ({ value: plan.value, label: locale === 'en' ? (planLabels[plan.value as keyof typeof planLabels] ?? plan.label) : plan.label }))} /></div>{error && <p className="form-note" role="alert">{error}</p>}<label>{t.message}<textarea name="message" rows={4} /></label><GlassActionButton material="tinted" size="lg" className="sf-btn font-bold" pendingLabel={ui.sending} successLabel={ui.done} onAction={send}>{t.submit}</GlassActionButton>{message && <p className="form-note" role="status">{message}</p>}</form></GlassCard></div></section>;
}
