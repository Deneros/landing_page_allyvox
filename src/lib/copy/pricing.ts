import type { AddonId, FeatureId, Market, PlanId } from '@/lib/plans';
import type { Titled } from './landing';

/**
 * Textos de precios, compartidos por la seccion de la home y por /pricing.
 * Las cifras no van aqui: salen de src/lib/plans.ts. Lo que lleva un numero es
 * una funcion que recibe el numero ya formateado.
 */
export interface PricingCopy {
  title: Titled;
  description: string;
  market: { label: string } & Record<Market, string>;
  popular: string;
  perMonth: string;
  noSetup: string;
  setup: (amount: string) => string;
  creditsPerMonth: (credits: string) => string;
  estimate: { voice_minutes: (n: string) => string; ai_replies: (n: string) => string };
  inherits: (planName: string) => string;
  phoneNumbers: (n: number) => string;
  concurrentCalls: (n: number) => string;
  users: (n: number) => string;
  cta: { signup: string; contact_sales: string };
  plans: Record<PlanId, { name: string; tagline: string; extras: string[] }>;
  /** Nombre corto de cada funcion, para la tabla comparativa. */
  features: Record<FeatureId, string>;
  /** Variante mas descriptiva para las tarjetas, donde hay sitio. */
  cardFeatures: Partial<Record<FeatureId, string>>;
  footnote: string;

  credits: { title: Titled; items: { strong: string; text: string }[] };

  comparison: {
    title: Titled;
    feature: string;
    price: string;
    credits: string;
    setup: string;
    phoneNumbers: string;
    concurrentCalls: string;
    users: string;
    noSetup: string;
    included: string;
    notIncluded: string;
  };

  addons: {
    title: Titled;
    link: string;
    columns: { name: string; price: string; description: string };
    monthly: string;
    oneTime: string;
    items: Record<AddonId, { name: string; description: string }>;
    note: string;
  };

  rates: {
    title: Titled;
    intro: string;
    model: string;
    voice: { title: string; unit: string };
    sms: { title: string; unit: string };
    chat: { title: string; unit: string };
    premiumVoice: string;
  };

  page: { title: Titled; description: string; finalTitle: Titled; finalDescription: string; finalCta: string };
}

export const es: PricingCopy = {
  title: { lead: 'Precios que acompañan', accent: 'tu crecimiento' },
  description:
    'Cada plan incluye una bolsa mensual de créditos para llamadas, SMS, WhatsApp y Messenger con IA. Cambia de plan cuando lo necesites.',
  market: { label: 'Mercado', us: 'Estados Unidos', co: 'Colombia' },
  popular: 'Más popular',
  perMonth: '/mes',
  noSetup: 'Sin costo de setup',
  setup: (amount) => `Setup único ${amount}`,
  creditsPerMonth: (credits) => `${credits} créditos/mes`,
  estimate: {
    voice_minutes: (n) => `≈ ${n} min de voz*`,
    ai_replies: (n) => `≈ ${n} respuestas de IA*`,
  },
  inherits: (planName) => `Todo lo de ${planName}, más:`,
  phoneNumbers: (n) => (n === 1 ? '1 número telefónico' : `${n} números telefónicos`),
  concurrentCalls: (n) => `${n} llamadas simultáneas`,
  users: (n) => `${n} usuarios`,
  cta: { signup: 'Comenzar', contact_sales: 'Hablar con ventas' },
  plans: {
    starter: { name: 'Starter', tagline: 'Mensajería con IA para empezar a automatizar', extras: [] },
    professional: { name: 'Professional', tagline: 'Voz y mensajería con IA para PYMEs', extras: [] },
    business: { name: 'Business', tagline: 'Suite completa de canales con análisis', extras: [] },
    enterprise_plus: {
      name: 'Enterprise+',
      tagline: 'Todas las funciones, a escala',
      extras: ['Configuración a la medida'],
    },
  },
  features: {
    voice: 'Agentes de voz',
    sms: 'SMS con IA',
    whatsapp: 'WhatsApp con IA',
    messenger: 'Messenger con IA',
    insight: 'Agentes de análisis (Insight)',
    calendar: 'Calendario y citas',
    catalog: 'Catálogo de productos',
    waitlists: 'Listas de espera',
    documents: 'Documentos y cotizaciones',
    atlas: 'Atlas Comercial',
    reconnect: 'Campañas Reconnect',
    mcp: 'MCP',
  },
  cardFeatures: {
    voice: 'Agentes de voz entrantes y salientes',
    whatsapp: 'WhatsApp con agentes de IA',
    sms: 'SMS con IA bidireccional',
    mcp: 'MCP: conecta tus asistentes de IA',
  },
  footnote:
    '*Estimación de referencia: minutos con Claude 4.6 Sonnet y respuestas de IA con Claude Haiku 5.5. El consumo real depende del modelo de IA, el canal y la duración de cada conversación. Precios en USD, no incluyen impuestos.',

  credits: {
    title: { lead: 'Cómo funcionan', accent: 'los créditos' },
    items: [
      {
        strong: '100 créditos = US$1.',
        text: 'Cada plan incluye una bolsa mensual de créditos que se usa en llamadas, SMS, WhatsApp y Messenger con IA.',
      },
      {
        strong: 'Créditos del plan:',
        text: 'se renuevan cada mes en la fecha de facturación. Los que no se usan no se acumulan.',
      },
      {
        strong: 'Créditos adicionales:',
        text: 'se compran cuando se necesiten y no expiran. Solo se consumen cuando los créditos del plan llegan a cero.',
      },
      {
        strong: 'Solo se cobran las respuestas de la IA:',
        text: 'los mensajes que llegan, los que escribe tu equipo y las pruebas no consumen créditos.',
      },
      {
        strong: 'La voz se cobra por minuto',
        text: 'de llamada, entrante o saliente, según el modelo de IA elegido.',
      },
    ],
  },

  comparison: {
    title: { lead: 'Compara', accent: 'los planes' },
    feature: 'Característica',
    price: 'Precio / mes',
    credits: 'Créditos incluidos / mes',
    setup: 'Setup (pago único)',
    phoneNumbers: 'Números telefónicos incluidos',
    concurrentCalls: 'Llamadas simultáneas',
    users: 'Usuarios',
    noSetup: 'Sin costo',
    included: 'Incluido',
    notIncluded: 'No incluido',
  },

  addons: {
    title: { lead: 'Amplía cuando', accent: 'haga falta' },
    link: 'Ver todos los complementos',
    columns: { name: 'Complemento', price: 'Precio', description: 'Descripción' },
    monthly: '/ mes',
    oneTime: 'pago único',
    items: {
      phone_number: { name: 'Número telefónico adicional', description: 'Número adicional para agentes de voz' },
      concurrent_call: { name: 'Llamada simultánea adicional', description: 'Un canal más de llamadas al mismo tiempo' },
      user: { name: 'Usuario adicional', description: 'Acceso para un miembro más del equipo' },
      credits_pack: { name: 'Paquete de 10.000 créditos', description: 'Créditos adicionales que no expiran' },
      ads_tracking: { name: 'Ads · Tracking', description: 'Seguimiento de campañas' },
      ads_launch: { name: 'Ads · Launch', description: 'Lanzamiento de campañas' },
      ads_autopilot: { name: 'Ads · Autopilot', description: 'Gestión automática de campañas' },
    },
    note: 'Los créditos adicionales no expiran y se usan solo cuando se agotan los créditos del plan. 100 créditos = US$1.',
  },

  rates: {
    title: { lead: 'Consumo de créditos', accent: 'por modelo de IA' },
    intro:
      'Voz: por minuto, entrante o saliente; mínimo 3 créditos por llamada. SMS, WhatsApp y Messenger: por respuesta de la IA. Las plantillas de WhatsApp las cobra Meta por separado.',
    model: 'Modelo de IA',
    voice: { title: 'Voz', unit: 'créditos/min' },
    sms: { title: 'SMS', unit: 'créditos/resp.' },
    chat: { title: 'WhatsApp y Messenger (ambos mercados)', unit: 'créditos/resp.' },
    premiumVoice: 'Voz premium (ElevenLabs), recargo',
  },

  page: {
    title: { lead: 'Planes y precios', accent: 'para cada etapa' },
    description:
      'Elige tu mercado y el plan según los canales que necesitas. Todos los precios en dólares estadounidenses.',
    finalTitle: { lead: '¿No sabes qué plan', accent: 'te conviene?' },
    finalDescription: 'Cuéntanos tu volumen de llamadas y mensajes y te recomendamos uno.',
    finalCta: 'Hablar con ventas',
  },
};

export const en: PricingCopy = {
  title: { lead: 'Pricing that follows', accent: 'your growth' },
  description:
    'Every plan includes a monthly credit balance for AI calls, SMS, WhatsApp and Messenger. Switch plans whenever you need to.',
  market: { label: 'Market', us: 'United States', co: 'Colombia' },
  popular: 'Most popular',
  perMonth: '/mo',
  noSetup: 'No setup fee',
  setup: (amount) => `One-time setup ${amount}`,
  creditsPerMonth: (credits) => `${credits} credits/mo`,
  estimate: {
    voice_minutes: (n) => `≈ ${n} voice minutes*`,
    ai_replies: (n) => `≈ ${n} AI replies*`,
  },
  inherits: (planName) => `Everything in ${planName}, plus:`,
  phoneNumbers: (n) => (n === 1 ? '1 phone number' : `${n} phone numbers`),
  concurrentCalls: (n) => `${n} concurrent calls`,
  users: (n) => `${n} users`,
  cta: { signup: 'Get started', contact_sales: 'Talk to sales' },
  plans: {
    starter: { name: 'Starter', tagline: 'AI messaging to start automating', extras: [] },
    professional: { name: 'Professional', tagline: 'AI voice and messaging for SMBs', extras: [] },
    business: { name: 'Business', tagline: 'The full channel suite with analytics', extras: [] },
    enterprise_plus: {
      name: 'Enterprise+',
      tagline: 'Every feature, at scale',
      extras: ['Custom configuration'],
    },
  },
  features: {
    voice: 'Voice agents',
    sms: 'AI SMS',
    whatsapp: 'AI WhatsApp',
    messenger: 'AI Messenger',
    insight: 'Analytics agents (Insight)',
    calendar: 'Calendar and appointments',
    catalog: 'Product catalog',
    waitlists: 'Waitlists',
    documents: 'Documents and quotes',
    atlas: 'Atlas Comercial',
    reconnect: 'Reconnect campaigns',
    mcp: 'MCP',
  },
  cardFeatures: {
    voice: 'Inbound and outbound voice agents',
    whatsapp: 'WhatsApp with AI agents',
    sms: 'Two-way AI SMS',
    mcp: 'MCP: connect your AI assistants',
  },
  footnote:
    '*Reference estimate: minutes with Claude 4.6 Sonnet and AI replies with Claude Haiku 5.5. Actual usage depends on the AI model, the channel and the length of each conversation. Prices in USD, taxes not included.',

  credits: {
    title: { lead: 'How credits', accent: 'work' },
    items: [
      {
        strong: '100 credits = US$1.',
        text: 'Every plan includes a monthly credit balance used for AI calls, SMS, WhatsApp and Messenger.',
      },
      {
        strong: 'Plan credits',
        text: 'renew every month on your billing date. Unused credits do not roll over.',
      },
      {
        strong: 'Extra credits',
        text: 'are bought when you need them and never expire. They are only used once your plan credits run out.',
      },
      {
        strong: 'Only AI replies are charged:',
        text: 'incoming messages, messages your team writes and tests do not use credits.',
      },
      {
        strong: 'Voice is charged per minute',
        text: 'of call, inbound or outbound, based on the AI model you choose.',
      },
    ],
  },

  comparison: {
    title: { lead: 'Compare', accent: 'the plans' },
    feature: 'Feature',
    price: 'Price / month',
    credits: 'Included credits / month',
    setup: 'Setup (one-time)',
    phoneNumbers: 'Included phone numbers',
    concurrentCalls: 'Concurrent calls',
    users: 'Users',
    noSetup: 'None',
    included: 'Included',
    notIncluded: 'Not included',
  },

  addons: {
    title: { lead: 'Expand when', accent: 'you need to' },
    link: 'See all add-ons',
    columns: { name: 'Add-on', price: 'Price', description: 'Description' },
    monthly: '/ mo',
    oneTime: 'one-time',
    items: {
      phone_number: { name: 'Extra phone number', description: 'An additional number for voice agents' },
      concurrent_call: { name: 'Extra concurrent call', description: 'One more call channel at the same time' },
      user: { name: 'Extra user', description: 'Access for one more team member' },
      credits_pack: { name: '10,000 credit pack', description: 'Extra credits that never expire' },
      ads_tracking: { name: 'Ads · Tracking', description: 'Campaign tracking' },
      ads_launch: { name: 'Ads · Launch', description: 'Campaign launch' },
      ads_autopilot: { name: 'Ads · Autopilot', description: 'Automated campaign management' },
    },
    note: 'Extra credits never expire and are only used once your plan credits run out. 100 credits = US$1.',
  },

  rates: {
    title: { lead: 'Credit usage', accent: 'by AI model' },
    intro:
      'Voice: per minute, inbound or outbound; minimum 3 credits per call. SMS, WhatsApp and Messenger: per AI reply. WhatsApp templates are billed separately by Meta.',
    model: 'AI model',
    voice: { title: 'Voice', unit: 'credits/min' },
    sms: { title: 'SMS', unit: 'credits/reply' },
    chat: { title: 'WhatsApp and Messenger (both markets)', unit: 'credits/reply' },
    premiumVoice: 'Premium voice (ElevenLabs), surcharge',
  },

  page: {
    title: { lead: 'Plans and pricing', accent: 'for every stage' },
    description: 'Pick your market and the plan that fits the channels you need. All prices in US dollars.',
    finalTitle: { lead: 'Not sure which plan', accent: 'fits you?' },
    finalDescription: 'Tell us your call and message volume and we will recommend one.',
    finalCta: 'Talk to sales',
  },
};

export const pricingCopy = { es, en } as const;
