/**
 * Las cifras de precios salen de "VoxAlly_Planes_Tarjetas_Web.pdf" (6-dic-2026).
 * Este test es la copia de control: si alguien cambia un numero en plans.ts sin
 * que cambie la especificacion, falla aqui y no en la pagina publicada.
 *
 * Correr: npm test
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ADDONS, PLANS, estimateFor, newFeatures } from './plans.ts';

const byId = (id: string) => {
  const plan = PLANS.find((p) => p.id === id);
  assert.ok(plan, `falta el plan ${id}`);
  return plan;
};

test('los cuatro planes van en el orden de la especificacion y solo Business es destacado', () => {
  assert.deepEqual(
    PLANS.map((p) => p.id),
    ['starter', 'professional', 'business', 'enterprise_plus'],
  );
  assert.deepEqual(
    PLANS.filter((p) => p.featured).map((p) => p.id),
    ['business'],
  );
});

test('solo Enterprise+ lleva a hablar con ventas', () => {
  assert.deepEqual(
    PLANS.map((p) => p.cta),
    ['signup', 'signup', 'signup', 'contact_sales'],
  );
});

test('precio, setup y creditos por mercado coinciden con la especificacion', () => {
  const spec = {
    starter: { price: [149, 99], setup: [0, 0], credits: [10000, 6000] },
    professional: { price: [349, 249], setup: [199, 149], credits: [25000, 15000] },
    business: { price: [599, 429], setup: [399, 299], credits: [50000, 30000] },
    enterprise_plus: { price: [999, 699], setup: [799, 599], credits: [100000, 60000] },
  };
  for (const [id, s] of Object.entries(spec)) {
    const plan = byId(id);
    assert.deepEqual([plan.priceMonthly.us, plan.priceMonthly.co], s.price, `${id} precio`);
    assert.deepEqual([plan.setupFee.us, plan.setupFee.co], s.setup, `${id} setup`);
    assert.deepEqual([plan.creditsMonthly.us, plan.creditsMonthly.co], s.credits, `${id} creditos`);
  }
});

test('numeros, llamadas simultaneas y usuarios coinciden con la especificacion', () => {
  assert.deepEqual(
    PLANS.map((p) => [p.phoneNumbers, p.concurrentCalls, p.users]),
    [
      [0, 0, 2],
      [1, 2, 5],
      [1, 3, 5],
      [2, 5, 10],
    ],
  );
});

test('la estimacion de la tarjeta reproduce los valores impresos en el PDF', () => {
  // Starter no tiene voz: se estima en respuestas de IA. El resto, en minutos de voz.
  const printed = {
    starter: { us: 5000, co: 3000, kind: 'ai_replies' },
    professional: { us: 590, co: 280, kind: 'voice_minutes' },
    business: { us: 1180, co: 560, kind: 'voice_minutes' },
    enterprise_plus: { us: 2360, co: 1130, kind: 'voice_minutes' },
  } as const;
  for (const [id, p] of Object.entries(printed)) {
    const plan = byId(id);
    assert.deepEqual(estimateFor(plan, 'us'), { kind: p.kind, value: p.us }, `${id} us`);
    assert.deepEqual(estimateFor(plan, 'co'), { kind: p.kind, value: p.co }, `${id} co`);
  }
});

test('cada tarjeta lista solo lo que agrega sobre el plan anterior', () => {
  assert.deepEqual(newFeatures(1), ['voice', 'calendar', 'catalog', 'waitlists']);
  assert.deepEqual(newFeatures(2), ['insight', 'documents', 'atlas', 'reconnect']);
  assert.deepEqual(newFeatures(3), ['mcp']);
});

test('los complementos tienen el precio de cada mercado', () => {
  assert.deepEqual(
    ADDONS.map((a) => [a.id, a.price.us, a.price.co, a.billing]),
    [
      ['phone_number', 5, 25, 'monthly'],
      ['concurrent_call', 29, 29, 'monthly'],
      ['user', 15, 15, 'monthly'],
      ['credits_pack', 100, 100, 'one_time'],
      ['ads_tracking', 49, 49, 'monthly'],
      ['ads_launch', 149, 149, 'monthly'],
      ['ads_autopilot', 249, 249, 'monthly'],
    ],
  );
});
