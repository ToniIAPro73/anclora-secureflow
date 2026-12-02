import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { Select, SelectContent, SelectItem, SelectLabel, SelectList, SelectTrigger, SelectValue } from '@ui-sdk/react/select';
import type { Locale } from '../i18n';
import { copy } from '../i18n';
import { plans } from '../data/plans';
import { submitAccessRequest } from '../services/accessRequestService';
import { GlassActionButton, GlassCard, GlassPopupAnchor, GlassPopupSurface, useGlassPopup } from '@/components/liquid-glass';

type DropdownPlacement = {
  side: 'top' | 'bottom';
  maxHeight: number;
};

const DESIRED_LIST_HEIGHT = 250; // 7 items * 34px + 12px list padding
const SIDE_OFFSET = 8;
const EDGE_MARGIN = 12;

export function AccessRequestForm({ locale }: { locale: Locale }) {
  const t = copy[locale].form;
  const planLabels = locale === 'en' ? { 'pack-2': 'Pack of two applications', 'pack-3': 'Pack of three applications' } : { 'pack-2': 'Pack de dos aplicaciones', 'pack-3': 'Pack de tres aplicaciones' };
  const ui = locale === 'es' ? { select: 'Selecciona una opción', sending: 'Preparando', done: 'Solicitud preparada', required: 'Selecciona un producto o pack.' } : { select: 'Select an option', sending: 'Preparing', done: 'Request prepared', required: 'Select a product or pack.' };
  const [message, setMessage] = useState('');
  const [product, setProduct] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [selectOpen, setSelectOpen] = useState(false);
  const [placement, setPlacement] = useState<DropdownPlacement>({ side: 'bottom', maxHeight: DESIRED_LIST_HEIGHT });
  const formRef = useRef<HTMLFormElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popup = useGlassPopup({ matchWidth: true });

  const computePlacement = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    const header = document.querySelector<HTMLElement>('.site-header');
    const headerBottom = header ? Math.max(0, header.getBoundingClientRect().bottom) : 0;
    const viewport = window.visualViewport;
    const viewportHeight = viewport ? viewport.height : window.innerHeight;
    const viewportTop = viewport ? viewport.offsetTop : 0;

    const spaceBelow = Math.max(0, viewportTop + viewportHeight - rect.bottom - SIDE_OFFSET - EDGE_MARGIN);
    const spaceAbove = Math.max(0, rect.top - Math.max(viewportTop, headerBottom) - SIDE_OFFSET - EDGE_MARGIN);

    const side: 'top' | 'bottom' = spaceBelow >= DESIRED_LIST_HEIGHT || spaceBelow >= spaceAbove ? 'bottom' : 'top';
    const available = side === 'bottom' ? spaceBelow : spaceAbove;
    const maxHeight = Math.max(120, Math.min(288, Math.floor(available - 12)));

    setPlacement((prev) => (prev.side === side && prev.maxHeight === maxHeight ? prev : { side, maxHeight }));
  }, []);

  useEffect(() => {
    if (!selectOpen) return;
    computePlacement();
    const onViewportChange = () => computePlacement();
    window.addEventListener('resize', onViewportChange);
    window.addEventListener('scroll', onViewportChange, true);
    window.visualViewport?.addEventListener('resize', onViewportChange);
    return () => {
      window.removeEventListener('resize', onViewportChange);
      window.removeEventListener('scroll', onViewportChange, true);
      window.visualViewport?.removeEventListener('resize', onViewportChange);
    };
  }, [selectOpen, computePlacement]);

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

  return (
    <section id="access" className="section access-section">
      <div className="container access-layout">
        <div className="access-copy">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2>{t.title}</h2>
          <p>{t.body}</p>
          <div className="access-rule" />
        </div>
        <GlassCard tint={0.4} className="access-card rounded-[32px]">
          <form ref={formRef} className="access-form" noValidate={false} onSubmit={(event) => event.preventDefault()} onKeyDown={onKeyDown}>
            <div className="form-grid">
              <label>{t.name}<input name="name" required autoComplete="name" /></label>
              <label>{t.email}<input name="email" required type="email" autoComplete="email" /></label>
              <label>{t.company}<input name="company" autoComplete="organization" /></label>
              <Select
                name="product"
                placeholder={ui.select}
                value={product}
                onOpenChange={(open) => {
                  if (open) computePlacement();
                  setSelectOpen(open);
                }}
                onValueChange={(next: unknown) => {
                  setProduct((next as string | null) ?? null);
                  setError('');
                }}
              >
                <div className="flex w-full flex-col gap-2 glass-teal">
                  <SelectLabel className="text-sm font-medium text-neutral-900 dark:text-white">{t.product}</SelectLabel>
                  <SelectTrigger
                    ref={triggerRef}
                    data-glass-host=""
                    data-glass-fill=""
                    style={{ backgroundColor: 'var(--soft-b)' }}
                    className="flex h-12 w-full cursor-pointer items-center justify-between gap-2 rounded-full border border-black/10 bg-white/60 pr-4 pl-5 text-[15px] font-medium text-neutral-900 outline-none select-none focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900"
                  >
                    <GlassPopupAnchor popup={popup} />
                    <SelectValue className="truncate" />
                    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4 shrink-0 opacity-60">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </SelectTrigger>
                </div>
                <SelectContent
                  data-glass-popup=""
                  data-glass-skip=""
                  side={placement.side}
                  sideOffset={SIDE_OFFSET}
                  collisionPadding={EDGE_MARGIN}
                  className="z-50 border-0 rounded-3xl p-1.5 text-[14px] text-neutral-900 outline-none dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900"
                >
                  <GlassPopupSurface popup={popup} />
                  <SelectList
                    style={{ maxHeight: `${placement.maxHeight}px` }}
                    className="overflow-y-auto rounded-[18px] outline-none"
                  >
                    {plans.map((plan, index) => (
                      <SelectItem
                        key={plan.value}
                        value={plan.value}
                        style={{ '--glass-i': index } as CSSProperties}
                        className="relative flex min-h-[34px] cursor-pointer items-center rounded-2xl px-3.5 py-1.5 font-medium outline-none select-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40 data-[highlighted]:bg-black/8 data-[selected]:font-semibold dark:data-[highlighted]:bg-white/12"
                      >
                        {locale === 'en' ? (planLabels[plan.value as keyof typeof planLabels] ?? plan.label) : plan.label}
                      </SelectItem>
                    ))}
                  </SelectList>
                </SelectContent>
              </Select>
            </div>
            {error && <p className="form-note" role="alert">{error}</p>}
            <label>{t.message}<textarea name="message" rows={4} /></label>
            <GlassActionButton material="tinted" size="lg" className="sf-btn font-bold" pendingLabel={ui.sending} successLabel={ui.done} onAction={send}>{t.submit}</GlassActionButton>
            {message && <p className="form-note" role="status">{message}</p>}
          </form>
        </GlassCard>
      </div>
    </section>
  );
}
