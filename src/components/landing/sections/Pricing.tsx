'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import type { PricingCopy } from '@/lib/copy/pricing';
import type { Market } from '@/lib/plans';
import type { Language } from '@/lib/translations';
import { Heading, Section } from '../primitives';
import { Rise } from '../motion';
import { AddonCards, Footnote, MarketToggle, PlanCards } from '../pricing';

/**
 * Los cuatro planes con el selector de mercado, y los complementos de canal.
 * La tabla comparativa, los Ads y las tarifas por modelo estan en /pricing.
 * Cifras: src/lib/plans.ts. Textos: src/lib/copy/pricing.ts.
 */
export function Pricing({ copy, language }: { copy: PricingCopy; language: Language }) {
  const [market, setMarket] = useState<Market>('us');

  return (
    <Section id="precios">
      <Rise className="mx-auto max-w-[720px] text-center">
        <Heading title={copy.title} className="text-[clamp(2rem,4.6vw,3.5rem)]" />
        <p className="mx-auto mt-6 max-w-[540px] text-[17px] leading-relaxed text-[var(--text-1)]">
          {copy.description}
        </p>
        <div className="mt-8">
          <MarketToggle copy={copy} market={market} onChange={setMarket} />
        </div>
      </Rise>

      <div className="mt-12">
        <PlanCards copy={copy} language={language} market={market} />
        <Footnote copy={copy} />
      </div>

      <Rise className="mt-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Heading title={copy.addons.title} as="h3" className="text-[clamp(1.5rem,2.8vw,2.15rem)]" />
          <Link
            href="/pricing"
            className="group inline-flex items-center gap-2 text-[15px] font-semibold text-[var(--lv-accent-text)] transition-colors hover:text-[var(--lv-accent-fill-hover)]"
          >
            {copy.addons.link}
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden
            />
          </Link>
        </div>
        <div className="mt-8">
          <AddonCards copy={copy} language={language} market={market} />
        </div>
      </Rise>
    </Section>
  );
}
