/* ══ Núcleo de umh4391: lógica pura, sin DOM. Se prueba en tests/retos_test.cjs.
   Corpus de artículos FICTICIOS con descriptores MeSH reales, analizador de ecuaciones al estilo de PubMed, cienciometría y coherencia del proyecto,
   más el motor de aprendizaje común con umh617 (BKT, Leitner). ══ */

/* PRNG reproducible (mulberry32): misma semilla → mismos datos, mismos retos */
function prng(seed) {
  let a = seed >>> 0;
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let x = Math.imul(a ^ a >>> 15, 1 | a); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
}
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const redondea = (x, d = 2) => { const f = 10 ** d; return Math.round(x * f) / f; };

/* ── 1. Distribuciones: normal, t de Student y ji cuadrado (sin librerías; precisión ≈ 1e-12) ── */
const _LG = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
function lgamma(x) {
  if (x < 0.5) return Math.log(Math.PI / Math.abs(Math.sin(Math.PI * x))) - lgamma(1 - x);
  x -= 1; let a = _LG[0]; const t = x + 7.5; for (let i = 1; i < 9; i++) a += _LG[i] / (x + i);
  return 0.5 * Math.log(2 * Math.PI) + (x + 0.5) * Math.log(t) - t + Math.log(a);
}
function gammp(a, x) {                                   // gamma incompleta regularizada inferior P(a, x)
  if (x <= 0) return 0;
  const g = Math.exp(-x + a * Math.log(x) - lgamma(a));
  if (x < a + 1) { let ap = a, sum = 1 / a, del = sum; for (let n = 0; n < 1000; n++) { ap++; del *= x / ap; sum += del; if (Math.abs(del) < Math.abs(sum) * 1e-16) break; } return sum * g; }
  let b = x + 1 - a, c = 1e300, d = 1 / b, h = d;
  for (let i = 1; i < 1000; i++) { const an = -i * (i - a); b += 2; d = an * d + b; if (Math.abs(d) < 1e-300) d = 1e-300; c = b + an / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; const del = d * c; h *= del; if (Math.abs(del - 1) < 1e-16) break; }
  return 1 - g * h;
}
const erf = x => x < 0 ? -gammp(0.5, x * x) : gammp(0.5, x * x);
const normCdf = z => 0.5 * (1 + erf(z / Math.SQRT2));
function normInv(p) {                                    // bisección sobre normCdf
  if (!(p > 0 && p < 1)) return p <= 0 ? -Infinity : Infinity;
  let lo = -12, hi = 12; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (normCdf(m) < p) lo = m; else hi = m; } return (lo + hi) / 2;
}
function betacf(a, b, x) {
  const FP = 1e-300; let c = 1, d = 1 - (a + b) * x / (a + 1); if (Math.abs(d) < FP) d = FP; d = 1 / d; let h = d;
  for (let m = 1; m <= 500; m++) {
    const m2 = 2 * m; let aa = m * (b - m) * x / ((a - 1 + m2) * (a + m2));
    d = 1 + aa * d; if (Math.abs(d) < FP) d = FP; c = 1 + aa / c; if (Math.abs(c) < FP) c = FP; d = 1 / d; h *= d * c;
    aa = -(a + m) * (a + b + m) * x / ((a + m2) * (a + 1 + m2));
    d = 1 + aa * d; if (Math.abs(d) < FP) d = FP; c = 1 + aa / c; if (Math.abs(c) < FP) c = FP; d = 1 / d; const del = d * c; h *= del; if (Math.abs(del - 1) < 1e-16) break;
  }
  return h;
}
function betai(x, a, b) {                                // beta incompleta regularizada I_x(a, b)
  if (x <= 0) return 0; if (x >= 1) return 1;
  const bt = Math.exp(lgamma(a + b) - lgamma(a) - lgamma(b) + a * Math.log(x) + b * Math.log(1 - x));
  return x < (a + 1) / (a + b + 2) ? bt * betacf(a, b, x) / a : 1 - bt * betacf(b, a, 1 - x) / b;
}
const tCdf = (t, df) => { const p = 0.5 * betai(df / (df + t * t), df / 2, 0.5); return t > 0 ? 1 - p : p; };
const pT2 = (t, df) => betai(df / (df + t * t), df / 2, 0.5);        // p-valor bilateral
function tInv(p, df) { let lo = -1e5, hi = 1e5; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (tCdf(m, df) < p) lo = m; else hi = m; } return (lo + hi) / 2; }
const tCrit = (df, nivel = 0.95) => tInv(1 - (1 - nivel) / 2, df);
const chi2Cdf = (x, df) => gammp(df / 2, x / 2);

/* ── 2. Estadística descriptiva (cuantiles como el tipo 7 de R, que es el valor por defecto de quantile()) ── */
const suma = a => a.reduce((x, y) => x + y, 0);
const media = a => a.length ? suma(a) / a.length : NaN;
const varianza = a => { const m = media(a); return a.length > 1 ? suma(a.map(x => (x - m) ** 2)) / (a.length - 1) : NaN; };
const dt = a => Math.sqrt(varianza(a));
function cuantil(a, p) { const b = a.slice().sort((x, y) => x - y), h = (b.length - 1) * p, i = Math.floor(h); return b[i] + (h - i) * ((i + 1 < b.length ? b[i + 1] : b[i]) - b[i]); }
const mediana = a => cuantil(a, 0.5);
function normal(r) { let u = 0; while (u === 0) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()); }

/* ══ DOMINIO DE LA ASIGNATURA ══ */
const _el = (r, a) => a[Math.floor(r() * a.length)];

/* ── 1. Citología tiroidea: sistema Bethesda 2023 (Ali et al., 2023); riesgo medio de malignidad (%) por categoría ── */
const BETH = ['I', 'II', 'III', 'IV', 'V', 'VI'];
const ROM_BETH = {I: 13, II: 4, III: 22, IV: 30, V: 74, VI: 97};
const conductaBeth = c => ({I: 'repetir', II: 'seguir', III: 'repetirMol', IV: 'molLob', V: 'molCir', VI: 'cirugia'})[c];

/* ── 2. Ecografía tiroidea: ACR TI-RADS (Tessler et al., 2017); puntos y tamaño (cm) para punción o seguimiento ── */
const TIR_PUNTOS = {comp: {quistico: 0, espongiforme: 0, mixto: 1, solido: 2}, eco: {anecoico: 0, hiper: 1, hipo: 2, muyHipo: 3},
  forma: {ancho: 0, alto: 3}, margen: {liso: 0, malDef: 0, irregular: 2, extra: 3}, focos: {ninguno: 0, macro: 1, periferico: 2, punteado: 3}};
const tiradsPuntos = n => TIR_PUNTOS.comp[n.comp] + TIR_PUNTOS.eco[n.eco] + TIR_PUNTOS.forma[n.forma] + TIR_PUNTOS.margen[n.margen] + (n.focos || []).reduce((s, f) => s + TIR_PUNTOS.focos[f], 0);
const trDe = p => p <= 1 ? 1 : p === 2 ? 2 : p === 3 ? 3 : p <= 6 ? 4 : 5;
const TR_UMB = {3: [2.5, 1.5], 4: [1.5, 1.0], 5: [1.0, 0.5]};
const conductaTR = (tr, cm) => !TR_UMB[tr] ? 'nada' : cm >= TR_UMB[tr][0] ? 'paaf' : cm >= TR_UMB[tr][1] ? 'seguir' : 'nada';

/* ── 3. Hiperparatiroidismo primario asintomático: indicaciones de cirugía (quinto taller internacional; Bilezikian et al., 2022) ──
   caExceso: mg/dL por encima del límite superior · tscore: el más bajo · fg: mL/min/1,73 m² · caOrina: mg/24 h */
function indicaParat({sintomas = false, caExceso = 0.5, tscore = -1, fractura = false, fg = 80, caOrina = 200, sexo = 'm', litiasis = false, edad = 60}) {
  const r = [];
  if (sintomas) r.push('sintomas'); if (caExceso > 1) r.push('calcio'); if (tscore <= -2.5 || fractura) r.push('hueso');
  if (fg < 60) r.push('renal'); if (caOrina > (sexo === 'm' ? 250 : 300)) r.push('orina'); if (litiasis) r.push('litiasis'); if (edad < 50) r.push('edad');
  return r;
}

/* ── 4. Síndromes hereditarios: criterios clínicos simplificados (MEN1: dos de tres; MEN2A: dos de tres; MEN2B; VHL) ── */
const RASGOS = ['pth', 'hipofisis', 'pnet', 'medular', 'feo', 'neuromas', 'marfanoide', 'hemangio', 'renal'];
function sindromes(f) {
  const n = ks => ks.filter(k => f[k]).length, out = [];
  if (f.medular && (f.neuromas || f.marfanoide)) out.push('men2b');
  else if (n(['medular', 'feo', 'pth']) >= 2) out.push('men2a');
  if ((f.hemangio || f.renal) && n(['hemangio', 'renal', 'feo', 'pnet']) >= 2) out.push('vhl');
  if (n(['pth', 'hipofisis', 'pnet']) >= 2) out.push('men1');
  return out;
}
const GEN_SIND = {men1: 'MEN1', men2a: 'RET', men2b: 'RET', vhl: 'VHL'};

/* ── 5. Tumores neuroendocrinos pancreáticos bien diferenciados: grado OMS (Nagtegaal et al., 2020) por Ki-67 (%) y mitosis por 2 mm²; manda el más alto ── */
const gradoKi = k => k < 3 ? 1 : k <= 20 ? 2 : 3;
const gradoMit = m => m < 2 ? 1 : m <= 20 ? 2 : 3;
const gradoNET = (ki, mit) => Math.max(gradoKi(ki), gradoMit(mit));

/* ── 6. Incidentaloma suprarrenal (ESE, Fassnacht et al., 2023) y lavado de contraste ──
   hu: unidades Hounsfield sin contraste · tam: cm · cortisol tras 1 mg de dexametasona en µg/dL (≤ 1,8 normal; > 1,8 MACS sin signos de Cushing) */
function tacSuprarrenal({hu = 8, tam = 2.5, homogenea = true}) {
  if (homogenea && hu <= 10) return 'benigno';
  if (tam > 4 && (!homogenea || hu > 20)) return 'cirugia';
  return 'comite';
}
const cortisolDex = c => c <= 1.8 ? 'normal' : 'macs';
const lavado = (u, e, d) => ({abs: (e - d) / (e - u) * 100, rel: (e - d) / e * 100});
const lavadoAdenoma = L => L.abs >= 60 || L.rel >= 40;

/* ── 7. BI-RADS (ACR, 5.ª edición): probabilidad de malignidad y conducta ── */
const BIRADS = [0, 1, 2, 3, 4, 5, 6];
const conductaBirads = c => ['completar', 'cribado', 'cribado', 'corto', 'biopsia', 'biopsia', 'tratar'][c];

/* ── 8. Subtipos intrínsecos subrogados del cáncer de mama (St. Gallen 2013; Goldhirsch et al., 2013) ──
   re, rp, ki en %; her2: IHQ 0-3; ish: amplificado (solo cuenta con IHQ 2+). Ki-67 alto ≥ 20 %, RP bajo < 20 % */
const her2Pos = (ihq, ish) => ihq === 3 || (ihq === 2 && !!ish);
const her2Low = (ihq, ish) => ihq === 1 || (ihq === 2 && !ish);
function subtipo({re = 80, rp = 50, her2 = 0, ish = false, ki = 10}) {
  const rh = re >= 1 || rp >= 1, hp = her2Pos(her2, ish);
  if (!rh) return hp ? 'her2' : 'tn';
  if (hp) return 'lumBher2';
  return ki >= 20 || rp < 20 ? 'lumB' : 'lumA';
}

/* ── páginas estimadas de un texto (Word, 11 pt, una cara ≈ 500 palabras) ── */
const wcnt = s => (String(s || '').trim().match(/\S+/g) || []).length;
const caras = s => wcnt(s) / 500;
/* la pregunta del informe debe estar en forma de pregunta (criterio A del informe de búsqueda) */
const esPregunta = s => { const x = String(s || '').trim(); return /\?$/.test(x) && x.length >= 20; };


/* ── 14. Puntuación de los retos ──
   V/F: +1 acierto, −1 error, 0 sin responder. Opción múltiple con n opciones: +1, −1/(n−1), 0 (como los exámenes de opción múltiple con penalización).
   Emparejar: +1 / 0. «num» (respuesta numérica con tolerancia): +1 / 0. «pos»: +1 / 0. */
const nOpc = item => Array.isArray(item.opc) ? item.opc.length : item.opc && item.opc.es ? item.opc.es.length : 0;
function numOk(item, resp) {
  const v = typeof resp === 'number' ? resp : parseFloat(String(resp).replace(',', '.'));
  if (!isFinite(v)) return false;
  const tol = item.tolAbs !== undefined ? item.tolAbs : Math.abs(item.ok) * (item.tolRel !== undefined ? item.tolRel : 0.05);
  return Math.abs(v - item.ok) <= tol + 1e-9;
}
function puntuaItem(item, resp) {
  if (resp === null || resp === undefined || resp === '') return 0;
  if (item.tipo === 'vf') return resp === item.ok ? 1 : -1;
  if (item.tipo === 'om') return resp === item.ok ? 1 : -1 / (nOpc(item) - 1);
  if (item.tipo === 'emp') { const tot = item.pares.length, bien = item.pares.filter((p, i) => resp[i] === i).length; return bien === tot ? 1 : 0; }
  if (item.tipo === 'comp' || item.tipo === 'pos') return resp === item.ok ? 1 : 0;
  if (item.tipo === 'num') return numOk(item, resp) ? 1 : 0;
  return 0;
}
const esCorrecta = (item, resp) => puntuaItem(item, resp) === 1;

/* ── 15. Modelo de dominio por tema: BKT simplificado con olvido ──
   p = probabilidad de dominio. Acierto/fallo actualizan con deslizamiento (S) y adivinanza (G) del tipo de ítem; luego aprendizaje (T).
   Olvido: con el paso de los días p decae hacia el valor inicial (semivida de 14 días). */
const BKT = {p0: 0.2, T: 0.15, S: 0.1, semivida: 14};
const adivina = item => item.tipo === 'vf' ? 0.5 : item.tipo === 'om' ? 1 / nOpc(item) : item.tipo === 'pos' ? 1 / 8 : item.tipo === 'num' ? 0.02 : 0.1;
function bkt(p, ok, G) {
  const S = BKT.S, post = ok ? p * (1 - S) / (p * (1 - S) + (1 - p) * G) : p * S / (p * S + (1 - p) * (1 - G));
  return clamp(post + (1 - post) * BKT.T, 0.01, 0.99);
}
function conOlvido(p, dias) { if (!(dias > 0)) return p; const f = 0.5 ** (dias / BKT.semivida); return BKT.p0 + (p - BKT.p0) * f; }
/* dominio actual de cada tema a partir del historial de respuestas [{tema, ok, G, ts}] (ordenado por ts) */
function dominios(hist, temas, ahora = Date.now()) {
  const d = {}; temas.forEach(t => d[t] = {p: BKT.p0, n: 0, ultimo: 0});
  for (const h of hist) { const x = d[h.tema]; if (!x) continue; if (x.ultimo) x.p = conOlvido(x.p, (h.ts - x.ultimo) / 864e5); x.p = bkt(x.p, h.ok, h.G); x.n++; x.ultimo = h.ts; }
  for (const k in d) if (d[k].ultimo) d[k].p = conOlvido(d[k].p, (ahora - d[k].ultimo) / 864e5);
  return d;
}
/* siguiente misión: la del tema con menos dominio entre las no completadas; si todas están hechas, la de dominio más bajo (repaso espaciado).
   Devuelve el motivo para enseñárselo al estudiante. */
function siguienteMision(misiones, dom, hechas) {
  const pend = misiones.filter(m => !hechas.includes(m.id)), base = pend.length ? pend : misiones;
  const conP = base.map(m => ({m, p: Math.min(...m.temas.map(t => dom[t] ? dom[t].p : BKT.p0))})).sort((a, b) => a.p - b.p || misiones.indexOf(a.m) - misiones.indexOf(b.m));
  if (!conP.length) return null;
  return {id: conP[0].m.id, p: conP[0].p, motivo: pend.length ? 'pendiente_menor_dominio' : 'repaso_menor_dominio'};
}
/* reparto Leitner para el entrenador: caja 1..5, intervalos en días */
const LEITNER = [0, 1, 2, 4, 8, 16];
function cajaNueva(caja, ok) { return ok ? Math.min(5, (caja || 1) + 1) : 1; }
function tocaRepasar(c, ahora = Date.now()) { return !c || (ahora - c.ts) / 864e5 >= LEITNER[c.caja]; }

/* ── 16. Tutor: filtro de chivatazos. Se eliminan las frases que contengan la respuesta (término o cifra) ── */
const _n = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
function filtraChivatazo(texto, prohibidos = [], numeros = []) {
  const frases = String(texto || '').split(/(?<=[.!?¿¡\n])\s+/);
  let quitadas = 0;
  const ok = frases.filter(f => {
    const nf = _n(f);
    const malT = prohibidos.some(p => p && _n(p).length > 2 && nf.includes(_n(p)));
    const malN = numeros.some(x => { const v = Number(x); if (!isFinite(v) || v === 0) return false; return (f.match(/\d+(?:[.,]\d+)?/g) || []).some(m => Math.abs(parseFloat(m.replace(',', '.')) - v) / Math.abs(v) < 0.02); });
    const malO = /\b(opci[oó]n|option|op[cç][aã]o)\s*[a-e1-5]\b|\b(la|the|a)\s+respuesta\s+(correcta\s+)?es\b|\bthe\s+(correct\s+)?answer\s+is\b|\ba\s+resposta\s+(correta\s+)?[eé]\b/i.test(f);
    if (malT || malN || malO) { quitadas++; return false; } return true;
  });
  return {texto: ok.join(' ').trim(), quitadas};
}

/* ── 17. Ganancia de aprendizaje normalizada (Hake): g = (post − pre) / (máx − pre) ── */
function gananciaNorm(pre, post, max) { if (max - pre <= 0) return null; return redondea((post - pre) / (max - pre), 2); }

if (typeof module !== 'undefined') module.exports = {prng, clamp, redondea, normCdf, normInv, tCdf, tInv, suma, media, varianza, dt, cuantil, mediana, normal, BETH, ROM_BETH, conductaBeth, TIR_PUNTOS, tiradsPuntos, trDe, TR_UMB, conductaTR, indicaParat, RASGOS, sindromes, GEN_SIND, gradoKi, gradoMit, gradoNET, tacSuprarrenal, cortisolDex, lavado, lavadoAdenoma, BIRADS, conductaBirads, her2Pos, her2Low, subtipo, wcnt, caras, esPregunta, nOpc, numOk, puntuaItem, esCorrecta, BKT, adivina, bkt, conOlvido, dominios, siguienteMision, LEITNER, cajaNueva, tocaRepasar, filtraChivatazo, gananciaNorm};
