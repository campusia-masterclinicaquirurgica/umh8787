/* ══ umh8787 · los ocho simuladores. Dibujos en SVG a mano; los cálculos salen de src/nucleo.js ══ */
const SIM = {};
const CL = {rojo: '#BD2A34', rosa: '#E7A9AD', azul: '#1D6A9C', verde: '#2B7157', ambar: '#A66A00', gris: '#5F5759', tinta: '#1F1B1C', claro: '#E9E2E1', morado: '#6A4C93'};
const r1 = v => Math.round(v * 10) / 10;
const esc1 = (lo, hi, a, b) => v => a + (v - lo) / (hi - lo) * (b - a);
const dec = (v, d = 2) => isFinite(v) ? v.toLocaleString(locale(), {minimumFractionDigits: d, maximumFractionDigits: d}) : '∞';
const por = (v, d = 1) => dec(v * 100, d) + ' %';
const pval = p => p < 0.001 ? '< ' + dec(0.001, 3) : dec(p, 3);
const lectura = pares => `<div class="fa-read">${pares.map(([k, v]) => `<div><small>${esc(k)}</small><b>${v}</b></div>`).join('')}</div>`;
const sl = (id, k, v, min, max, step, lbl, unidad = '') => `<label>${esc(lbl)} <output id="o-${id}-${k}">${fmtN(v)} ${unidad}</output><input type="range" data-k="${k}" min="${min}" max="${max}" step="${step}" value="${v}" aria-label="${esc(lbl)}"></label>`;
const segB = (k, ops, val, et = '') => `<div class="seg" role="group"${et ? ` aria-label="${esc(et)}"` : ''}>${ops.map(([v, txt]) => `<button type="button" data-k="${k}" data-v="${v}" aria-pressed="${String(val) === String(v)}">${esc(txt)}</button>`).join('')}</div>`;
const svgT = (w, h, tit, dentro) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(tit)}"><title>${esc(tit)}</title>${dentro}</svg>`;
/* enlaza controles: los deslizadores repintan solo lo calculado; los botones, todo el simulador */
function enlaza(id, box, recalcula) {
  const Sm = lab(id).sim;
  box.querySelectorAll('input[type=range][data-k]').forEach(i => i.oninput = () => { Sm[i.dataset.k] = +i.value; recalcula(); experimento(id); });
  box.querySelectorAll('button[data-k][data-v]').forEach(b => b.onclick = () => { const {k, v} = b.dataset; Sm[k] = isNaN(+v) ? v : +v; experimento(id); pintaSim(id); const q = $('sim-' + id).querySelector(`[data-k="${k}"][data-v="${v}"]`); if (q) q.focus({preventScroll: true}); });
}
const salida = (id, k, v, u = '') => { const o = $('o-' + id + '-' + k); if (o) o.textContent = (typeof v === 'string' ? v : fmtN(v)) + (u ? ' ' + u : ''); };
const ini = (Sm, o) => { Object.keys(o).forEach(k => { if (Sm[k] === undefined) Sm[k] = o[k]; }); return Sm; };

const barra = (v, c, et) => `<div class="fa-bar" style="--c:${c}" role="img" aria-label="${esc(et + ': ' + por(v, 0))}"><span style="width:${Math.max(0.5, v * 100)}%"></span></div>`;
const sn = () => [[1, t('sí')], [0, t('no')]];
const fila = (Sm, et, k, ops) => `<div class="fa-ctl"><span>${esc(et)}</span>${segB(k, ops, Sm[k], et)}</div>`;
const big = (c, txt, id = '') => `<div class="fa-big" style="--c:${c}"${id ? ` id="${id}"` : ''} aria-live="polite">${esc(txt)}</div>`;

/* 1 · TI-RADS */
SIM.tirads = {pinta(box) {
  const T = LABS.tirads, Sm = ini(lab('tirads').sim, {comp: 'solido', eco: 'hipo', forma: 'ancho', margen: 'liso', macro: 0, periferico: 0, punteado: 0, cm: 1.2});
  const n = {comp: Sm.comp, eco: Sm.eco, forma: Sm.forma, margen: Sm.margen, focos: ['macro', 'periferico', 'punteado'].filter(f => Sm[f])}, p = tiradsPuntos(n), tr = trDe(p);
  const opc = k => Object.keys(T[k]).map(x => [x, cap(L(T[k][x])) + ' · ' + TIR_PUNTOS[k][x]]);
  box.innerHTML = `<h3>${ico('target')} ${esc(t('Describe el nódulo'))}</h3>${fila(Sm, t('Composición'), 'comp', opc('comp'))}${fila(Sm, t('Ecogenicidad'), 'eco', opc('eco'))}${fila(Sm, t('Forma'), 'forma', opc('forma'))}${fila(Sm, t('Margen'), 'margen', opc('margen'))}
    ${['macro', 'periferico', 'punteado'].map(f => fila(Sm, cap(L(T.focos[f])) + ' · ' + TIR_PUNTOS.focos[f], f, sn())).join('')}
    ${big(tr >= 5 ? CL.rojo : tr === 4 ? '#865300' : CL.verde, t('{0} puntos', p) + ' · ' + L(T.tr[tr]))}<div class="fa-ctl">${sl('tirads', 'cm', Sm.cm, 0.2, 4, 0.1, t('Tamaño mayor'), 'cm')}</div><div id="tr-out" aria-live="polite"></div>`;
  const pinta = () => { const k = conductaTR(tr, Sm.cm); $('tr-out').innerHTML = `<div class="fa-fb ${k === 'paaf' ? 'no' : 'ok'}"><b>${esc(L(T.cond[k]))}</b>${TR_UMB[tr] ? ' · ' + esc(t('PAAF desde {0} cm; seguimiento desde {1} cm', dec(TR_UMB[tr][0], 1), dec(TR_UMB[tr][1], 1))) : ''}</div>`; };
  enlaza('tirads', box, () => { salida('tirads', 'cm', Sm.cm, 'cm'); pinta(); }); pinta();
}};

/* 2 · Bethesda */
SIM.bethesda = {pinta(box) {
  const B = LABS.bethesda, Sm = ini(lab('bethesda').sim, {c: 'IV'}), W = 460, H = 150, X = i => 28 + i * 72, Y = esc1(0, 100, H - 22, 12);
  const dib = BETH.map((c, i) => `<rect x="${X(i)}" y="${Y(ROM_BETH[c])}" width="52" height="${Y(0) - Y(ROM_BETH[c])}" fill="${c === Sm.c ? CL.azul : CL.claro}"/><text x="${X(i) + 26}" y="${Y(ROM_BETH[c]) - 4}" font-size="12" text-anchor="middle" fill="${CL.tinta}">${ROM_BETH[c]} %</text><text x="${X(i) + 26}" y="${H - 6}" font-size="11" text-anchor="middle" fill="${CL.gris}">${c}</text>`).join('');
  box.innerHTML = `<h3>${ico('layers')} ${esc(t('Categoría de la citología'))}</h3>${fila(Sm, t('Bethesda'), 'c', BETH.map(c => [c, c]))}<p><b>${esc(L(B.cat[Sm.c]))}</b></p>
    <div class="fa-fig">${svgT(W, H, t('Riesgo medio de malignidad por categoría'), dib)}</div>${big(ROM_BETH[Sm.c] >= 70 ? CL.rojo : ROM_BETH[Sm.c] >= 20 ? '#865300' : CL.verde, t('Riesgo de malignidad: {0} %', ROM_BETH[Sm.c]))}
    <div class="fa-fb ok">${esc(L(B.cond[conductaBeth(Sm.c)]))}</div><p class="help">${esc(t('Riesgos medios del sistema Bethesda 2023; cada centro debería conocer los suyos.'))}</p>`;
  enlaza('bethesda', box, () => {});
}};

/* 3 · hiperparatiroidismo */
SIM.paratiroides = {pinta(box) {
  const P = LABS.paratiroides, Sm = ini(lab('paratiroides').sim, {sintomas: 0, sexo: 'm', edad: 62, caExceso: 0.6, tscore: -2, fractura: 0, fg: 75, caOrina: 200, litiasis: 0});
  box.innerHTML = `<h3>${ico('scale')} ${esc(t('Paciente con hiperparatiroidismo primario'))}</h3>${fila(Sm, t('Síntomas'), 'sintomas', sn())}${fila(Sm, t('Sexo'), 'sexo', [['m', L(P.sexo.m)], ['h', L(P.sexo.h)]])}
    <div class="fa-ctl">${sl('paratiroides', 'edad', Sm.edad, 20, 90, 1, t('Edad'), t('años'))}</div><div class="fa-ctl">${sl('paratiroides', 'caExceso', Sm.caExceso, 0, 3, 0.1, t('Calcio por encima del límite superior'), 'mg/dL')}</div>
    <div class="fa-ctl">${sl('paratiroides', 'tscore', Sm.tscore, -4, 1, 0.1, t('T-score más bajo'))}</div>${fila(Sm, t('Fractura vertebral'), 'fractura', sn())}
    <div class="fa-ctl">${sl('paratiroides', 'fg', Sm.fg, 15, 120, 1, t('Filtrado glomerular'), 'mL/min')}</div><div class="fa-ctl">${sl('paratiroides', 'caOrina', Sm.caOrina, 50, 500, 10, t('Calciuria'), 'mg/24 h')}</div>${fila(Sm, t('Litiasis o nefrocalcinosis'), 'litiasis', sn())}<div id="pt-out" aria-live="polite"></div>`;
  const pinta = () => { const r = indicaParat({...Sm, sintomas: !!Sm.sintomas, fractura: !!Sm.fractura, litiasis: !!Sm.litiasis});
    $('pt-out').innerHTML = `${big(r.length ? CL.rojo : CL.verde, r.length ? t('Indicación de cirugía') : t('Sin indicación: vigilancia'))}${r.length ? `<ul class="fa-tareas">${r.map(k => `<li>${esc(cap(L(P.ind[k])))}</li>`).join('')}</ul>` : ''}`; };
  enlaza('paratiroides', box, () => { salida('paratiroides', 'edad', Sm.edad, t('años')); salida('paratiroides', 'caExceso', Sm.caExceso, 'mg/dL'); salida('paratiroides', 'tscore', Sm.tscore); salida('paratiroides', 'fg', Sm.fg, 'mL/min'); salida('paratiroides', 'caOrina', Sm.caOrina, 'mg/24 h'); pinta(); }); pinta();
}};

/* 4 · síndromes hereditarios */
SIM.men = {pinta(box) {
  const M = LABS.men, Sm = ini(lab('men').sim, {pth: 1, hipofisis: 0, pnet: 0, medular: 0, feo: 0, neuromas: 0, marfanoide: 0, hemangio: 0, renal: 0});
  const s = sindromes(Sm);
  box.innerHTML = `<h3>${ico('users')} ${esc(t('Tumores y rasgos del paciente o su familia'))}</h3>${RASGOS.map(k => fila(Sm, cap(L(M.rasgo[k])), k, sn())).join('')}
    ${s.length ? s.map(k => big(CL.morado, L(M.sind[k]) + ' · ' + L(M.gen[GEN_SIND[k]]))).join('') : `<div class="fa-fb ok">${esc(L(M.ninguno))}</div>`}
    ${s.some(k => k === 'men2a' || k === 'men2b') ? `<p class="help">${esc(t('Antes de operar el tiroides, descarta un feocromocitoma.'))}</p>` : ''}<p class="help">${esc(t('Criterios clínicos simplificados para aprender; el diagnóstico definitivo es genético.'))}</p>`;
  enlaza('men', box, () => {});
}};

/* 5 · grado de los tumores neuroendocrinos */
SIM.net = {pinta(box) {
  const N = LABS.net, Sm = ini(lab('net').sim, {ki: 2, mit: 5});
  box.innerHTML = `<h3>${ico('chart')} ${esc(t('Ki-67 y mitosis'))}</h3><div class="fa-ctl">${sl('net', 'ki', Sm.ki, 0, 60, 0.5, t('Ki-67'), '%')}</div><div class="fa-ctl">${sl('net', 'mit', Sm.mit, 0, 40, 1, t('Mitosis por 2 mm²'))}</div><div id="ne-out" aria-live="polite"></div>
    <p class="help">${esc(t('Solo para tumores bien diferenciados: un carcinoma neuroendocrino (pobremente diferenciado) se diagnostica por su morfología.'))}</p>`;
  const pinta = () => { const a = gradoKi(Sm.ki), b = gradoMit(Sm.mit), g = gradoNET(Sm.ki, Sm.mit);
    $('ne-out').innerHTML = `${lectura([[t('Grado por Ki-67'), 'G' + a], [t('Grado por mitosis'), 'G' + b]])}${big(g === 3 ? CL.rojo : g === 2 ? '#865300' : CL.verde, L(N.gradoD[g]))}`; };
  enlaza('net', box, () => { salida('net', 'ki', Sm.ki, '%'); salida('net', 'mit', Sm.mit); pinta(); }); pinta();
}};

/* 6 · incidentaloma suprarrenal */
SIM.suprarrenal = {pinta(box) {
  const S0 = LABS.suprarrenal, Sm = ini(lab('suprarrenal').sim, {hu: 25, tam: 3, homogenea: 1, e: 110, d: 50, cort: 1.2});
  box.innerHTML = `<h3>${ico('help')} ${esc(t('TC suprarrenal'))}</h3><div class="fa-ctl">${sl('suprarrenal', 'hu', Sm.hu, -20, 60, 1, t('UH sin contraste'))}</div><div class="fa-ctl">${sl('suprarrenal', 'tam', Sm.tam, 0.5, 10, 0.1, t('Tamaño'), 'cm')}</div>${fila(Sm, t('Aspecto'), 'homogenea', [[1, L(S0.hom.si)], [0, L(S0.hom.no)]])}
    <div id="sr-tac" aria-live="polite"></div><h3>${ico('layers')} ${esc(t('Lavado de contraste'))}</h3><div class="fa-ctl">${sl('suprarrenal', 'e', Sm.e, 30, 200, 1, t('UH en fase portal'))}</div><div class="fa-ctl">${sl('suprarrenal', 'd', Sm.d, 0, 200, 1, t('UH a los 15 minutos'))}</div><div id="sr-lav"></div>
    <h3>${ico('scale')} ${esc(t('Cortisol tras 1 mg de dexametasona'))}</h3><div class="fa-ctl">${sl('suprarrenal', 'cort', Sm.cort, 0.5, 10, 0.1, t('Cortisol'), 'µg/dL')}</div><div id="sr-cort" aria-live="polite"></div>
    <p class="help">${esc(t('Además, metanefrinas en plasma u orina en todos los pacientes (ESE 2023).'))}</p>`;
  const pinta = () => { const v = tacSuprarrenal({hu: Sm.hu, tam: Sm.tam, homogenea: !!Sm.homogenea}), Lv = lavado(Sm.hu, Sm.e, Sm.d), ok = Sm.e > Sm.hu && Sm.d <= Sm.e;
    $('sr-tac').innerHTML = big(v === 'benigno' ? CL.verde : v === 'cirugia' ? CL.rojo : '#865300', L(S0.res[v]));
    $('sr-lav').innerHTML = ok ? `${lectura([[t('Lavado absoluto'), dec(Lv.abs, 0) + ' %'], [t('Lavado relativo'), dec(Lv.rel, 0) + ' %']])}<p class="help">${esc(lavadoAdenoma(Lv) ? t('Lavado de adenoma (absoluto ≥ 60 % o relativo ≥ 40 %), según el criterio clásico.') : t('Lavado bajo: no orienta a adenoma.'))}</p>` : `<p class="help">${esc(t('La fase portal debe superar a la basal y la tardía no puede superarla.'))}</p>`;
    $('sr-cort').innerHTML = `<div class="fa-fb ${Sm.cort <= 1.8 ? 'ok' : 'no'}">${esc(L(S0.cort[cortisolDex(Sm.cort)]))}</div>`; };
  enlaza('suprarrenal', box, () => { ['hu', 'e', 'd'].forEach(k => salida('suprarrenal', k, Sm[k])); salida('suprarrenal', 'tam', Sm.tam, 'cm'); salida('suprarrenal', 'cort', Sm.cort, 'µg/dL'); pinta(); }); pinta();
}};

/* 7 · BI-RADS */
SIM.birads = {pinta(box) {
  const B = LABS.birads, Sm = ini(lab('birads').sim, {c: 3});
  box.innerHTML = `<h3>${ico('route')} ${esc(t('Categoría BI-RADS'))}</h3>${fila(Sm, t('BI-RADS'), 'c', BIRADS.map(c => [c, String(c)]))}<p><b>${esc(L(B.cat[Sm.c]))}</b></p>
    ${lectura([[t('Probabilidad de malignidad'), esc(L(B.prob[Sm.c]))]])}${big(Sm.c >= 4 ? CL.rojo : Sm.c === 3 ? '#865300' : Sm.c === 0 ? CL.azul : CL.verde, L(B.cond[conductaBirads(Sm.c)]))}
    <p class="help">${esc(t('La categoría 4 se subdivide en 4A, 4B y 4C según la sospecha; todas llevan a biopsia.'))}</p>`;
  enlaza('birads', box, () => {});
}};

/* 8 · subtipos de mama */
SIM.subtipos = {pinta(box) {
  const M = LABS.subtipos, Sm = ini(lab('subtipos').sim, {re: 90, rp: 60, her2: 0, ish: 0, ki: 10});
  box.innerHTML = `<h3>${ico('layers')} ${esc(t('Biomarcadores del tumor'))}</h3><div class="fa-ctl">${sl('subtipos', 're', Sm.re, 0, 100, 1, t('Receptores de estrógeno'), '%')}</div><div class="fa-ctl">${sl('subtipos', 'rp', Sm.rp, 0, 100, 1, t('Receptores de progesterona'), '%')}</div>
    ${fila(Sm, t('HER2 (inmunohistoquímica)'), 'her2', [[0, '0'], [1, '1+'], [2, '2+'], [3, '3+']])}${Sm.her2 === 2 ? fila(Sm, t('ISH amplificada'), 'ish', sn()) : ''}
    <div class="fa-ctl">${sl('subtipos', 'ki', Sm.ki, 0, 90, 1, t('Ki-67'), '%')}</div><div id="sb-out" aria-live="polite"></div><p class="help">${esc(t('Subtipos subrogados del consenso de St. Gallen 2013 (Ki-67 alto ≥ 20 %, RP bajo < 20 %); la decisión de tratamiento es del comité.'))}</p>`;
  const pinta = () => { const k = subtipo({...Sm, ish: !!Sm.ish}), lw = !her2Pos(Sm.her2, !!Sm.ish) && her2Low(Sm.her2, !!Sm.ish);
    $('sb-out').innerHTML = `${big(k === 'tn' ? CL.rojo : k.includes('her2') || k === 'her2' ? CL.morado : CL.azul, L(M.sub[k]))}<div class="fa-fb ok">${esc(L(M.abre[k]))}</div>${lw ? `<p class="help">${esc(L(M.h2.low))}</p>` : ''}`; };
  enlaza('subtipos', box, () => { ['re', 'rp', 'ki'].forEach(k => salida('subtipos', k, Sm[k], '%')); pinta(); }); pinta();
}};
