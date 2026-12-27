/* ══ Retos de los 8 laboratorios de umh8787: se GENERAN y se CORRIGEN por código (lógica pura, sin DOM; se prueba en Node: tests/retos_test.cjs).
   Un reto guarda DATOS, no frases: el enunciado es una referencia a LABS[lab].retos[plantilla] y sus huecos ({0}, {1}…) son números,
   textos {es,en,pt} o plantillas anidadas {t, a}. La interfaz lo traduce al pintar, en el idioma del momento.
   Misma semilla → mismo reto (el profesorado puede reproducir cualquier variante). ══ */

/* semilla a partir de un texto (FNV-1a de 32 bits) */
function hashStr(s) { let h = 0x811c9dc5; for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; } return h >>> 0; }
const elige = (r, a) => a[Math.floor(r() * a.length)];
function mezcla(a, r) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
/* opción múltiple: la correcta y los distractores, mezclados; devuelve {opc, ok} */
function om(r, buena, malas) { const o = mezcla([buena, ...malas], r); return {opc: o, ok: o.indexOf(buena)}; }
const entre = (r, a, b, paso = 1) => a + Math.floor(r() * (Math.floor((b - a) / paso) + 1)) * paso;

/* formato de números dentro de los retos: cadenas ya con la coma o el punto de cada idioma, para que la interfaz no redondee */
const fx = (x, d = 1) => { const s = Number(x).toFixed(d); return {es: s.replace('.', ','), en: s, pt: s.replace('.', ',')}; };
const nfr = (x, d = 1) => Math.abs(x - Math.round(x)) < 1e-9 ? Math.round(x) : fx(x, d);
const num2 = x => { const s = String(+Number(x).toPrecision(6)); return {es: s.replace('.', ','), en: s, pt: s.replace('.', ',')}; };

/* plantillas de post-test de cada laboratorio (la «pre» es el reto de predicción, siempre el primero) */
const PLANTILLAS = {tirads: ['puntos', 'tr', 'cond', 'afirma'], bethesda: ['cat', 'rom', 'cond', 'afirma'], paratiroides: ['motivo', 'n', 'afirma'], men: ['sind', 'gen', 'afirma'],
  net: ['grado', 'ki', 'afirma'], suprarrenal: ['tac', 'lavado', 'afirma'], birads: ['cat', 'cond', 'afirma'], subtipos: ['sub', 'her2', 'afirma']};
/* tema del programa que trabaja cada plantilla */
const _T = (lab, tema) => Object.fromEntries(['pre', ...PLANTILLAS[lab]].map(p => [p, tema]));
const TEMA_PL = {tirads: _T('tirads', '1.1'), bethesda: _T('bethesda', '1.2'), paratiroides: _T('paratiroides', '1.3'), men: _T('men', '2.1'), net: _T('net', '2.2'), suprarrenal: _T('suprarrenal', '3.1'), birads: _T('birads', '4.1'), subtipos: _T('subtipos', '4.2')};

const tpl = (t, ...a) => ({t, a});                        // plantilla anidada: se rellena al pintar
const VF = v => v ? LABS.meta.vf.v : LABS.meta.vf.f;
function deBanco(r, banco, cats, n = 4, por = null) {
  const x = elige(r, banco), otras = mezcla(Object.keys(cats).filter(k => k !== String(x.k)), r).slice(0, n - 1);
  return {tipo: 'om', ...om(r, cats[x.k], otras.map(k => cats[k])), a: [x.txt], solA: [x.txt, cats[x.k], por ? x[por] : ''], clave: [cats[x.k]], data: {i: banco.indexOf(x), k: x.k}};
}
const deAfirma = (r, lista) => { const x = elige(r, lista); return {tipo: 'vf', ok: x.v, a: [x.txt], solA: [x.txt, VF(x.v), x.por], clave: [], data: {i: lista.indexOf(x)}}; };
const deDic = (r, dic, k, n = 4) => ({tipo: 'om', ...om(r, dic[k], mezcla(Object.keys(dic).filter(x => String(x) !== String(k)), r).slice(0, n - 1).map(x => dic[x])), clave: [dic[k]]});

const preDe = lab => r => { const O = LABS[lab].preOp; return {tipo: 'om', ...om(r, O[0], O.slice(1)), clave: [O[0]]}; };
const nodulo = r => ({comp: elige(r, ['quistico', 'espongiforme', 'mixto', 'solido', 'solido']), eco: elige(r, ['anecoico', 'hiper', 'hipo', 'muyHipo']), forma: elige(r, ['ancho', 'ancho', 'alto']), margen: elige(r, ['liso', 'malDef', 'irregular', 'extra']), focos: ['macro', 'periferico', 'punteado'].filter(() => r() < 0.3)});
const descNod = n => { const T = LABS.tirads; return tpl(T.nod, T.comp[n.comp], T.eco[n.eco], T.forma[n.forma], T.margen[n.margen], n.focos.length ? {j: n.focos.map(f => T.focos[f])} : T.sinFocos); };
const pacParat = (r, k) => { const P = LABS.paratiroides, sexo = elige(r, ['m', 'h']), o = {sexo, edad: k === 'edad' ? entre(r, 32, 49) : entre(r, 55, 82), caExceso: k === 'calcio' ? elige(r, [1.2, 1.4, 1.6, 2]) : elige(r, [0.3, 0.5, 0.7, 0.9]),
  tscore: k === 'hueso' ? elige(r, [-2.5, -2.8, -3.1]) : elige(r, [-0.8, -1.4, -2, -2.3]), fg: k === 'renal' ? entre(r, 38, 58) : entre(r, 65, 100), caOrina: k === 'orina' ? (sexo === 'm' ? entre(r, 270, 340, 10) : entre(r, 320, 400, 10)) : entre(r, 120, 240, 10), litiasis: k === 'litiasis'};
  return {o, txt: tpl(P.pac, P.sexo[sexo], o.edad, num2(o.caExceso), num2(o.tscore), o.fg, o.caOrina, o.litiasis ? P.lit.si : P.lit.no)}; };
const perfilMama = r => { const tipo = elige(r, ['lumA', 'lumB', 'lumBher2', 'her2', 'tn']), rh = tipo.startsWith('lum'), hp = tipo === 'lumBher2' || tipo === 'her2';
  const re = rh ? elige(r, [40, 70, 90, 100]) : 0, rp = !rh ? 0 : tipo === 'lumA' ? elige(r, [30, 60, 80]) : elige(r, [5, 10, 30, 60]), her2 = hp ? elige(r, [2, 3]) : elige(r, [0, 1, 2]), ish = her2 === 2 ? hp : false;
  const ki = tipo === 'lumA' ? elige(r, [5, 10, 15]) : tipo === 'lumB' && rp >= 20 ? elige(r, [25, 30, 40]) : elige(r, [10, 25, 40, 60]);
  return {re, rp, her2, ish, ki}; };
const ihqTxt = h => h === 0 ? '0' : h + '+';
const ishDe = (h, ish) => { const M = LABS.subtipos; return h === 2 ? (ish ? M.ishTxt.si : M.ishTxt.no) : ''; };
const GEN = {
  tirads: {
    pre: preDe('tirads'),
    puntos: r => { const n = nodulo(r), v = tiradsPuntos(n);
      return {tipo: 'num', ok: v, tolAbs: 0.01, unidad: '', a: [descNod(n)], solA: [descNod(n), v], numeros: [v], data: n}; },
    tr: r => { const n = nodulo(r), v = tiradsPuntos(n), tr = trDe(v), T = LABS.tirads;
      return {...deDic(r, T.tr, tr, 4), a: [descNod(n)], solA: [descNod(n), v, T.tr[tr]], data: n}; },
    cond: r => { const T = LABS.tirads, tr = entre(r, 2, 5), cm = elige(r, [0.4, 0.6, 0.8, 1.0, 1.2, 1.6, 2.0, 2.6, 3.2]), k = conductaTR(tr, cm);
      return {...deDic(r, T.cond, k, 3), a: [T.tr[tr], num2(cm)], solA: [T.tr[tr], num2(cm), T.cond[k]], data: {tr, cm}}; },
    afirma: r => deAfirma(r, LABS.tirads.afirma)
  },
  bethesda: {
    pre: preDe('bethesda'),
    cat: r => deBanco(r, LABS.bethesda.casos, LABS.bethesda.cat, 4, 'por'),
    rom: r => { const c = elige(r, BETH), D = Object.fromEntries(BETH.map(x => [x, ROM_BETH[x] + ' %'])), D2 = {}; Object.entries(D).forEach(([k, v]) => { if (!Object.values(D2).includes(v)) D2[k] = v; });
      return {...deDic(r, D2, c, 4), a: [c], solA: [c, ROM_BETH[c]], data: {c}}; },
    cond: r => { const B = LABS.bethesda, c = elige(r, BETH), k = conductaBeth(c);
      return {...deDic(r, B.cond, k, 4), a: [B.cat[c]], solA: [B.cat[c], B.cond[k]], data: {c}}; },
    afirma: r => deAfirma(r, LABS.bethesda.afirma)
  },
  paratiroides: {
    pre: preDe('paratiroides'),
    motivo: r => { const P = LABS.paratiroides, k = elige(r, ['calcio', 'hueso', 'renal', 'orina', 'litiasis', 'edad']), {o, txt} = pacParat(r, k), I = {...P.ind}; delete I.sintomas;
      return {...deDic(r, I, indicaParat(o)[0], 4), a: [txt], solA: [txt, P.ind[k]], data: o}; },
    n: r => { const ks = ['calcio', 'hueso', 'renal', 'orina', 'litiasis', 'edad'].filter(() => r() < 0.35), base = pacParat(r, ''), o = base.o;
      ks.forEach(k => { const x = pacParat(r, k).o; if (k === 'orina') { o.caOrina = x.caOrina; o.sexo = x.sexo; } else if (k === 'calcio') o.caExceso = x.caExceso; else if (k === 'hueso') o.tscore = x.tscore; else if (k === 'renal') o.fg = x.fg; else if (k === 'litiasis') o.litiasis = true; else o.edad = x.edad; });
      if (!ks.includes('orina')) o.caOrina = Math.min(o.caOrina, 240);
      const P = LABS.paratiroides, v = indicaParat(o).length, txt = tpl(P.pac, P.sexo[o.sexo], o.edad, num2(o.caExceso), num2(o.tscore), o.fg, o.caOrina, o.litiasis ? P.lit.si : P.lit.no);
      return {tipo: 'num', ok: v, tolAbs: 0.01, unidad: '', a: [txt], solA: [txt, v], numeros: [v], data: o}; },
    afirma: r => deAfirma(r, LABS.paratiroides.afirma)
  },
  men: {
    pre: preDe('men'),
    sind: r => deBanco(r, LABS.men.casos, LABS.men.sind, 4, 'por'),
    gen: r => { const M = LABS.men, s0 = elige(r, ['men1', 'men2a', 'men2b', 'vhl']), g = GEN_SIND[s0];
      return {...deDic(r, M.gen, g, 4), a: [M.sind[s0]], solA: [M.sind[s0], M.gen[g]], data: {s0}}; },
    afirma: r => deAfirma(r, LABS.men.afirma)
  },
  net: {
    pre: preDe('net'),
    grado: r => { const ki = elige(r, [1, 2, 4, 8, 15, 19, 25, 40]), mit = elige(r, [0, 1, 3, 8, 15, 25]), g = gradoNET(ki, mit), N = LABS.net;
      return {...deDic(r, N.grado, g, 3), a: [ki, mit], solA: [ki, mit, N.gradoD[g]], data: {ki, mit}}; },
    ki: r => { const ki = elige(r, [1, 2, 2.5, 3, 5, 10, 20, 21, 30, 55]), g = gradoKi(ki), N = LABS.net;
      return {...deDic(r, N.grado, g, 3), a: [num2(ki)], solA: [num2(ki), N.gradoD[g]], data: {ki}}; },
    afirma: r => deAfirma(r, LABS.net.afirma)
  },
  suprarrenal: {
    pre: preDe('suprarrenal'),
    tac: r => { const S0 = LABS.suprarrenal, k = elige(r, ['benigno', 'comite', 'cirugia']);
      const o = k === 'benigno' ? {hu: entre(r, -10, 10), tam: elige(r, [1.5, 2.5, 3.5, 5]), homogenea: true} : k === 'cirugia' ? {hu: entre(r, 25, 45), tam: elige(r, [4.5, 6, 8]), homogenea: r() < 0.5} : {hu: entre(r, 12, 35), tam: elige(r, [1.5, 2.5, 3.5]), homogenea: r() < 0.6};
      const v = tacSuprarrenal(o), q = tpl(S0.masa, o.homogenea ? S0.hom.si : S0.hom.no, num2(o.tam), o.hu);
      return {...deDic(r, S0.res, v, 3), a: [q], solA: [q, S0.res[v]], data: o}; },
    lavado: r => { const u = entre(r, 15, 40), e = entre(r, 80, 130), d = entre(r, u + 5, e - 5), v = redondea(lavado(u, e, d).abs, 1);
      return {tipo: 'num', ok: v, tolAbs: 0.6, unidad: '%', a: [u, e, d], solA: [u, e, d, nfr(v)], numeros: [v], data: {u, e, d}}; },
    afirma: r => deAfirma(r, LABS.suprarrenal.afirma)
  },
  birads: {
    pre: preDe('birads'),
    cat: r => deBanco(r, LABS.birads.casos, LABS.birads.cat, 4, 'por'),
    cond: r => { const B = LABS.birads, c = elige(r, BIRADS), k = conductaBirads(c);
      return {...deDic(r, B.cond, k, 4), a: [B.cat[c]], solA: [B.cat[c], B.cond[k]], data: {c}}; },
    afirma: r => deAfirma(r, LABS.birads.afirma)
  },
  subtipos: {
    pre: preDe('subtipos'),
    sub: r => { const M = LABS.subtipos, p = perfilMama(r), k = subtipo(p), q = tpl(M.perfil, p.re, p.rp, ihqTxt(p.her2), ishDe(p.her2, p.ish), p.ki);
      return {...deDic(r, M.sub, k, 4), a: [q], solA: [q, M.sub[k]], data: p}; },
    her2: r => { const M = LABS.subtipos, h = elige(r, [0, 1, 2, 2, 3]), ish = h === 2 && r() < 0.5, k = her2Pos(h, ish) ? 'pos' : her2Low(h, ish) ? 'low' : 'cero';
      return {...deDic(r, M.h2, k, 3), a: [ihqTxt(h), ishDe(h, ish)], solA: [ihqTxt(h), ishDe(h, ish), M.h2[k]], data: {h, ish}}; },
    afirma: r => deAfirma(r, LABS.subtipos.afirma)
  }
};

/* reto completo a partir de laboratorio, plantilla y semilla */
function nuevoReto(lab, pl, seed) {
  const s = seed >>> 0, g = GEN[lab][pl](prng(s), s);
  return {id: `${lab}.${pl}#${s}`, lab, pl, seed: s, pre: pl === 'pre', tema: g.tema || TEMA_PL[lab][pl], tipo: g.tipo, a: g.a || [], opc: g.opc, ok: g.ok,
    tolAbs: g.tolAbs, tolRel: g.tolRel, unidad: g.unidad || '', pares: g.pares, orden: g.orden, pistaA: g.pistaA || g.a || [], solA: g.solA || g.a || [],
    clave: g.clave || [], numeros: g.numeros || [], data: g.data || {}};
}
/* corrección: el código decide; devuelve si es correcta y la puntuación con la penalización del programa (para el simulacro) */
function corrige(reto, resp) { const p = puntuaItem(reto, resp); return {ok: p === 1, p}; }

/* siguiente plantilla dentro de un laboratorio: primero las que tocan repaso (Leitner), luego la caja más baja y la más antigua;
   nunca la misma dos veces seguidas (práctica intercalada). Devuelve también el motivo, para enseñarlo. */
function eligePlantilla(lab, cajas, ultima, ahora = Date.now()) {
  const pls = PLANTILLAS[lab], est = pls.map((pl, i) => { const c = cajas[lab + '.' + pl]; return {pl, i, nueva: !c, toca: tocaRepasar(c, ahora), caja: c ? c.caja : 0, ts: c ? c.ts : 0}; });
  const cand = est.filter(e => e.pl !== ultima || pls.length === 1);
  cand.sort((a, b) => (b.toca - a.toca) || (a.caja - b.caja) || (a.ts - b.ts) || (a.i - b.i));
  const e = cand[0]; return {pl: e.pl, motivo: e.nueva ? 'nueva' : e.toca ? 'toca_repaso' : 'menor_caja'};
}
/* repasos pendientes en todos los laboratorios (plantillas ya vistas a las que les toca según su caja) */
const pendientesRepaso = (cajas, ahora = Date.now()) => Object.keys(cajas).filter(k => tocaRepasar(cajas[k], ahora)).sort((a, b) => cajas[a].caja - cajas[b].caja || cajas[a].ts - cajas[b].ts);

/* pre/post por laboratorio: pre = reto de predicción; post = primeros 3 retos de práctica. Solo cuentan los laboratorios con los dos. */
function prePost(labs) {
  const pares = Object.keys(labs || {}).map(k => labs[k]).filter(l => l && l.pre && l.post && l.post.length).map(l => ({pre: l.pre.ok ? 1 : 0, post: media(l.post.slice(0, 3).map(x => x.ok ? 1 : 0))}));
  if (!pares.length) return {n: 0, pre: null, post: null, g: null};
  const pre = media(pares.map(x => x.pre)), post = media(pares.map(x => x.post));
  return {n: pares.length, pre: redondea(pre * 100, 0), post: redondea(post * 100, 0), g: gananciaNorm(pre * 100, post * 100, 100)};
}

/* ── registro exportado y panel del profesorado ── */
const ESQUEMA = 'umh8787-registro';
const DICCIONARIO = [
  ['esquema', 'texto', 'Siempre «umh8787-registro»'], ['version', 'entero', 'Versión del formato'], ['app', 'texto', 'Identificador de la app (umh8787)'],
  ['pid', 'texto', 'Seudónimo aleatorio creado en el navegador; no identifica a la persona'], ['dia', 'fecha', 'Día de la exportación (AAAA-MM-DD), sin hora'], ['idioma', 'texto', 'Idioma de la interfaz (es, en, pt)'],
  ['eventos[].t', 'entero', 'Segundos desde el primer evento registrado'], ['eventos[].v', 'texto', 'Tipo: respuesta, pista, solucion, tutor, explicacion, experimento, casos (descarga de los casos clínicos), simulacro (simulacro de test terminado)'],
  ['eventos[].lab', 'texto', 'Laboratorio (tirads, bethesda, paratiroides, men, net, suprarrenal, birads, subtipos)'], ['eventos[].pl', 'texto', 'Plantilla del reto (pre = predicción)'],
  ['eventos[].tema', 'texto', 'Tema del programa (1.1–4.2)'], ['eventos[].ok', 'lógico', 'Respuesta correcta (solo en «respuesta»)'], ['eventos[].pre', 'lógico', 'Es el reto de predicción (pre-test)'],
  ['eventos[].ms', 'entero', 'Milisegundos desde que se mostró el reto hasta la respuesta'], ['eventos[].pistas', 'entero', 'Pistas vistas antes de responder'],
  ['eventos[].conf', 'entero', 'Confianza declarada en la predicción (1 = poca, 3 = mucha)'], ['eventos[].conceptos', 'entero', 'Conceptos clave detectados en la explicación (no se exporta el texto salvo que la persona lo marque)'],
  ['eventos[].texto', 'texto', 'Solo si la persona lo autoriza: texto de su explicación'], ['eventos[].n', 'entero', 'En «busqueda», resultados que dio PubMed (no se exporta la ecuación); en «informe», ecuaciones incluidas; en «proyecto» e «importa617», apartados'], ['resumen.pre', 'número', '% de acierto en las predicciones (laboratorios con pre y post)'],
  ['resumen.post', 'número', '% de acierto en los 3 primeros retos de práctica de esos laboratorios'], ['resumen.g', 'número', 'Ganancia normalizada de Hake: (post − pre) / (100 − pre)'],
  ['resumen.dominio', 'objeto', 'Probabilidad de dominio (BKT con olvido) por tema al exportar']
];
function validaRegistro(j) { return !!(j && j.esquema === ESQUEMA && Array.isArray(j.eventos) && typeof j.pid === 'string'); }
const pearson = (x, y) => { const n = x.length; if (n < 3) return null; const mx = media(x), my = media(y); let sxy = 0, sx = 0, sy = 0; for (let i = 0; i < n; i++) { sxy += (x[i] - mx) * (y[i] - my); sx += (x[i] - mx) ** 2; sy += (y[i] - my) ** 2; } return sx && sy ? redondea(sxy / Math.sqrt(sx * sy), 2) : null; };
/* agrega los registros de varios estudiantes: dificultad (p) y discriminación (correlación ítem-resto) por plantilla, dominio por tema y propuestas */
function agrega(regs) {
  const ok = regs.filter(validaRegistro), por = {}, est = [];
  ok.forEach(j => { const resp = j.eventos.filter(e => e.v === 'respuesta'), m = {}; resp.forEach(e => { const k = e.lab + '.' + e.pl; (m[k] = m[k] || []).push(e.ok ? 1 : 0); }); est.push({m, todos: resp.map(e => e.ok ? 1 : 0)}); });
  const claves = [...new Set(est.flatMap(e => Object.keys(e.m)))].sort();
  claves.forEach(k => {
    const con = est.filter(e => e.m[k]), it = con.map(e => media(e.m[k])), resto = con.map(e => { const o = Object.keys(e.m).filter(x => x !== k).flatMap(x => e.m[x]); return o.length ? media(o) : null; });
    const v = it.map((x, i) => [x, resto[i]]).filter(x => x[1] !== null);
    por[k] = {n: con.length, intentos: con.reduce((s, e) => s + e.m[k].length, 0), p: con.length ? redondea(media(it), 2) : null, disc: pearson(v.map(x => x[0]), v.map(x => x[1]))};
  });
  const res = ok.map(j => j.resumen || {}), num = a => a.filter(x => typeof x === 'number');
  const dom = {}; ok.forEach(j => Object.entries((j.resumen || {}).dominio || {}).forEach(([t, p]) => (dom[t] = dom[t] || []).push(p)));
  const domM = {}; Object.keys(dom).sort().forEach(t => domM[t] = redondea(media(dom[t]), 2));
  const propuestas = [];
  Object.entries(por).forEach(([k, x]) => {
    if (x.n >= 3 && x.p !== null && x.p < 0.3) propuestas.push({tipo: 'dificil', k, v: x.p});
    if (x.n >= 5 && x.p !== null && x.p > 0.95) propuestas.push({tipo: 'facil', k, v: x.p});
    if (x.n >= 5 && x.disc !== null && x.disc < 0.1) propuestas.push({tipo: 'discrimina', k, v: x.disc});
  });
  Object.entries(domM).forEach(([t, p]) => { if (dom[t].length >= 3 && p < 0.4) propuestas.push({tipo: 'tema', k: t, v: p}); });
  const pre = num(res.map(x => x.pre)), post = num(res.map(x => x.post)), g = num(res.map(x => x.g));
  return {n: ok.length, descartados: regs.length - ok.length, pre: pre.length ? redondea(media(pre), 1) : null, post: post.length ? redondea(media(post), 1) : null,
    g: g.length ? redondea(media(g), 2) : null, nG: g.length, items: por, dominio: domM, propuestas};
}

/* ¿un labs.json cargado por el profesorado tiene la misma forma que el original? (mismas claves y textos en los tres idiomas) */
function validaLabs(nuevo, base = LABS) {
  const errores = [];
  const recorre = (a, b, ruta) => {
    if (errores.length > 20) return;
    if (b && typeof b === 'object' && !Array.isArray(b) && 'es' in b && typeof b.es === 'string') {
      ['es', 'en', 'pt'].forEach(l => { if (!a || typeof a[l] !== 'string' || !a[l].trim()) errores.push(ruta + '.' + l); });
      const hu = s => [...new Set(String(s).match(/\{\d+\}/g) || [])].sort().join();
      if (a && ['es', 'en', 'pt'].some(l => typeof a[l] === 'string' && a[l].trim() && hu(a[l]) !== hu(b.es))) errores.push(ruta + ' {n}'); return;
    }
    if (Array.isArray(b)) { if (!Array.isArray(a) || a.length !== b.length) { errores.push(ruta + '[]'); return; } b.forEach((x, i) => recorre(a[i], x, ruta + '[' + i + ']')); return; }
    if (b && typeof b === 'object') { if (!a || typeof a !== 'object') { errores.push(ruta); return; } Object.keys(b).forEach(k => recorre(a[k], b[k], ruta ? ruta + '.' + k : k)); return; }
    if (typeof a !== typeof b) errores.push(ruta);
  };
  recorre(nuevo, base, ''); return errores;
}

if (typeof module !== 'undefined') module.exports = {hashStr, mezcla, om, PLANTILLAS, TEMA_PL, GEN, nuevoReto, corrige, eligePlantilla, pendientesRepaso, prePost, ESQUEMA, DICCIONARIO, validaRegistro, agrega, validaLabs, pearson};
