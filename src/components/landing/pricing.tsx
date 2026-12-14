import type { ReactNode } from 'react';
import { Check, Minus } from 'lucide-react';
import type { PricingCopy } from '@/lib/copy/pricing';
import type { Language } from '@/lib/translations';
import {
  ADDONS,
  CHAT_RATES,
  FEATURE_ORDER,
  MARKETS,
  PLANS,
  PREMIUM_VOICE_SURCHARGE,
  SMS_RATES,
  VOICE_RATES,
  estimateFor,
  newFeatures,
  type Addon,
  type Market,
  type Plan,
} from '@/lib/plans';
import { Action } from './primitives';
import { RiseGroup, RiseItem } from './motion';

/**
 * Piezas de precios compartidas por la home (#precios) y por /pricing.
 * Las cifras salen de src/lib/plans.ts y los textos de src/lib/copy/pricing.ts.
 */

/** Rosa de la especificacion (#EC1A7D), oscurecido lo justo para que el texto blanco cumpla AA. */
const POPULAR_BADGE_BG = '#d4156f';

export function formatNumber(language: Language, value: number, decimals = 0): string {
  return new Intl.NumberFormat(language === 'es' ? 'es-CO' : 'en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

const usd = (language: Language, value: number) => `US$${formatNumber(language, value)}`;

export function MarketToggle({
  copy,
  market,
  onChange,
}: {
  copy: PricingCopy;
  market: Market;
  onChange: (market: Market) => void;
}) {
  return (
    <div
      role="group"
      aria-label={copy.market.label}
      className="inline-flex rounded-full border border-[var(--lv-line)] bg-[var(--lv-card)] p-1"
    >
      {MARKETS.map((m) => (
        <button
          key={m}
          type="button"
          aria-pressed={market === m}
          onClick={() => onChange(m)}
          className={`rounded-full px-5 py-2 text-[14px] font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lv-accent-text)] ${
            market === m
              ? 'bg-[var(--lv-accent-fill)] text-white'
              : 'text-[var(--text-1)] hover:text-[var(--text-0)]'
          }`}
        >
          {copy.market[m]}
        </button>
      ))}
    </div>
  );
}

export function PlanCards({ copy, language, market }: { copy: PricingCopy; language: Language; market: Market }) {
  return (
    <RiseGroup className="grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-4" stagger={0.07}>
      {PLANS.map((plan, index) => (
        <RiseItem key={plan.id} className="h-full">
          <PlanCard plan={plan} index={index} copy={copy} language={language} market={market} />
        </RiseItem>
      ))}
    </RiseGroup>
  );
}

function planLines(plan: Plan, index: number, copy: PricingCopy): string[] {
  const label = (f: (typeof FEATURE_ORDER)[number]) => copy.cardFeatures[f] ?? copy.features[f];
  return [
    ...newFeatures(index).map(label),
    ...(plan.phoneNumbers > 0 ? [copy.phoneNumbers(plan.phoneNumbers)] : []),
    ...(plan.concurrentCalls > 0 ? [copy.concurrentCalls(plan.concurrentCalls)] : []),
    copy.users(plan.users),
    ...copy.plans[plan.id].extras,
  ];
}

function PlanCard({
  plan,
  index,
  copy,
  language,
  market,
}: {
  plan: Plan;
  index: number;
  copy: PricingCopy;
  language: Language;
  market: Market;
}) {
  const setup = plan.setupFee[market];
  const estimate = estimateFor(plan, market);
  const previous = index > 0 ? copy.plans[PLANS[index - 1].id].name : '';
  const missingVoice = !plan.features.includes('voice');

  return (
    <article
      className={`relative flex h-full flex-col rounded-[var(--lv-radius-card)] border ${
        plan.featured
          ? 'border-[var(--line-strong)] bg-[var(--lv-card)] shadow-[var(--lv-shadow-feature)]'
          : 'border-[var(--lv-line-soft)] bg-[var(--lv-card)]'
      }`}
    >
      {plan.featured && (
        <span
          className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-3 py-1 text-[12px] font-bold uppercase tracking-wide text-white"
          style={{ backgroundColor: POPULAR_BADGE_BG }}
        >
          {copy.popular}
        </span>
      )}

      <div
        className="rounded-t-[var(--lv-radius-card)] border-b border-[var(--lv-line-soft)] px-6 pb-6 pt-8"
        style={
          plan.featured
            ? { background: 'linear-gradient(135deg, rgba(169,61,232,0.22), rgba(85,38,180,0.12) 65%, transparent)' }
            : undefined
        }
      >
        <h3 className="text-[20px] font-semibold text-[var(--lv-accent-text)]">{copy.plans[plan.id].name}</h3>
        <p className="mt-1 min-h-[2.75em] text-[14px] leading-snug text-[var(--text-2)]">
          {copy.plans[plan.id].tagline}
        </p>
        <p className="mt-4 flex items-baseline gap-1">
          <span className="text-[15px] text-[var(--text-1)]">US$</span>
          <span className="lv-display text-[44px] text-[var(--text-0)]">
            {formatNumber(language, plan.priceMonthly[market])}
          </span>
          <span className="text-[14px] text-[var(--text-2)]">{copy.perMonth}</span>
        </p>
        <p className="mt-1 text-[13px] text-[var(--text-2)]">
          {setup === 0 ? copy.noSetup : copy.setup(usd(language, setup))}
        </p>
        <div className="mt-4 rounded-xl bg-[var(--surface-3)] px-4 py-3">
          <p className="text-[16px] font-semibold text-[var(--text-0)]">
            {copy.creditsPerMonth(formatNumber(language, plan.creditsMonthly[market]))}
          </p>
          <p className="mt-0.5 text-[13px] text-[var(--text-1)]">
            {copy.estimate[estimate.kind](formatNumber(language, estimate.value))}
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col px-6 py-6">
        <Action
          href="/contact"
          variant={plan.featured ? 'primary' : 'ghost'}
          className="w-full py-3 text-[14px]"
        >
          {copy.cta[plan.cta]}
        </Action>

        <div className="mt-6">
          {previous && <p className="mb-3 text-[14px] font-semibold text-[var(--text-1)]">{copy.inherits(previous)}</p>}
          <ul className="flex flex-col gap-2.5">
            {planLines(plan, index, copy).map((line) => (
              <li key={line} className="flex gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--lv-accent-text)]" strokeWidth={2.5} aria-hidden />
                <span className="text-[14px] leading-relaxed text-[var(--text-1)]">{line}</span>
              </li>
            ))}
            {missingVoice && (
              <li className="flex gap-3">
                <Minus className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-2)]" aria-hidden />
                <span className="text-[14px] leading-relaxed text-[var(--text-2)]">
                  <span className="sr-only">{copy.comparison.notIncluded}: </span>
                  {copy.features.voice}
                </span>
              </li>
            )}
          </ul>
        </div>
      </div>
    </article>
  );
}

export function Footnote({ copy }: { copy: PricingCopy }) {
  return <p className="mt-6 text-[13px] leading-relaxed text-[var(--text-2)]">{copy.footnote}</p>;
}

export function addonPrice(addon: Addon, market: Market, copy: PricingCopy, language: Language): string {
  const amount = usd(language, addon.price[market]);
  return addon.billing === 'monthly' ? `${amount} ${copy.addons.monthly}` : `${amount} (${copy.addons.oneTime})`;
}

/** Tarjetas con los complementos de canal; la tabla completa (con Ads) vive en /pricing. */
export function AddonCards({ copy, language, market }: { copy: PricingCopy; language: Language; market: Market }) {
  const channelAddons = ADDONS.filter((a) => !a.id.startsWith('ads_'));
  return (
    <RiseGroup className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" stagger={0.06}>
      {channelAddons.map((addon) => (
        <RiseItem
          key={addon.id}
          className="rounded-[var(--lv-radius-card)] border border-[var(--lv-line-soft)] bg-[var(--lv-card)] p-6"
        >
          <h4 className="text-[16px] font-semibold text-[var(--text-0)]">{copy.addons.items[addon.id].name}</h4>
          <p className="mt-1 text-[15px] font-semibold text-[var(--lv-accent-text)]">
            {addonPrice(addon, market, copy, language)}
          </p>
          <p className="mt-2 text-[14px] leading-relaxed text-[var(--text-1)]">
            {copy.addons.items[addon.id].description}
          </p>
        </RiseItem>
      ))}
    </RiseGroup>
  );
}

const TABLE = 'w-full border-collapse text-left text-[14px]';
const TH = 'px-4 py-3 font-semibold text-[var(--text-0)]';
const TD = 'border-t border-[var(--lv-line-soft)] px-4 py-3 text-[var(--text-1)]';

function Mark({ on, copy }: { on: boolean; copy: PricingCopy }) {
  return on ? (
    <Check className="mx-auto h-4 w-4 text-[var(--lv-accent-text)]" strokeWidth={2.5} aria-label={copy.comparison.included} />
  ) : (
    <Minus className="mx-auto h-4 w-4 text-[var(--text-2)]" aria-label={copy.comparison.notIncluded} />
  );
}

export function ComparisonTable({ copy, language, market }: { copy: PricingCopy; language: Language; market: Market }) {
  const c = copy.comparison;
  const numberRows: { label: string; value: (p: Plan) => string }[] = [
    { label: c.price, value: (p) => usd(language, p.priceMonthly[market]) },
    { label: c.credits, value: (p) => formatNumber(language, p.creditsMonthly[market]) },
    { label: c.setup, value: (p) => (p.setupFee[market] === 0 ? c.noSetup : usd(language, p.setupFee[market])) },
    { label: c.phoneNumbers, value: (p) => (p.phoneNumbers ? String(p.phoneNumbers) : '—') },
    { label: c.concurrentCalls, value: (p) => (p.concurrentCalls ? String(p.concurrentCalls) : '—') },
    { label: c.users, value: (p) => String(p.users) },
  ];

  return (
    <div className="overflow-x-auto rounded-[var(--lv-radius-card)] border border-[var(--lv-line-soft)] bg-[var(--lv-card)]">
      <table className={`${TABLE} min-w-[720px]`}>
        <thead>
          <tr>
            <th scope="col" className={TH}>
              {c.feature}
            </th>
            {PLANS.map((p) => (
              <th
                key={p.id}
                scope="col"
                className={`${TH} text-center ${p.featured ? 'bg-[var(--surface-3)]' : ''}`}
              >
                {copy.plans[p.id].name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {numberRows.map((row) => (
            <tr key={row.label}>
              <th scope="row" className={`${TD} font-medium text-[var(--text-0)]`}>
                {row.label}
              </th>
              {PLANS.map((p) => (
                <td key={p.id} className={`${TD} text-center ${p.featured ? 'bg-[var(--surface-2)]' : ''}`}>
                  {row.value(p)}
                </td>
              ))}
            </tr>
          ))}
          {FEATURE_ORDER.map((f) => (
            <tr key={f}>
              <th scope="row" className={`${TD} font-medium text-[var(--text-0)]`}>
                {copy.features[f]}
              </th>
              {PLANS.map((p) => (
                <td key={p.id} className={`${TD} ${p.featured ? 'bg-[var(--surface-2)]' : ''}`}>
                  <Mark on={p.features.includes(f)} copy={copy} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function AddonTable({ copy, language }: { copy: PricingCopy; language: Language }) {
  const a = copy.addons;
  return (
    <div className="overflow-x-auto rounded-[var(--lv-radius-card)] border border-[var(--lv-line-soft)] bg-[var(--lv-card)]">
      <table className={`${TABLE} min-w-[640px]`}>
        <thead>
          <tr>
            <th scope="col" className={TH}>{a.columns.name}</th>
            {MARKETS.map((m) => (
              <th key={m} scope="col" className={TH}>
                {copy.market[m]}
              </th>
            ))}
            <th scope="col" className={TH}>{a.columns.description}</th>
          </tr>
        </thead>
        <tbody>
          {ADDONS.map((addon) => (
            <tr key={addon.id}>
              <th scope="row" className={`${TD} font-medium text-[var(--text-0)]`}>
                {a.items[addon.id].name}
              </th>
              {MARKETS.map((m) => (
                <td key={m} className={`${TD} whitespace-nowrap`}>
                  {addonPrice(addon, m, copy, language)}
                </td>
              ))}
              <td className={TD}>{a.items[addon.id].description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function RateTables({ copy, language }: { copy: PricingCopy; language: Language }) {
  const r = copy.rates;
  const byMarket = (title: string, unit: string, rows: typeof VOICE_RATES, decimals: number, extra?: string) => (
    <RateTable title={title} unit={unit}>
      <thead>
        <tr>
          <th scope="col" className={TH}>{r.model}</th>
          {MARKETS.map((m) => (
            <th key={m} scope="col" className={`${TH} text-right`}>
              {copy.market[m]}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.model}>
            <th scope="row" className={`${TD} font-medium text-[var(--text-0)]`}>{row.model}</th>
            {MARKETS.map((m) => (
              <td key={m} className={`${TD} text-right tabular-nums`}>
                {formatNumber(language, row[m], decimals)}
              </td>
            ))}
          </tr>
        ))}
        {extra && (
          <tr>
            <th scope="row" className={`${TD} font-medium text-[var(--text-0)]`}>{extra}</th>
            {MARKETS.map((m) => (
              <td key={m} className={`${TD} text-right tabular-nums`}>
                +{formatNumber(language, PREMIUM_VOICE_SURCHARGE, 1)}
              </td>
            ))}
          </tr>
        )}
      </tbody>
    </RateTable>
  );

  return (
    <div className="grid items-start gap-5 lg:grid-cols-3">
      {byMarket(r.voice.title, r.voice.unit, VOICE_RATES, 1, r.premiumVoice)}
      {byMarket(r.sms.title, r.sms.unit, SMS_RATES, 2)}
      <RateTable title={r.chat.title} unit={r.chat.unit}>
        <thead>
          <tr>
            <th scope="col" className={TH}>{r.model}</th>
            <th scope="col" className={`${TH} text-right`}>{r.chat.unit}</th>
          </tr>
        </thead>
        <tbody>
          {CHAT_RATES.map((row) => (
            <tr key={row.model}>
              <th scope="row" className={`${TD} font-medium text-[var(--text-0)]`}>{row.model}</th>
              <td className={`${TD} text-right tabular-nums`}>{formatNumber(language, row.credits, 2)}</td>
            </tr>
          ))}
        </tbody>
      </RateTable>
    </div>
  );
}

function RateTable({ title, unit, children }: { title: string; unit: string; children: ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-[var(--lv-radius-card)] border border-[var(--lv-line-soft)] bg-[var(--lv-card)]">
      <table className={TABLE}>
        <caption className="px-4 pb-1 pt-4 text-left">
          <span className="block text-[16px] font-semibold text-[var(--text-0)]">{title}</span>
          <span className="text-[13px] text-[var(--text-2)]">{unit}</span>
        </caption>
        {children}
      </table>
    </div>
  );
}
