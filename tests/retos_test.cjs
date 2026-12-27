/* Pruebas de los retos, de los cálculos del núcleo, de las referencias y del panel:  node tests/retos_test.cjs */
const fs = require('fs'), vm = require('vm'), path = require('path');
const src = ['curriculum.js', 'labs.js', 'nucleo.js', 'retos.js', 'casos.js'].map(f => fs.readFileSync(path.join(__dirname, '../src', f), 'utf8')).join('\n;\n');
const ctx = vm.createContext({module: {exports: {}}, Math, Number, String, JSON, Object, Array, Set, Date, isFinite, Infinity, NaN, parseFloat, Error, console});
vm.runInContext(src + '\n;globalThis.X = {LABS, MISIONES, TEMAS, RA, CURSO, REFS, PLANTILLAS, TEMA_PL, nuevoReto, corrige, esPregunta, validaLabs, agrega, prePost, ESQUEMA, ROM_BETH, conductaBeth, tiradsPuntos, trDe, conductaTR, indicaParat, sindromes, gradoNET, gradoKi, tacSuprarrenal, cortisolDex, lavado, lavadoAdenoma, conductaBirads, her2Pos, her2Low, subtipo, preguntasSimulacro, notaSimulacro, puntoSim};', ctx);
const X = ctx.X; let fallos = 0; const ok = (c, m) => { if (!c) fallos++; console.log(c ? '✓' : '✕', m); };
const rt = (x, l) => x === null || x === undefined ? '' : typeof x === 'number' ? String(x) : typeof x === 'string' ? x : Array.isArray(x) ? x.map(y => rt(y, l)).join(' · ') : x.j ? x.j.map(y => rt(y, l)).join('; ') : x.t ? fill(x.t[l], x.a, l) : x[l] !== undefined ? x[l] : JSON.stringify(x);
const fill = (s, a, l) => String(s).replace(/\{(\d+)\}/g, (m, i) => a && a[+i] !== undefined ? rt(a[+i], l) : m);
const labs = Object.keys(X.PLANTILLAS), temas = new Set(X.TEMAS.map(t => t.id)), P = [], N = 300; let total = 0;
ok(labs.length === 8 && labs.every(l => X.MISIONES.some(m => m.id === l)), 'ocho laboratorios, uno por misión');
for (const lab of labs) {
  ok(JSON.stringify(Object.keys(X.LABS[lab].retos).sort()) === JSON.stringify(['pre', ...X.PLANTILLAS[lab]].sort()), lab + ': cada plantilla tiene textos y viceversa');
  for (const pl of ['pre', ...X.PLANTILLAS[lab]]) for (let s = 1; s <= N; s++) {
    total++; const r = X.nuevoReto(lab, pl, s * 7919), T = X.LABS[lab].retos[pl], q = m => P.push(`${lab}.${pl}#${s} ${m}`);
    if (JSON.stringify(r) !== JSON.stringify(X.nuevoReto(lab, pl, s * 7919))) q('no determinista');
    if (!temas.has(r.tema) || !X.MISIONES.find(m => m.id === lab).temas.includes(r.tema)) q('tema ' + r.tema);
    for (const l of ['es', 'en', 'pt']) for (const tx of [fill(T.enun[l], r.a, l), fill(T.sol[l], r.solA, l), ...T.pistas.map(p => fill(p[l], r.pistaA, l)), ...(r.opc || []).map(o => rt(o, l))]) if (!tx || /\{\d\}|undefined|NaN|\[object/.test(tx)) q(l + ' hueco: ' + tx);
    if (r.tipo === 'om') { if (new Set(r.opc.map(o => rt(o, 'es'))).size !== r.opc.length) q('opciones repetidas'); if (r.opc.length < 3) q('pocas opciones'); if (!X.corrige(r, r.ok).ok) q('correcta no pasa'); r.opc.forEach((_o, i) => { if (i !== r.ok && X.corrige(r, i).ok) q('mala pasa'); }); }
    else if (r.tipo === 'vf') { if (!X.corrige(r, r.ok).ok || X.corrige(r, !r.ok).ok) q('vf'); }
    else if (!isFinite(r.ok) || !X.corrige(r, String(r.ok).replace('.', ',')).ok || X.corrige(r, r.ok * 1.2 + 3).ok) q('num ' + r.ok);
  }
}
ok(!P.length, `${total} retos generados: deterministas, sin huecos en 3 idiomas, la correcta pasa y las demás no`); P.slice(0, 12).forEach(x => console.log('   ', x));
/* la posición de la correcta no delata la respuesta */
const pos = [0, 0, 0, 0]; for (let s = 1; s < 800; s++) pos[X.nuevoReto('birads', 'cat', s * 31).ok]++; ok(Math.min(...pos) > 140, 'la correcta se reparte entre las cuatro posiciones: ' + pos);
/* cálculos del núcleo contra valores hechos a mano */
const TP = n => X.tiradsPuntos({comp: 'solido', eco: 'hipo', forma: 'ancho', margen: 'liso', focos: [], ...n});
ok(TP({}) === 4 && TP({forma: 'alto'}) === 7 && TP({comp: 'espongiforme', eco: 'anecoico'}) === 0 && TP({focos: ['macro', 'punteado']}) === 8 && [0, 1, 2, 3, 4, 6, 7, 10].map(X.trDe).join() === '1,1,2,3,4,4,5,5', 'puntos y categorías TI-RADS');
ok(X.conductaTR(5, 1) === 'paaf' && X.conductaTR(5, 0.9) === 'seguir' && X.conductaTR(5, 0.4) === 'nada' && X.conductaTR(4, 1.5) === 'paaf' && X.conductaTR(4, 1.4) === 'seguir' && X.conductaTR(3, 2.5) === 'paaf' && X.conductaTR(3, 2.4) === 'seguir' && X.conductaTR(3, 1.4) === 'nada' && X.conductaTR(2, 4) === 'nada', 'umbrales de punción y seguimiento de TI-RADS');
ok(['I', 'II', 'III', 'IV', 'V', 'VI'].map(c => X.ROM_BETH[c]).join() === '13,4,22,30,74,97' && X.conductaBeth('I') === 'repetir' && X.conductaBeth('VI') === 'cirugia', 'riesgos de malignidad de Bethesda 2023');
const IP = o => X.indicaParat(o).join();
ok(IP({}) === '' && IP({edad: 49}) === 'edad' && IP({caExceso: 1.1}) === 'calcio' && IP({caExceso: 1}) === '' && IP({tscore: -2.5}) === 'hueso' && IP({fractura: true}) === 'hueso' && IP({fg: 59}) === 'renal' && IP({caOrina: 260, sexo: 'm'}) === 'orina' && IP({caOrina: 260, sexo: 'h'}) === '' && IP({litiasis: true}) === 'litiasis', 'indicaciones de cirugía del hiperparatiroidismo');
const SD = o => X.sindromes(o).join();
ok(SD({pth: 1, hipofisis: 1}) === 'men1' && SD({pth: 1}) === '' && SD({medular: 1, feo: 1}) === 'men2a' && SD({medular: 1, neuromas: 1}) === 'men2b' && SD({hemangio: 1, renal: 1}) === 'vhl' && SD({feo: 1, pnet: 1}) === '', 'criterios clínicos de MEN y VHL');
ok(X.gradoNET(2, 1) === 1 && X.gradoNET(2, 5) === 2 && X.gradoNET(3, 0) === 2 && X.gradoNET(20, 0) === 2 && X.gradoNET(21, 0) === 3 && X.gradoNET(10, 25) === 3, 'grado OMS: manda el más alto');
ok(X.tacSuprarrenal({hu: 10, tam: 6}) === 'benigno' && X.tacSuprarrenal({hu: 11, tam: 3}) === 'comite' && X.tacSuprarrenal({hu: 25, tam: 5}) === 'cirugia' && X.tacSuprarrenal({hu: 15, tam: 5, homogenea: false}) === 'cirugia' && X.tacSuprarrenal({hu: 15, tam: 5}) === 'comite' && X.cortisolDex(1.8) === 'normal' && X.cortisolDex(1.9) === 'macs', 'incidentaloma suprarrenal (ESE 2023)');
const LV = X.lavado(10, 100, 40); ok(Math.abs(LV.abs - 66.667) < 0.01 && Math.abs(LV.rel - 60) < 1e-9 && X.lavadoAdenoma(LV) && !X.lavadoAdenoma(X.lavado(30, 100, 80)), 'lavado absoluto y relativo');
ok([0, 1, 2, 3, 4, 5, 6].map(X.conductaBirads).join() === 'completar,cribado,cribado,corto,biopsia,biopsia,tratar', 'conducta según BI-RADS');
const SB = o => X.subtipo(o);
ok(SB({re: 90, rp: 50, her2: 0, ki: 10}) === 'lumA' && SB({re: 90, rp: 10, ki: 10}) === 'lumB' && SB({re: 90, rp: 50, ki: 30}) === 'lumB' && SB({re: 90, her2: 3}) === 'lumBher2' && SB({re: 0, rp: 0, her2: 2, ish: true}) === 'her2' && SB({re: 0, rp: 0, her2: 2, ish: false}) === 'tn' && X.her2Low(1, false) && X.her2Low(2, false) && !X.her2Low(0, false) && !X.her2Low(2, true), 'subtipos subrogados y HER2-low');
const qs = X.preguntasSimulacro(12345), R = {}; qs.forEach((q, i) => { if (i < 15) R[i] = q.ok; else if (i < 18) R[i] = q.tipo === 'vf' ? !q.ok : (q.ok + 1) % q.opc.length; });
const n = X.notaSimulacro(qs, R);
ok(qs.length === 20 && qs.every(q => q.tipo === 'om' || q.tipo === 'vf') && JSON.stringify(X.preguntasSimulacro(12345).map(q => q.id)) === JSON.stringify(qs.map(q => q.id)) && n.ac === 15 && n.fa === 3 && n.bl === 2 && Math.abs(n.nota - 7.005) < 1e-9, 'simulacro: 20 preguntas deterministas; 15 aciertos, 3 fallos (−0,33) y 2 en blanco dan un 7,005');
/* panel */
ok(X.validaLabs(JSON.parse(JSON.stringify(X.LABS))).length === 0, 'labs.json original válido'); const roto = JSON.parse(JSON.stringify(X.LABS)); roto.net.retos.grado.enun.en = 'x'; ok(X.validaLabs(roto).length > 0, 'labs.json sin huecos se rechaza');
const reg = {esquema: X.ESQUEMA, pid: 'a', eventos: [{v: 'respuesta', lab: 'fuentes', pl: 'pre', ok: true}], resumen: {pre: 50, post: 80, g: 0.6, dominio: {'1.1': 0.5}}}; const A = X.agrega([reg, reg, {x: 1}]); ok(A.n === 2 && A.descartados === 1 && A.post === 80, 'agregación de registros');
ok(X.RA.length === 1 && X.RA.every(r => r.literal) && X.TEMAS.every(t => X.MISIONES.some(m => m.temas.includes(t.id))), 'el objetivo literal y todos los temas tienen laboratorio');
console.log(fallos ? fallos + ' FALLOS' : 'Todo correcto'); process.exit(fallos ? 1 : 0);
