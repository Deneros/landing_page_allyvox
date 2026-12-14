/**
 * Planes, complementos y tarifas de VoxAlly.
 *
 * Fuente: "VoxAlly_Planes_Tarjetas_Web.pdf" (especificacion para desarrollo web,
 * 6-dic-2026). Todo se cobra en USD en ambos mercados; lo que cambia entre
 * Estados Unidos y Colombia es el precio, los creditos incluidos, el setup y las
 * tarifas de voz/SMS. plans.test.ts guarda una copia de control de estas cifras.
 *
 * Este archivo no importa nada a proposito: lo corre node --test sin bundler.
 * Los textos visibles viven en src/lib/copy/pricing.ts.
 */

export type Market = 'us' | 'co';
export const MARKETS: readonly Market[] = ['us', 'co'];

type PerMarket = Readonly<Record<Market, number>>;

export const CREDITS_PER_USD = 100;

export type FeatureId =
  | 'voice'
  | 'sms'
  | 'whatsapp'
  | 'messenger'
  | 'insight'
  | 'calendar'
  | 'catalog'
  | 'waitlists'
  | 'documents'
  | 'atlas'
  | 'reconnect'
  | 'mcp';

/** Orden de las filas de funciones en la tabla comparativa y en las tarjetas. */
export const FEATURE_ORDER: readonly FeatureId[] = [
  'voice',
  'whatsapp',
  'sms',
  'messenger',
  'insight',
  'calendar',
  'catalog',
  'waitlists',
  'documents',
  'atlas',
  'reconnect',
  'mcp',
];

export type PlanId = 'starter' | 'professional' | 'business' | 'enterprise_plus';

export interface Plan {
  id: PlanId;
  featured: boolean;
  cta: 'signup' | 'contact_sales';
  priceMonthly: PerMarket;
  setupFee: PerMarket;
  creditsMonthly: PerMarket;
  phoneNumbers: number;
  concurrentCalls: number;
  users: number;
  features: readonly FeatureId[];
}

const MESSAGING: readonly FeatureId[] = ['sms', 'whatsapp', 'messenger'];
const PROFESSIONAL: readonly FeatureId[] = ['voice', ...MESSAGING, 'calendar', 'catalog', 'waitlists'];
const BUSINESS: readonly FeatureId[] = [...PROFESSIONAL, 'insight', 'documents', 'atlas', 'reconnect'];

export const PLANS: readonly Plan[] = [
  {
    id: 'starter',
    featured: false,
    cta: 'signup',
    priceMonthly: { us: 149, co: 99 },
    setupFee: { us: 0, co: 0 },
    creditsMonthly: { us: 10000, co: 6000 },
    phoneNumbers: 0,
    concurrentCalls: 0,
    users: 2,
    features: MESSAGING,
  },
  {
    id: 'professional',
    featured: false,
    cta: 'signup',
    priceMonthly: { us: 349, co: 249 },
    setupFee: { us: 199, co: 149 },
    creditsMonthly: { us: 25000, co: 15000 },
    phoneNumbers: 1,
    concurrentCalls: 2,
    users: 5,
    features: PROFESSIONAL,
  },
  {
    id: 'business',
    featured: true,
    cta: 'signup',
    priceMonthly: { us: 599, co: 429 },
    setupFee: { us: 399, co: 299 },
    creditsMonthly: { us: 50000, co: 30000 },
    phoneNumbers: 1,
    concurrentCalls: 3,
    users: 5,
    features: BUSINESS,
  },
  {
    id: 'enterprise_plus',
    featured: false,
    cta: 'contact_sales',
    priceMonthly: { us: 999, co: 699 },
    setupFee: { us: 799, co: 599 },
    creditsMonthly: { us: 100000, co: 60000 },
    phoneNumbers: 2,
    concurrentCalls: 5,
    users: 10,
    features: [...BUSINESS, 'mcp'],
  },
];

/** Funciones que un plan agrega sobre el anterior ("Todo lo de X, mas:"). */
export function newFeatures(planIndex: number): FeatureId[] {
  const current = PLANS[planIndex].features;
  const previous = planIndex > 0 ? PLANS[planIndex - 1].features : [];
  return FEATURE_ORDER.filter((f) => current.includes(f) && !previous.includes(f));
}

export type AddonId =
  | 'phone_number'
  | 'concurrent_call'
  | 'user'
  | 'credits_pack'
  | 'ads_tracking'
  | 'ads_launch'
  | 'ads_autopilot';

export interface Addon {
  id: AddonId;
  price: PerMarket;
  billing: 'monthly' | 'one_time';
}

export const ADDONS: readonly Addon[] = [
  { id: 'phone_number', price: { us: 5, co: 25 }, billing: 'monthly' },
  { id: 'concurrent_call', price: { us: 29, co: 29 }, billing: 'monthly' },
  { id: 'user', price: { us: 15, co: 15 }, billing: 'monthly' },
  { id: 'credits_pack', price: { us: 100, co: 100 }, billing: 'one_time' },
  { id: 'ads_tracking', price: { us: 49, co: 49 }, billing: 'monthly' },
  { id: 'ads_launch', price: { us: 149, co: 149 }, billing: 'monthly' },
  { id: 'ads_autopilot', price: { us: 249, co: 249 }, billing: 'monthly' },
];

export interface MarketRate {
  model: string;
  us: number;
  co: number;
}

export interface FlatRate {
  model: string;
  credits: number;
}

/** Creditos por minuto de llamada, entrante o saliente. */
export const VOICE_RATES: readonly MarketRate[] = [
  { model: 'GPT-5 Mini', us: 26.3, co: 37.2 },
  { model: 'Gemini 3.1 Flash-Lite', us: 26.3, co: 37.2 },
  { model: 'Gemini 3.0 Flash', us: 32.3, co: 43.2 },
  { model: 'GPT-5', us: 34.3, co: 45.2 },
  { model: 'GPT-4.1', us: 36.3, co: 47.2 },
  { model: 'GPT-5.2', us: 38.3, co: 49.2 },
  { model: 'Claude 4.6 Sonnet', us: 42.3, co: 53.2 },
  { model: 'GPT-5.4', us: 42.3, co: 53.2 },
  { model: 'GPT-5.5', us: 58.3, co: 69.2 },
];

/** Recargo por minuto de la voz premium (ElevenLabs), igual en ambos mercados. */
export const PREMIUM_VOICE_SURCHARGE = 5;
/** Minimo de creditos que se descuentan por llamada. */
export const MIN_CREDITS_PER_CALL = 3;

/** Creditos por respuesta de la IA por SMS. */
export const SMS_RATES: readonly MarketRate[] = [
  { model: 'GPT-5 Nano', us: 2.86, co: 12.24 },
  { model: 'GPT-5 Mini', us: 4.06, co: 13.44 },
  { model: 'GPT-4.1 Mini', us: 4.86, co: 14.24 },
  { model: 'Claude 4.5 Haiku', us: 5.26, co: 14.64 },
  { model: 'Gemini 3.0 Flash', us: 6.06, co: 15.44 },
  { model: 'GPT-5.4 Mini', us: 7.26, co: 16.64 },
  { model: 'GPT-5', us: 7.66, co: 17.04 },
  { model: 'GPT-5.1', us: 7.66, co: 17.04 },
  { model: 'GPT-4.1', us: 8.46, co: 17.84 },
  { model: 'GPT-5.4', us: 12.86, co: 22.24 },
  { model: 'Claude 4.6 Sonnet', us: 14.46, co: 23.84 },
  { model: 'GPT-5.5', us: 23.26, co: 32.64 },
];

/** Creditos por respuesta de la IA por WhatsApp o Messenger, igual en ambos mercados. */
export const CHAT_RATES: readonly FlatRate[] = [
  { model: 'Gemini 2.5 Flash-Lite', credits: 0.4 },
  { model: 'GPT-4o Mini', credits: 0.4 },
  { model: 'GPT-4.1 Mini', credits: 1.0 },
  { model: 'GPT-5 Mini', credits: 1.1 },
  { model: 'Gemini 3 Flash', credits: 1.3 },
  { model: 'Claude 4.5 Haiku', credits: 1.4 },
  { model: 'Claude Haiku 5.5', credits: 2.0 },
  { model: 'GPT-4.1', credits: 2.8 },
  { model: 'GPT-4o', credits: 3.0 },
  { model: 'GPT-5', credits: 3.2 },
  { model: 'GPT-5.1', credits: 3.4 },
  { model: 'Gemini 3.1 Pro', credits: 3.8 },
  { model: 'GPT-6.1 Terra', credits: 4.0 },
  { model: 'Claude 4.5 Sonnet', credits: 6.0 },
  { model: 'Claude Sonnet 5', credits: 6.0 },
  { model: 'Claude Sonnet 5.5', credits: 6.0 },
  { model: 'GPT-6 Sol', credits: 7.0 },
];

/** Modelos con los que se calcula la estimacion de cada tarjeta (ver la nota al pie). */
const ESTIMATE_VOICE_MODEL = 'Claude 4.6 Sonnet';
const ESTIMATE_CHAT_MODEL = 'Claude Haiku 5.5';
const ESTIMATE_STEP = 10;

export interface Estimate {
  kind: 'voice_minutes' | 'ai_replies';
  value: number;
}

/**
 * Cuanto rinde la bolsa mensual: minutos de voz si el plan tiene voz, si no
 * respuestas de IA. Se redondea a la decena, como en el PDF.
 */
export function estimateFor(plan: Plan, market: Market): Estimate {
  const credits = plan.creditsMonthly[market];
  const round = (n: number) => Math.round(n / ESTIMATE_STEP) * ESTIMATE_STEP;

  if (plan.features.includes('voice')) {
    const rate = VOICE_RATES.find((r) => r.model === ESTIMATE_VOICE_MODEL);
    if (!rate) throw new Error(`Falta la tarifa de voz de ${ESTIMATE_VOICE_MODEL}`);
    return { kind: 'voice_minutes', value: round(credits / rate[market]) };
  }

  const rate = CHAT_RATES.find((r) => r.model === ESTIMATE_CHAT_MODEL);
  if (!rate) throw new Error(`Falta la tarifa de chat de ${ESTIMATE_CHAT_MODEL}`);
  return { kind: 'ai_replies', value: round(credits / rate.credits) };
}
