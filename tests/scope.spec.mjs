import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';

async function openScope(page, exp='xf_oc') {
  await page.addInitScript(()=>{ Math.random=()=>0.01; });
  await page.route(/fonts\.(googleapis|gstatic)\.com/,r=>r.abort());
  await page.goto('./');await page.waitForFunction(()=>window.VB?.S.R);
  await page.evaluate(exp=>{const v=window.VB;v.go('xf',exp,'practice');v.wireRef(v.LABS.xf.exps[exp].ref);},exp);
  await page.locator('#scope-tab').click();
}

test('nonlinear scope preserves RMS/power and produces only odd, voltage-dependent harmonics', async ({page})=>{
  await openScope(page);
  const r=await page.evaluate(()=>{
    const v=window.VB;
    function run(V,I,P,coreV,nonlinear=true){
      const m=v.xfScopeModel({v:{re:V,im:0},i:{re:P/V,im:-Math.sqrt(I*I-(P/V)**2)},coreV,Xm:1100,nonlinear});
      const N=4096,ys=Array.from({length:N},(_,n)=>v.xfScopeAt(m,n/(N*60)));
      const mean=f=>ys.reduce((s,p,n)=>s+f(p,n),0)/N;
      const harmonic=k=>2*Math.hypot(mean((p,n)=>p.i*Math.sin(2*Math.PI*k*n/N)),mean((p,n)=>p.i*Math.cos(2*Math.PI*k*n/N)));
      return {vrms:Math.sqrt(mean(p=>p.v*p.v)),irms:Math.sqrt(mean(p=>p.i*p.i)),power:mean(p=>p.v*p.i),dc:mean(p=>p.i),
        thd:m.thd,crest:m.crest,h2:harmonic(2),h3:harmonic(3),h4:harmonic(4),
        symmetry:Math.max(...ys.slice(0,N/2).map((p,n)=>Math.abs(p.i+ys[n+N/2].i)))};
    }
    return {oc:run(120,0.13,8,120),low:run(60,0.065,2,60),sc:run(20,4,21,20),secondary:run(120,4,480,120,false)};
  });
  for(const [key,V,I,P] of [['oc',120,0.13,8],['low',60,0.065,2],['sc',20,4,21],['secondary',120,4,480]]){
    expect(r[key].vrms).toBeCloseTo(V,8);expect(r[key].irms).toBeCloseTo(I,8);expect(r[key].power).toBeCloseTo(P,8);
    expect(Math.abs(r[key].dc)).toBeLessThan(1e-10);expect(r[key].symmetry).toBeLessThan(1e-10);
    expect(r[key].h2).toBeLessThan(1e-10);expect(r[key].h4).toBeLessThan(1e-10);
  }
  expect(r.oc.thd).toBeGreaterThan(15);expect(r.oc.h3).toBeGreaterThan(0.02);expect(r.oc.crest).toBeGreaterThan(1.7);
  expect(r.low.thd).toBeLessThan(r.oc.thd/5);expect(r.sc.thd).toBeLessThan(0.1);
  expect(r.secondary.thd).toBe(0);expect(r.secondary.crest).toBeCloseTo(Math.SQRT2,4);
});

test('live OC and SC scope inputs match actual meters and change with the supply',async({page})=>{
  await openScope(page);
  const r=await page.evaluate(()=>{
    const v=window.VB,out=[];
    for(const exp of ['xf_oc','xf_sc']){
      v.go('xf',exp);v.wireRef(v.LABS.xf.exps[exp].ref);v.toggleBreaker();let lo=0,hi=exp==='xf_sc'?0.4:0.8;
      for(let n=0;n<30;n++){v.S.variac=v.S.variacT=(lo+hi)/2;v.simStep(0);const val=exp==='xf_oc'?v.S.R.w.w1.V:v.S.R.w.w2.I;if(val<(exp==='xf_oc'?120:4))lo=v.S.variac;else hi=v.S.variac;}
      const m=v.xfScopeModel(v.S.R.scope.primary);
      out.push({meter:v.S.R.w.w1,scope:{V:m.V,I:m.I,P:m.P,thd:m.thd,crest:m.crest}});
    }return out;
  });
  for(const p of r){expect(p.scope.V).toBeCloseTo(p.meter.V,8);expect(p.scope.I).toBeCloseTo(p.meter.I,8);expect(p.scope.P).toBeCloseTo(p.meter.P,8);}
  expect(r[0].scope.thd).toBeGreaterThan(15);expect(r[1].scope.thd).toBeLessThan(0.1);
  await expect(page.locator('#scope-trace svg')).toHaveCount(1);
});

test('Scope tab, freeze, probe choice, timebase, clipping and power-off state work',async({page})=>{
  await openScope(page);
  await page.evaluate(()=>{const v=window.VB;v.toggleBreaker();v.S.variac=v.S.variacT=0.58;v.simStep(0);});
  await expect(page.locator('#scope-status')).toContainText('RUN');
  await expect(page.locator('#scope-values')).not.toContainText('V RMS 0.00 V');
  await page.locator('#scope-freeze').click();const frozen=await page.locator('#scope-values').textContent();
  await expect(page.locator('#scope-probe')).toBeDisabled();
  await page.evaluate(()=>{window.VB.S.variac=window.VB.S.variacT=0.3;window.VB.simStep(0);});
  await page.locator('#scope-time').selectOption('1');
  await expect(page.locator('#scope-status')).toHaveText('FROZEN');
  expect(await page.locator('#scope-values').textContent()).toBe(frozen);
  await page.locator('#scope-freeze').click();await expect(page.locator('#scope-values')).not.toHaveText(frozen);
  await page.locator('#scope-probe').selectOption('secondary');
  await expect(page.locator('#scope-values')).toContainText('current THD 0.0%');
  await page.locator('#scope-vdiv').selectOption('5');await expect(page.locator('#scope-clipped')).toContainText('Trace clipped');
  await page.locator('#scope-vdiv').selectOption('0');await expect(page.locator('#scope-clipped')).toBeEmpty();
  await page.locator('#brk').click();await expect(page.locator('#scope-status')).toHaveText('POWER OFF');
  await expect(page.locator('#scope-values')).toContainText('I RMS 0.0000 A');
  await page.locator('#labtabs [data-v="im"]').click();await expect(page.locator('#scope-tab')).toBeHidden();await expect(page.locator('#p-task')).toBeVisible();
});

test('CSV and self-contained SVG waveform downloads work offline',async({page,context})=>{
  await openScope(page);
  await page.evaluate(()=>{const v=window.VB;v.toggleBreaker();v.S.variac=v.S.variacT=0.58;v.simStep(0);});
  await expect(page.locator('#scope-values')).not.toContainText('V RMS 0.00 V');
  await page.locator('#scope-freeze').click();await context.setOffline(true);
  for(const kind of ['csv','svg']){
    const waiting=page.waitForEvent('download');await page.locator('#scope-'+kind).click();const download=await waiting;
    expect(download.suggestedFilename()).toContain('6.1.0-xf_oc-primary.'+kind);
    const text=await readFile(await download.path(),'utf8');
    if(kind==='csv'){
      const rows=text.trim().split('\n');expect(rows[0]).toBe('t_ms,voltage_V,current_A');expect(rows).toHaveLength(1001);
      expect(rows.slice(1).every(r=>r.split(',').map(Number).every(Number.isFinite))).toBe(true);
      expect(Number(rows.at(-1).split(',')[0])).toBe(50);
    }else{expect(text).toContain('xmlns="http://www.w3.org/2000/svg"');expect(text).toContain('CH2: current');expect(text).not.toContain('var(--');}
  }
});
