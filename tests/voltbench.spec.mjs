import { test, expect } from '@playwright/test';

const experiments = [
  ['xf', 'xf_oc'], ['xf', 'xf_sc'], ['xf', 'xf_r'], ['xf', 'xf_rl'],
  ['im', 'run'], ['im', 'br'], ['sg', 'sg_load'], ['sg', 'sg_sc'],
  ['dg', 'dm_ra'], ['dg', 'dm_mag'], ['dg', 'dm_load']
];

async function openBench(page, bench = 1) {
  await page.addInitScript(number => { Math.random = () => (number - 0.5) / 24; }, bench);
  // Fonts are optional; every test also exercises local fallback fonts.
  await page.route(/https:\/\/fonts\.(googleapis|gstatic)\.com\//, route => route.abort());
  await page.goto('./');
  await page.waitForFunction(() => Boolean(window.VB?.S.R));
}

test('opens all labs and modes through the user interface without script errors', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await openBench(page);
  await expect(page.locator('#labtabs .labtab')).toHaveCount(4);
  for (const lab of ['xf', 'im', 'sg', 'dg']) {
    await page.locator(`#labtabs [data-v="${lab}"]`).click();
    await expect(page.locator('#lab')).toHaveValue(lab);
    for (const mode of ['guided', 'practice', 'challenge', 'fault']) {
      await page.locator(`#modes [data-m="${mode}"]`).click();
      await expect(page.locator(`#modes [data-m="${mode}"]`)).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('#p-task')).not.toBeEmpty();
    }
  }
  for (const panel of ['data', 'rep', 'task']) {
    await page.locator(`[data-t="${panel}"]`).click();
    await expect(page.locator(`#p-${panel}`)).toBeVisible();
  }
  expect(errors).toEqual([]);
});

for (const [lab, experiment] of experiments) {
  test(`${experiment}: reference wiring completes on benches 1, 12 and 24`, async ({ page }) => {
    for (const bench of [1, 12, 24]) {
      await openBench(page, bench);
      const result = await page.evaluate(({ lab, experiment }) => {
        const v = window.VB;
        v.go(lab, experiment, 'practice');
        v.wireRef(v.LABS[lab].exps[experiment].ref);
        const progress = v.progress(v.S.wires);
        v.toggleBreaker();
        for (let i = 0; i < 36; i++) v.simStep(1 / 180);
        v.S.variac = v.S.variacT = 0.08;
        for (let i = 0; i < 36; i++) v.simStep(1 / 180);
        const finite = value => typeof value === 'number' ? Number.isFinite(value) :
          !value || typeof value !== 'object' || Object.values(value).every(finite);
        return { progress, bad: v.S.bad.size, breaker: v.S.breaker, finite: finite(v.S.R),
          lines: v.S.R.lines, supply: v.S.R.ps, clamp: v.S.clamp, omega: v.S.omega };
      }, { lab, experiment });
      expect(result.progress.complete).toBe(true);
      expect(result.bad).toBe(0);
      expect(result.breaker).toBe(true);
      expect(result.finite).toBe(true);
      expect(result.supply).toBeGreaterThan(1);
      if (['br', 'dg_ra'].includes(experiment)) {
        expect(result.clamp).toBe(true);
        expect(result.omega).toBe(0);
      }
    }
  });
}

test('pointer wiring, duplicate prevention, removal and undo', async ({ page }) => {
  await openBench(page);
  await page.locator('#j-S1').click();
  await page.locator('#j-S2').click();
  await expect.poll(() => page.evaluate(() => window.VB.S.wires.length)).toBe(1);
  await page.evaluate(() => window.VB.addWire('S2', 'S1'));
  expect(await page.evaluate(() => window.VB.S.wires.length)).toBe(1);
  await page.locator('#undo').click();
  expect(await page.evaluate(() => window.VB.S.wires.length)).toBe(0);
  await page.evaluate(() => { window.VB.addWire('S1', 'S2'); window.VB.removeWire(window.VB.S.wires[0].id); });
  expect(await page.evaluate(() => window.VB.S.wires.length)).toBe(0);
});

test('guided power-up gate and live rewiring protection', async ({ page }) => {
  await openBench(page);
  await page.locator('#brk').click();
  expect(await page.evaluate(() => window.VB.S.breaker)).toBe(false);
  const result = await page.evaluate(() => {
    const v = window.VB;
    v.wireRef(v.LABS.im.exps.run.ref);
    v.toggleBreaker();
    const count = v.S.wires.length;
    v.addWire('DV', 'P4');
    v.removeWire(v.S.wires[0].id);
    return { on: v.S.breaker, unchanged: v.S.wires.length === count, incidents: v.S.incidents.length };
  });
  expect(result.on).toBe(true);
  expect(result.unchanged).toBe(true);
  expect(result.incidents).toBeGreaterThanOrEqual(1);
});

test('a source short is rejected by the checker and trips the energized simulation', async ({ page }) => {
  await openBench(page);
  const result = await page.evaluate(() => {
    const v = window.VB;
    v.go('xf', 'xf_oc', 'challenge');
    v.addWire('P4', 'PN');
    const rejected = !v.check(v.S.wires).ok;
    v.toggleBreaker();
    v.S.variac = v.S.variacT = 0.5;
    for (let i = 0; i < 10; i++) v.simStep(1 / 180);
    return { rejected, breaker: v.S.breaker, incidents: v.S.incidents.length };
  });
  expect(result.rejected).toBe(true);
  expect(result.breaker).toBe(false);
  expect(result.incidents).toBeGreaterThan(0);
});

test('transformer voltage ratio, monotonic supply response, data and clipboard export', async ({ page }) => {
  await openBench(page);
  const result = await page.evaluate(() => {
    const v = window.VB;
    v.go('xf', 'xf_oc');
    v.wireRef(v.LABS.xf.exps.xf_oc.ref);
    v.toggleBreaker();
    const sample = level => {
      v.S.variac = v.S.variacT = level;
      for (let i = 0; i < 18; i++) v.simStep(1 / 180);
      v.record();
      return { primary: v.S.R.w.w1.V, secondary: v.S.R.w.w2.V };
    };
    return { low: sample(0.25), high: sample(0.5), records: v.S.records.length };
  });
  expect(result.low.primary).toBeGreaterThan(40);
  expect(result.high.primary / result.low.primary).toBeCloseTo(2, 1);
  // The reference connects the two 120 V windings T1-T2 and T5-T6.
  expect(result.high.secondary / result.high.primary).toBeCloseTo(1, 1);
  expect(result.records).toBe(2);
  await page.locator('[data-t="data"]').click();
  await expect(page.locator('#p-data tbody').first().locator('tr')).toHaveCount(2);
  // Use the real buttons with a local clipboard sink, so no OS clipboard is changed.
  await page.evaluate(() => {
    window.copied = [];
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: {
      writeText: async text => { window.copied.push(text); }
    } });
  });
  await page.locator('#csv').click();
  await page.locator('[data-t="rep"]').click();
  await page.locator('#cprep').click();
  const copied = await page.evaluate(() => window.copied);
  expect(copied[0].split('\n')).toHaveLength(3);
  expect(copied[1]).toContain('Readings recorded: 2');
  expect(copied[1]).toContain('VoltBench session report');
});

test('loaded transformer conserves real power within modeled losses', async ({ page }) => {
  await openBench(page);
  const result = await page.evaluate(() => {
    const v = window.VB;
    v.go('xf', 'xf_r'); v.wireRef(v.LABS.xf.exps.xf_r.ref); v.toggleBreaker();
    v.S.variac = v.S.variacT = 0.5; v.S.sw.A[0] = 1;
    for (let i = 0; i < 36; i++) v.simStep(1 / 180);
    return { input: v.S.R.w.w1.P, output: v.S.R.w.w2.P, on: v.S.breaker };
  });
  expect(result.on).toBe(true);
  expect(result.output).toBeGreaterThan(30);
  expect(result.input).toBeGreaterThan(result.output);
  expect(result.output / result.input).toBeGreaterThan(0.7);
});

test('induction motor accelerates toward four-pole synchronous speed', async ({ page }) => {
  await openBench(page);
  const result = await page.evaluate(() => {
    const v = window.VB;
    v.go('im', 'run'); v.wireRef(v.LABS.im.exps.run.ref); v.toggleBreaker();
    for (let i = 0; i < 3600; i++) {
      v.S.variac = v.S.variacT = Math.min(1, i / 900);
      v.S.rh = Math.max(0, 1 - Math.max(0, i - 900) / 900);
      v.simStep(1 / 180);
    }
    return { rpm: v.S.omega * 30 / Math.PI, on: v.S.breaker, slip: v.S.R.s };
  });
  expect(result.on, JSON.stringify(result)).toBe(true);
  expect(result.rpm).toBeGreaterThan(1700);
  expect(result.rpm).toBeLessThan(1800);
  expect(result.slip).toBeGreaterThan(0);
  expect(result.slip).toBeLessThan(0.06);
});

test('DC generator voltage rises with excitation at a prescribed 1800 rpm', async ({ page }) => {
  await openBench(page);
  const result = await page.evaluate(() => {
    const v = window.VB;
    v.go('dg', 'dm_mag'); v.wireRef(v.LABS.dg.exps.dm_mag.ref); v.toggleBreaker();
    const sample = field => {
      v.S.field = field; v.S.omega = 1800 * Math.PI / 30;
      for (let i = 0; i < 8; i++) v.simStep(0);
      return { voltage: v.S.R.Vt, current: v.S.R.dcIf };
    };
    return { low: sample(0.2), high: sample(0.6), on: v.S.breaker };
  });
  expect(result.on, JSON.stringify(result)).toBe(true);
  expect(result.low.voltage).toBeGreaterThan(5);
  expect(result.high.voltage).toBeGreaterThan(result.low.voltage);
  expect(result.high.current).toBeGreaterThan(result.low.current);
});

test('ohmmeter agrees with the DC field resistance parameter', async ({ page }) => {
  await openBench(page);
  const result = await page.evaluate(() => {
    const v = window.VB;
    v.go('dg', 'dm_mag');
    v.addWire('DV', 'M1'); v.addWire('DC', 'M2');
    v.S.fluke = 'ohm';
    return { actual: v.ohmReading(), expected: v.DCM.Rf };
  });
  expect(result.actual).toBeCloseTo(result.expected, 1);
});

test('challenge submission and fault diagnosis remain interactive', async ({ page }) => {
  await openBench(page);
  await page.evaluate(() => {
    const v = window.VB;
    v.go('xf', 'xf_oc', 'challenge'); v.wireRef(v.LABS.xf.exps.xf_oc.ref);
  });
  await page.locator('#submit').click();
  expect(await page.evaluate(() => window.VB.S.submitted.stars)).toBe(3);
  await page.locator('#modes [data-m="fault"]').click();
  const answer = await page.evaluate(() => window.VB.S.fault.f.ans);
  await page.locator(`[data-q="${answer}"]`).click();
  expect(await page.evaluate(() => window.VB.S.fault.answered)).toBe(true);
});

test('offline operation and local preferences survive reload', async ({ page, context }) => {
  await openBench(page);
  await page.locator('#snd').click(); await page.locator('#mute').click();
  await page.reload();
  await expect(page.locator('#snd')).toHaveText('Sound off');
  await context.setOffline(true);
  await page.locator('#labtabs [data-v="xf"]').click();
  await page.locator('#modes [data-m="practice"]').click();
  expect(await page.evaluate(() => {
    const v = window.VB;
    v.wireRef(v.LABS.xf.exps.xf_oc.ref);
    v.toggleBreaker(); v.S.variac = v.S.variacT = 0.25; v.simStep(1 / 180);
    return v.S.R.w.w1.V > 40;
  })).toBe(true);
});

test('standalone HTML opens from disk with the network offline', async ({ page, context }) => {
  await context.setOffline(true);
  await page.goto(new URL('../index.html', import.meta.url).href);
  await page.waitForFunction(() => Boolean(window.VB?.S.R));
  await expect(page.locator('#labtabs .labtab')).toHaveCount(4);
  expect(await page.evaluate(() => {
    const v = window.VB;
    v.go('xf', 'xf_oc'); v.wireRef(v.LABS.xf.exps.xf_oc.ref);
    v.toggleBreaker(); v.S.variac = v.S.variacT = 0.25; v.simStep(1 / 180);
    return v.S.R.w.w1.V > 40;
  })).toBe(true);
});

test('shop Flukes, digital meters and fuses still work beside the Lab 1 layout', async ({ page }) => {
  await openBench(page);
  await page.locator('#labtabs [data-v="xf"]').click(); await page.locator('#modes [data-m="practice"]').click();
  await page.locator('[data-t="shop"]').click(); await page.locator('#buyfl').click();
  await expect(page.locator('#m-fx1')).toBeVisible();
  const below=await page.evaluate(()=>window.VB.JK.X1V.y>window.VB.JK.T2.y); expect(below).toBe(true);
  await page.locator('#viewseg [data-view="rack"]').click(); await expect(page.locator('#mstyle')).toHaveCount(1);
  const r=await page.evaluate(()=>{const v=window.VB;v.S.shop=['fx1'];v.wireRef(v.LABS.xf.exps.xf_oc.ref);
    v.addWire('X1A','P4');v.addWire('X1C','P5');v.toggleBreaker();document.querySelectorAll('#mbtn button')[0]?.click();
    v.S.variac=v.S.variacT=0.5;for(let i=0;i<20;i++)v.simStep(1/180);return {fuse:!!v.S.fuse.fx1A,on:v.S.breaker,last:v.S.lastFault?.kind};});
  expect(r.last).toBeTruthy();
});
