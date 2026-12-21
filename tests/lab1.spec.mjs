import { test, expect } from '@playwright/test';

async function open(page) {
  await page.addInitScript(() => { const n=Number(window.name);Math.random=()=>n>0?(n-0.5)/24:0.01; });
  await page.route(/https:\/\/fonts\.(googleapis|gstatic)\.com\//, r => r.abort());
  await page.goto('./');
  await page.waitForFunction(() => window.VB?.S.R);
}

test('manual supply choices, 120:120 V windings and current-coil short are enforced', async ({ page }) => {
  await open(page);
  const result = await page.evaluate(() => {
    const v = window.VB;
    return ['xf_oc', 'xf_sc', 'xf_r', 'xf_rl'].map(exp => {
      v.go('xf', exp);
      const wires = v.LABS.xf.exps[exp].ref.map(([a,b]) => ({a,b}));
      const short = exp === 'xf_sc';
      const wrong = wires.map(w => w.a === 'T2' ? {a:w.a,b:short?'P5':'PN'} : w);
      return { exp, correct:v.check(wires).ok, wrong:v.check(wrong).ok,
        return:wires.find(w=>w.a==='T2').b,
        unused:wires.every(w=>!['T3','T4'].includes(w.a)&&!['T3','T4'].includes(w.b)),
        secondaryShort:!short||wires.some(w=>w.a==='W2im'&&w.b==='T6') };
    });
  });
  for (const r of result) {
    expect(r.correct).toBe(true); expect(r.wrong).toBe(false);
    expect(r.return).toBe(r.exp === 'xf_sc' ? 'PN' : 'P5');
    expect(r.unused).toBe(true); expect(r.secondaryShort).toBe(true);
  }
});

test('OC and SC teaching-model ranges hold for every virtual transformer', async ({ page }) => {
  await open(page);
  expect(await page.evaluate(()=>window.VB.version)).toBe('6.1.0');
  const identities=[];
  for (const bench of Array.from({length:24},(_,i)=>i+1)) {
    await page.evaluate(n => { window.name=String(n); },bench);
    await page.reload(); await page.waitForFunction(()=>window.VB?.S.R);
    const points=await page.evaluate(()=>{
      const v=window.VB;
      const point=(exp,get,target)=>{
        v.go('xf',exp);v.wireRef(v.LABS.xf.exps[exp].ref);v.toggleBreaker();
        let lo=0,hi=0.4;if(exp==='xf_oc')hi=0.8;
        for(let i=0;i<28;i++){
          v.S.variac=v.S.variacT=(lo+hi)/2;v.simStep(0);
          if(get(v.S.R)<target)lo=v.S.variac;else hi=v.S.variac;
        }
        return {V1:v.S.R.w.w1.V,I1:v.S.R.w.w1.I,P1:v.S.R.w.w1.P,V2:v.S.R.w.w2.V,on:v.S.breaker};
      };
      return {identity:v.XFP.R1,oc:point('xf_oc',r=>r.w.w1.V,120),sc:point('xf_sc',r=>r.w.w2.I,4)};
    });
    identities.push(points.identity);
    expect(points.oc.on).toBe(true); expect(points.sc.on).toBe(true);
    expect(points.oc.I1).toBeGreaterThan(0.10); expect(points.oc.I1).toBeLessThan(0.16);
    expect(points.oc.P1).toBeGreaterThan(7); expect(points.oc.P1).toBeLessThan(10);
    expect(points.oc.V2).toBeGreaterThan(119); expect(points.oc.V2).toBeLessThan(121);
    expect(points.sc.V1).toBeGreaterThan(18); expect(points.sc.V1).toBeLessThan(22);
    expect(points.sc.P1).toBeGreaterThan(18); expect(points.sc.P1).toBeLessThan(24);
  }
  expect(new Set(identities).size).toBe(24);
});

test('equivalent circuit and independent phasor/loss predictions reject invalid measurements', async ({ page }) => {
  await open(page);
  const r=await page.evaluate(()=>{
    const v=window.VB;
    // Synthetic analytical fixture: Rc=1800, Xm=1100, Req=1.3, Xeq=4.8.
    const records=[{test:'Open-circuit',V1:120,I1:Math.hypot(120/1800,120/1100),P1:8,V2:120,I2:0},
      {test:'Short-circuit',V1:4*Math.hypot(1.3,4.8),I1:4,P1:16*1.3,V2:0,I2:4}];
    const e=v.xfEquivalent(records),u=v.xfPredict(e.p,4,1),l=v.xfPredict(e.p,4,Math.SQRT1_2),s=v.xfSweep(e.p);
    const bad=v.xfEquivalent([{...records[0],I1:0},records[1]]);
    const low=v.xfEquivalent([{...records[0],V1:60},records[1]]);
    return {p:e.p,u,l,s,bad:bad.need,low:low.need};
  });
  expect(r.p.Rc).toBeCloseTo(1800,8); expect(r.p.Xm).toBeCloseTo(1100,8);
  expect(r.p.Req).toBeCloseTo(1.3,8); expect(r.p.Xeq).toBeCloseTo(4.8,8);
  expect(r.u.eff).toBeCloseTo(480/(480+8+20.8),10);
  expect(r.u.reg).toBeCloseTo(100*(Math.hypot(125.2,19.2)-120)/120,10);
  expect(r.l.eff).toBeLessThan(r.u.eff); expect(r.l.reg).toBeGreaterThan(r.u.reg);
  expect(r.s).toHaveLength(12); expect(r.s[0].I).toBe(0); expect(r.s[0].eff).toBe(0);
  expect(r.s.at(-1).I).toBeCloseTo(4.4,10); expect(r.s.every(p=>p.Pc===8)).toBe(true);
  expect(r.bad.length).toBeGreaterThan(0); expect(r.low.length).toBeGreaterThan(0);
});

test('bank switches 60 and 120 ohm on R and L give 0.707 lagging near rated current', async ({ page }) => {
  await open(page);
  const r=await page.evaluate(()=>{
    const v=window.VB;v.go('xf','xf_rl');v.wireRef(v.LABS.xf.exps.xf_rl.ref);v.toggleBreaker();v.S.sw.A=[0,1,1,0,0];v.S.sw.L=[0,1,1,0,0];
    let lo=0.5,hi=0.8;
    for(let i=0;i<30;i++){v.S.variac=v.S.variacT=(lo+hi)/2;v.simStep(0);if(v.S.R.w.w2.V<120)lo=v.S.variac;else hi=v.S.variac;}
    return {I:v.S.R.w.w2.I,pf:v.S.R.w.w2.P/(v.S.R.w.w2.V*v.S.R.w.w2.I),on:v.S.breaker};
  });
  expect(r.on).toBe(true); expect(r.I).toBeCloseTo(3*Math.SQRT2,2); expect(r.pf).toBeCloseTo(Math.SQRT1_2,3);
  await expect(page.locator('#xtrim')).toHaveCount(0); // no such control exists on the bench
});

test('Lab 1 shows its own equipment, with the transformer panel under Variable Inductance', async ({ page }) => {
  await open(page);
  await page.locator('#labtabs [data-v="xf"]').click();
  await expect(page.locator('#bench .mod:not([aria-hidden])')).toHaveCount(7);
  const box=async id=>page.locator(`#m-${id} > rect`).first().boundingBox();
  for (const view of ['setup','rack']) {
    await page.locator(`#viewseg [data-view="${view}"]`).click();
    const [ind,vr,xf]=[await box('ind'),await box('vrA'),await box('xf')];
    expect(ind.x).toBeLessThan(vr.x); expect(Math.abs(ind.y-vr.y)).toBeLessThan(1);
    expect(Math.abs(xf.x-ind.x)).toBeLessThan(1); expect(xf.y).toBeGreaterThan(ind.y+ind.height-1); // same column, next row
  }
  await expect(page.locator('#m-acam')).toBeVisible();
  await page.locator('#labtabs [data-v="im"]').click();
  await expect(page.locator('#viewseg')).toBeHidden(); await expect(page.locator('#m-xf')).toHaveCount(0);
});

test('all nine transformer terminals exist and the taps give their nameplate voltages', async ({ page }) => {
  await open(page);
  const r=await page.evaluate(()=>{
    const v=window.VB,out={};
    for(const [a,b] of [['T5','T6'],['T5','T9'],['T9','T6'],['T3','T7'],['T7','T8'],['T8','T4'],['T3','T4']]){
      v.go('xf','xf_oc');v.wireRef(v.LABS.xf.exps.xf_oc.ref);v.addWire('DV',a);v.addWire('DC',b);v.S.breaker=true;
      v.S.variac=v.S.variacT=120/208;v.simStep(0);out[a+b]=v.S.R.flkV/v.S.R.w.w1.V*120;
    }
    v.go('xf','xf_oc');v.addWire('T9','W2ip');
    return {out,jacks:Object.keys(v.JK).filter(j=>/^T\d$/.test(j)).length,bad:[...v.S.bad.values()].map(b=>b.cat)};
  });
  expect(r.jacks).toBe(9);
  for(const [k,V] of Object.entries({T5T6:120,T5T9:60,T9T6:60,T3T7:104,T7T8:76,T8T4:28,T3T4:208})) expect(Math.abs(r.out[k]-V)).toBeLessThan(1);
  expect(r.bad).toEqual(['unused']); // a tap is not part of any Lab 1 test, and the student is told so
});

test('pointer wiring works in both Lab 1 views and leads survive the switch', async ({ page }) => {
  await open(page);
  await page.locator('#labtabs [data-v="xf"]').click(); await page.locator('#modes [data-m="practice"]').click();
  const tap=async j=>{const b=await page.locator('#j-'+j+' .sock').boundingBox();await page.mouse.click(b.x+b.width/2,b.y+b.height/2);};
  await tap('W1im'); await tap('T1');
  await page.locator('#viewseg [data-view="rack"]').click();
  await tap('W1vm'); await tap('T2');
  expect(await page.evaluate(()=>window.VB.S.wires.map(w=>w.a+'-'+w.b))).toEqual(['W1im-T1','W1vm-T2']);
  await tap('AA0'); await tap('T3'); // a panel Lab 1 does not use
  await page.locator('#viewseg [data-view="setup"]').click();
  await expect(page.locator('#viewseg [data-view="rack"]')).toHaveAttribute('aria-pressed','true');
  await page.evaluate(()=>{const v=window.VB;v.removeWire(v.S.wires.at(-1).id);});
  await page.locator('#viewseg [data-view="setup"]').click();
  await expect(page.locator('#m-acam')).toHaveCount(0);
  await expect(page.locator('#cords .cord')).toHaveCount(2);
  const gap=await page.evaluate(()=>{const c=document.querySelector('#cords .cord .plug'),k=window.VB.JK.W1im;return Math.hypot(c.getAttribute('cx')-k.x,c.getAttribute('cy')-k.y);});
  expect(gap).toBeLessThan(1);
});

test('power meters show the solver readings and load controls appear only when needed', async ({ page }) => {
  await open(page);
  await page.locator('#labtabs [data-v="xf"]').click();
  await expect(page.locator('#deck .lbox')).toHaveCount(0);
  await page.locator('#exptabs [data-v="xf_r"]').click(); await expect(page.locator('#deck .lbox')).toHaveCount(1);
  await page.locator('#exptabs [data-v="xf_rl"]').click(); await expect(page.locator('#deck .lbox')).toHaveCount(2);
  await page.evaluate(()=>{const v=window.VB;v.go('xf','xf_oc');v.wireRef(v.LABS.xf.exps.xf_oc.ref);v.toggleBreaker();v.S.variac=v.S.variacT=0.58;});
  await page.waitForTimeout(500);
  const r=await page.evaluate(()=>({m:window.VB.S.R.w.w1,V:document.getElementById('pmv-w1').textContent,I:document.getElementById('pmi-w1').textContent,u:document.getElementById('pmiu-w1').textContent}));
  expect(Number(r.V)).toBeCloseTo(r.m.V,1); expect(r.u).toBe('mA'); expect(Number(r.I)).toBeCloseTo(r.m.I*1000,1);
});

test('UI preserves OC/SC measurements, pairs unloading and renders predictions/loss curves', async ({ page }) => {
  await open(page);
  await page.locator('#labtabs [data-v="xf"]').click();
  await page.locator('#modes [data-m="practice"]').click();
  for (const exp of ['xf_oc','xf_sc','xf_r','xf_rl']) {
    await page.locator(`#exptabs [data-v="${exp}"]`).click();
    await page.locator('#clear').click();
    await page.evaluate(exp=>{
      const v=window.VB;v.wireRef(v.LABS.xf.exps[exp].ref);v.toggleBreaker();
      if(exp==='xf_r')v.S.sw.A=[0,0,0,0,1];
      if(exp==='xf_rl'){v.S.sw.A=[0,1,1,0,0];v.S.sw.L=[0,1,1,0,0];}
      const read=r=>exp==='xf_sc'?r.w.w2.I:exp==='xf_oc'?r.w.w1.V:r.w.w2.V;
      const target=exp==='xf_sc'?4:120;let lo=0,hi=exp==='xf_sc'?0.4:0.9;
      for(let i=0;i<30;i++){v.S.variac=v.S.variacT=(lo+hi)/2;v.simStep(0);if(read(v.S.R)<target)lo=v.S.variac;else hi=v.S.variac;}
    },exp);
    await page.locator('#rec').click();
    if(exp==='xf_r'||exp==='xf_rl'){
      await page.evaluate(()=>{const v=window.VB;v.S.sw.A.fill(0);v.S.sw.L.fill(0);v.simStep(0);});
      await page.locator('#rec').click();
    }
    await page.evaluate(()=>{if(window.VB.S.breaker)window.VB.toggleBreaker();});
  }
  const r=await page.evaluate(()=>({records:window.VB.S.records.length,eq:window.VB.UI.xf.eqc(),reg:window.VB.xfRegulation(window.VB.S.records)}));
  expect(r.records).toBe(6); expect(r.eq.p).toBeTruthy(); expect(r.reg).toHaveLength(2);
  expect(r.reg[0].reg).toBeGreaterThan(3); expect(r.reg[1].reg).toBeGreaterThan(r.reg[0].reg);
  await page.locator('[data-t="data"]').click();
  await expect(page.locator('#p-data')).toContainText('Approximate circuit predictions');
  await page.locator('[data-py="loss"]').click();
  await expect(page.locator('#p-data svg[aria-label="Core and copper losses"]')).toHaveCount(1);
  await expect(page.locator('#p-data')).toContainText('Core loss (rated OC)');
  await expect(page.locator('#p-data')).toContainText('Scope tab');
});

test('regulation refuses re-adjusted supply and non-rated pairs', async ({ page }) => {
  await open(page);
  const r=await page.evaluate(()=>{
    const v=window.VB,fl={test:'R load',stage:'Loaded',I2:4,V2:120,setting:0.62},nl={test:'R load',stage:'After unloading',I2:0,V2:127,setting:0.62};
    return {good:v.xfRegulation([fl,nl]),changed:v.xfRegulation([fl,{...nl,setting:0.60}]),light:v.xfRegulation([{...fl,I2:2},nl])};
  });
  expect(r.good[0].reg).toBeCloseTo(100*7/120,10); expect(r.changed).toHaveLength(0); expect(r.light).toHaveLength(0);
});
