/* ══ umh8787 · «Foro y tareas» y «Simulacro de test». La guía evalúa con un examen tipo test (60 %; cada error descuenta 0,33; mínimo 4 sobre 10)
   y con el foro de discusión y las tareas (40 %); los dos son obligatorios. Una aportación por unidad. Se guarda en este navegador; las comprobaciones son de forma y la nota la pone el profesorado. ══ */
const TIPOS_CASO = {
  tir: {n: _('Tiroides y paratiroides', 'Thyroid and parathyroid', 'Tiroide e paratiroides'),
    fict: _('Tema de ejemplo: ¿lobectomía o tiroidectomía total en el carcinoma papilar de 1 a 4 cm sin ganglios? Defiende una postura con la evidencia y las guías. Tema ficticio para practicar.', 'Sample topic: lobectomy or total thyroidectomy for 1-4 cm node-negative papillary carcinoma? Defend a position with the evidence and guidelines. Fictional topic for practice.', 'Tema de exemplo: lobectomia ou tiroidectomia total no carcinoma papilar de 1 a 4 cm sem gânglios? Defenda uma posição com a evidência e as guias. Tema fictício para praticar.')},
  ent: {n: _('Tumores enteropancreáticos', 'Enteropancreatic tumours', 'Tumores enteropancreáticos'),
    fict: _('Tema de ejemplo: ¿vigilar u operar un tumor neuroendocrino pancreático no funcionante de 1,5 cm, G1? Defiende una postura con la evidencia y las guías. Tema ficticio para practicar.', 'Sample topic: watch or operate on a 1.5 cm non-functioning G1 pancreatic neuroendocrine tumour? Defend a position with the evidence and guidelines. Fictional topic for practice.', 'Tema de exemplo: vigiar ou operar um tumor neuroendócrino pancreático não funcionante de 1,5 cm, G1? Defenda uma posição com a evidência e as guias. Tema fictício para praticar.')},
  sup: {n: _('Glándulas suprarrenales', 'Adrenal glands', 'Glândulas suprarrenais'),
    fict: _('Tema de ejemplo: ¿cuándo operar a un paciente con secreción autónoma leve de cortisol (MACS), hipertensión y diabetes? Defiende una postura con la evidencia y las guías. Tema ficticio para practicar.', 'Sample topic: when should a patient with mild autonomous cortisol secretion (MACS), hypertension and diabetes have surgery? Defend a position with the evidence and guidelines. Fictional topic for practice.', 'Tema de exemplo: quando operar um doente com secreção autónoma ligeira de cortisol (MACS), hipertensão e diabetes? Defenda uma posição com a evidência e as guias. Tema fictício para praticar.')},
  mam: {n: _('Cáncer de mama', 'Breast cancer', 'Cancro da mama'),
    fict: _('Tema de ejemplo: ¿se puede omitir la biopsia del ganglio centinela en mujeres mayores con tumores luminales pequeños? Defiende una postura con la evidencia y las guías. Tema ficticio para practicar.', 'Sample topic: can sentinel node biopsy be omitted in older women with small luminal tumours? Defend a position with the evidence and guidelines. Fictional topic for practice.', 'Tema de exemplo: pode omitir-se a biópsia do gânglio sentinela em mulheres idosas com tumores luminais pequenos? Defenda uma posição com a evidência e as guias. Tema fictício para praticar.')}
};
const SECC_CASO = [
  ['pres', 'Tema propuesto', 'Copia el tema o la pregunta que propone el profesorado.', 15],
  ['diag', 'Tu postura', 'Qué defiendes y para qué pacientes, en una o dos frases claras.', 30],
  ['estadio', 'Evidencia que la apoya', 'Guías, ensayos y series: qué muestran y con qué limitaciones.', 60],
  ['comite', 'Argumento contrario', 'El mejor argumento en contra y por qué, aun así, mantienes tu postura (o la matizas).', 40],
  ['seg', 'Respuesta a un compañero', 'Una respuesta respetuosa a otra aportación: en qué coincides, qué añades y qué preguntas.', 30],
  ['refs', 'Bibliografía', 'Una referencia por línea, con su DOI si lo tiene.', 0]
];
function chkCaso(X) {
  const refs = String(X.refs || '').split('\n').filter(l => l.trim().length > 15).length;
  return [...SECC_CASO.filter(s => s[3]).map(([k, n, , m]) => [wcnt(X[k]) >= m, t('{0}: al menos {1} palabras', t(n), m)]), [refs >= 2, t('Al menos dos referencias')]];
}
function pintaCasos() {
  const S0 = S.casos || (S.casos = {tipo: 'tir', d: {tir: {}, ent: {}, sup: {}, mam: {}}}), box = $('casoBox'), X = S0.d[S0.tipo], TC = TIPOS_CASO[S0.tipo];
    box.innerHTML = `<p>${esc(t('El foro y las tareas son el 40 % de la nota y son obligatorios. Prepara aquí una aportación por unidad: postura, evidencia, argumento contrario y respuesta a un compañero.'))}</p>
    <div class="fa-ctl"><span>${esc(t('Unidad'))}</span>${segB('tipo', Object.keys(TIPOS_CASO).map(k => [k, L(TIPOS_CASO[k].n)]), S0.tipo, t('Unidad'))}</div>
    <details class="fa-det"><summary>${esc(t('¿Aún no hay tema? Practica con uno ficticio'))}</summary><p class="fa-pre-w">${esc(L(TC.fict))}</p><button class="btn btn-ghost btn-sm" type="button" id="csFict">${esc(t('Usar este tema para practicar'))}</button></details>
    ${SECC_CASO.map(([k, n, ayuda]) => `<div class="field"><label for="cs-${k}">${esc(t(n))}</label><p class="help">${esc(t(ayuda))}</p><textarea class="fa-ta" id="cs-${k}" data-f="${k}" rows="${k === 'comite' ? 6 : 3}">${esc(X[k] || '')}</textarea></div>`).join('')}
    <div id="csChk" role="status"></div><div class="actions"><button class="btn btn-primary" type="button" id="csWord">${ico('download')}${esc(t('Descargar las cuatro aportaciones en Word'))}</button></div>
    <p class="help">${esc(t('Las comprobaciones son de forma. Los temas ficticios sirven para practicar: la nota la pone el profesorado con los temas que proponga en el foro.'))}</p>`;
  const chk = () => { const C = chkCaso(X); $('csChk').innerHTML = `<p class="help">${esc(t('{0} de {1} comprobaciones', C.filter(c => c[0]).length, C.length))}</p><ul class="fa-tareas">${C.map(([ok, txt]) => `<li class="${ok ? 'v-bien' : ''}">${ok ? '✓' : '○'} ${esc(txt)}</li>`).join('')}</ul>`; }; chk();
  box.querySelectorAll('button[data-k="tipo"]').forEach(b => b.onclick = () => { S0.tipo = b.dataset.v; guarda(); pintaCasos(); box.querySelector(`button[data-k="tipo"][data-v="${S0.tipo}"]`).focus(); });
  box.querySelectorAll('[data-f]').forEach(i => i.oninput = () => { X[i.dataset.f] = i.value; guarda(); chk(); });
  $('csFict').onclick = () => { if (String(X.pres || '').trim()) return toast(t('El tema ya tiene texto: bórralo si quieres usar el ficticio.'), 6000); X.pres = L(TC.fict); $('cs-pres').value = X.pres; guarda(); chk(); toast(t('Tema ficticio puesto')); };
  $('csWord').onclick = async () => {
    const pend = '*' + t('Pendiente') + '*', md0 = Object.keys(TIPOS_CASO).map(k => { const Y = S0.d[k]; return `## ${L(TIPOS_CASO[k].n)}\n\n` + SECC_CASO.map(([s, n]) => `### ${t(n)}\n\n${String(Y[s] || '').trim() || pend}`).join('\n\n'); }).join('\n\n');
    dl('umh8787_foro_y_tareas.docx', await wordDeMarkdown(md0, {titulo: t('Foro y tareas'), kicker: 'UMH 8787', pie: 'umh8787 · UMH 8787'}), 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
    registro({v: 'casos', n: Object.values(S0.d).filter(Y => chkCaso(Y).every(c => c[0])).length});
  };
}

/* ── SIMULACRO DE TEST: 20 preguntas de los ocho laboratorios; acierto +1, fallo −0,33 (como dice la guía), en blanco 0; nota sobre 10; hace falta un 4 para promediar ── */
const N_SIM = 20;
function preguntasSimulacro(seed) {
  const r = prng(seed), pool = [];
  MISIONES.forEach(m => ['pre', ...PLANTILLAS[m.id]].forEach(pl => pool.push([m.id, pl])));
  const out = []; let k = 0;
  while (out.length < N_SIM && k < 400) { const [lab, pl] = pool[Math.floor(r() * pool.length)], q = nuevoReto(lab, pl, Math.floor(r() * 1e9)); k++;
    if ((q.tipo === 'om' || q.tipo === 'vf') && !out.some(x => x.pl === q.pl && JSON.stringify(x.a) === JSON.stringify(q.a))) out.push(q); }
  return out;
}
const puntoSim = (q, resp) => resp === undefined || resp === null ? 0 : (q.tipo === 'vf' ? resp === q.ok : resp === q.ok) ? 1 : -CURSO.evaluacion.penal;
function notaSimulacro(qs, R) { const p = qs.map((q, i) => puntoSim(q, R[i])), ac = p.filter(x => x === 1).length, fa = p.filter(x => x < 0).length; return {ac, fa, bl: qs.length - ac - fa, nota: Math.max(0, (ac - fa * CURSO.evaluacion.penal) / qs.length * 10)}; }
function pintaSimulacro() {
  const X = S.simul || (S.simul = {seed: 0, R: {}, fin: false}), box = $('simBox');
  if (!X.seed) { box.innerHTML = `<p>${esc(t('20 preguntas de los ocho laboratorios, con una sola respuesta válida. Cada acierto suma 1, cada fallo descuenta 0,33 y en blanco no cuenta. Nota sobre 10; hace falta un 4 para promediar con el foro y las tareas.'))}</p><p class="help">${esc(t('La guía dice que cada error «descontará 0,33 de la nota del examen»; aquí se aplica como 0,33 de una pregunta. Confírmalo con el profesorado.'))}</p><div class="actions"><button class="btn btn-primary" type="button" id="simEmp">${esc(t('Empezar un simulacro'))}</button></div>`;
    $('simEmp').onclick = () => { X.seed = Math.floor(Math.random() * 1e9) + 1; X.R = {}; X.fin = false; guarda(); pintaSimulacro(); }; return; }
  const qs = preguntasSimulacro(X.seed), V = LABS.meta.vf;
  const ops = (q, i) => q.tipo === 'vf' ? [[true, V.v], [false, V.f]] : q.opc.map((o, j) => [j, o]);
  box.innerHTML = `${X.fin ? (() => { const n = notaSimulacro(qs, X.R); return `<div class="fa-big" style="--c:${n.nota >= CURSO.evaluacion.minimo ? '#2B7157' : '#BD2A34'}" aria-live="polite">${esc(t('Nota: {0} sobre 10', dec(n.nota, 2)) + ' · ' + (n.nota >= CURSO.evaluacion.minimo ? t('llega al 4 para promediar') : t('no llega al 4 para promediar')))}</div><p class="help">${esc(t('{0} aciertos, {1} fallos y {2} en blanco.', n.ac, n.fa, n.bl))}</p>`; })() : `<p class="help">${esc(t('Contestadas: {0} de {1}', Object.keys(X.R).length, qs.length))}</p>`}
    <ol class="fa-sim">${qs.map((q, i) => `<li><p>${esc(enunciado(q))}</p><div class="fa-opc" role="group" aria-label="${esc(t('Pregunta {0}', i + 1))}">${ops(q, i).map(([v, o], j) => { const sel = X.R[i] === v, bien = X.fin && v === q.ok; return `<button type="button" data-q="${i}" data-v="${v}" aria-pressed="${sel}" ${X.fin ? 'disabled' : ''} class="${bien ? 'fa-bien' : X.fin && sel ? 'fa-mal' : ''}"><span class="fa-let">${'ABCDE'[j]}</span><span>${esc(cap(rt(o)))}</span></button>`; }).join('')}</div>${X.fin ? `<p class="help">${esc(solucion(q))}</p>` : ''}</li>`).join('')}</ol>
    <div class="actions">${X.fin ? `<button class="btn btn-primary" type="button" id="simOtro">${esc(t('Hacer otro simulacro'))}</button>` : `<button class="btn btn-primary" type="button" id="simFin">${esc(t('Terminar y corregir'))}</button>`}</div>`;
  box.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { const i = +b.dataset.q, v = b.dataset.v === 'true' ? true : b.dataset.v === 'false' ? false : +b.dataset.v; X.R[i] = X.R[i] === v ? null : v; if (X.R[i] === null) delete X.R[i]; guarda(); pintaSimulacro(); box.querySelector(`[data-q="${i}"][data-v="${b.dataset.v}"]`).focus(); });
  if ($('simFin')) $('simFin').onclick = () => { X.fin = true; guarda(); registro({v: 'simulacro', n: Math.round(notaSimulacro(qs, X.R).nota * 100) / 100}); pintaSimulacro(); window.scrollTo(0, 0); };
  if ($('simOtro')) $('simOtro').onclick = () => { X.seed = Math.floor(Math.random() * 1e9) + 1; X.R = {}; X.fin = false; guarda(); pintaSimulacro(); };
}
