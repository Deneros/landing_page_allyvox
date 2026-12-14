'use client';

import { useState } from 'react';
import { useLayout } from '@/lib/context';
import { pricingCopy } from '@/lib/copy/pricing';
import type { Market } from '@/lib/plans';
import { Action, Heading, Section } from '@/components/landing/primitives';
import { Rise } from '@/components/landing/motion';
import {
  AddonTable,
  ComparisonTable,
  Footnote,
  MarketToggle,
  PlanCards,
  RateTables,
} from '@/components/landing/pricing';

/**
 * Pagina de precios: tarjetas por mercado, como funcionan los creditos,
 * comparativa, complementos y tarifas por modelo. Sigue el orden del documento
 * "VoxAlly_Planes_Tarjetas_Web.pdf". El selector de mercado gobierna tarjetas y
 * comparativa; complementos y tarifas muestran los dos mercados a la vez.
 */
export default function PricingPage() {
  const { language } = useLayout();
  const copy = pricingCopy[language];
  const [market, setMarket] = useState<Market>('us');

  return (
    <main>
      <Section className="pb-10 md:pb-12">
        <Rise className="mx-auto max-w-[760px] text-center">
          <Heading title={copy.page.title} as="h1" className="text-[clamp(2.4rem,5.4vw,4rem)]" />
          <p className="mx-auto mt-6 max-w-[560px] text-[17px] leading-relaxed text-[var(--text-1)]">
            {copy.page.description}
          </p>
          <div className="mt-8">
            <MarketToggle copy={copy} market={market} onChange={setMarket} />
          </div>
        </Rise>
      </Section>

      <Section className="pt-0 md:pt-0">
        <PlanCards copy={copy} language={language} market={market} />
        <Footnote copy={copy} />
      </Section>

      <Section className="pt-0 md:pt-0">
        <Rise className="grid gap-10 md:grid-cols-[minmax(0,340px)_1fr] md:gap-16">
          <Heading title={copy.credits.title} className="text-[clamp(1.8rem,3.4vw,2.6rem)]" />
          <ul className="flex flex-col gap-4">
            {copy.credits.items.map((item) => (
              <li
                key={item.strong}
                className="rounded-[var(--lv-radius-card)] border border-[var(--lv-line-soft)] bg-[var(--lv-card)] px-6 py-5 text-[15px] leading-relaxed text-[var(--text-1)]"
              >
                <strong className="font-semibold text-[var(--text-0)]">{item.strong}</strong> {item.text}
              </li>
            ))}
          </ul>
        </Rise>
      </Section>

      <Section className="pt-0 md:pt-0">
        <Rise>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Heading title={copy.comparison.title} className="text-[clamp(1.8rem,3.4vw,2.6rem)]" />
            <p className="text-[14px] text-[var(--text-2)]">
              {copy.market.label}: <span className="font-semibold text-[var(--text-1)]">{copy.market[market]}</span>
            </p>
          </div>
          <div className="mt-8">
            <ComparisonTable copy={copy} language={language} market={market} />
          </div>
        </Rise>
      </Section>

      <Section id="complementos" className="pt-0 md:pt-0">
        <Rise>
          <Heading title={copy.addons.title} className="text-[clamp(1.8rem,3.4vw,2.6rem)]" />
          <div className="mt-8">
            <AddonTable copy={copy} language={language} />
          </div>
          <p className="mt-4 text-[13px] text-[var(--text-2)]">{copy.addons.note}</p>
        </Rise>
      </Section>

      <Section className="pt-0 md:pt-0">
        <Rise>
          <Heading title={copy.rates.title} className="text-[clamp(1.8rem,3.4vw,2.6rem)]" />
          <p className="mt-4 max-w-[760px] text-[15px] leading-relaxed text-[var(--text-1)]">{copy.rates.intro}</p>
          <div className="mt-8">
            <RateTables copy={copy} language={language} />
          </div>
        </Rise>
      </Section>

      <Section className="pt-0 md:pt-0">
        <Rise className="rounded-[var(--lv-radius-block)] bg-[var(--lv-block)] px-6 py-14 text-center md:px-12">
          <Heading title={copy.page.finalTitle} onLight className="text-[clamp(1.8rem,3.6vw,2.8rem)]" />
          <p className="mx-auto mt-4 max-w-[480px] text-[16px] text-[var(--lv-block-muted)]">
            {copy.page.finalDescription}
          </p>
          <Action href="/contact" variant="onLight" className="mt-8">
            {copy.page.finalCta}
          </Action>
        </Rise>
      </Section>
    </main>
  );
}
