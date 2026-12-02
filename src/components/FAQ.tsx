import { useState } from 'react';
import type { Locale } from '../i18n';
import { copy } from '../i18n';
import { GlassCard } from '@/components/liquid-glass';
import { Icon } from './Icon';

export function FAQ({ locale }: { locale: Locale }) {
  const t = copy[locale].faq;
  const [open, setOpen] = useState<number | null>(null);
  return <section id="faq" className="section faq-section"><div className="container faq-layout"><div className="section-heading"><p className="eyebrow">{t.eyebrow}</p><h2>{t.title}</h2></div><div className="faq-rows">{t.questions.map(([question, answer], index) => { const isOpen = open === index; const answerId = `faq-answer-${index}`; return <GlassCard key={question} tint={0.3} className={`faq-row${isOpen ? ' is-open' : ''} rounded-[22px]`}><button className="faq-question" type="button" aria-expanded={isOpen} aria-controls={answerId} onClick={() => setOpen(isOpen ? null : index)}><span>{question}</span><span className="faq-plus"><Icon name="plus" size={15} /></span></button><div id={answerId} className="faq-answer" hidden={!isOpen}><p>{answer}</p></div></GlassCard>; })}</div></div></section>;
}
