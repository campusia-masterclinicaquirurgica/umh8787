"""Prueba de la interfaz de umh8787 con Chromium e IA simulada:
AXE=/ruta/axe.min.js python3 tests/smoke_test.py [carpeta_capturas]"""
import asyncio, json, os, pathlib, sys, zipfile
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from forja_test import Harness
ROOT = pathlib.Path(__file__).resolve().parent.parent; CAP = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else None
AXE = pathlib.Path(os.environ.get('AXE', '/tmp/ax/node_modules/axe-core/axe.min.js')); LABS = ['tirads', 'bethesda', 'paratiroides', 'men', 'net', 'suprarrenal', 'birads', 'subtipos']; ok = True
def check(n, c, x=''):
    global ok; ok &= bool(c); print('✓' if c else '✕', n, x if not c else '')
FUGA = ''
EXPL = {'tirads': 'Se puntúan la composición, la ecogenicidad, la forma, el margen y los focos; la suma de puntos da el TR; el tamaño en cm marca el umbral de punción o de seguimiento.',
  'bethesda': 'Son seis categorías, de la I a la VI, y el riesgo de malignidad sube de una a otra; en las intermedias se usa estudio molecular o lobectomía, porque la invasión de la cápsula solo se ve en la pieza.',
  'paratiroides': 'Se opera si el calcio supera en 1 mg el límite superior, si la densitometría da un T-score de −2,5 o hay fractura, si el filtrado baja de 60 o hay litiasis, o si tiene menos de 50 años.',
  'men': 'El MEN1 afecta a paratiroides, hipófisis y páncreas; el MEN2 al carcinoma medular y al feocromocitoma por RET; el VHL da hemangioblastoma y carcinoma renal; hace falta estudio genético en la familia.',
  'net': 'Se gradúa por el Ki-67 (cortes del 3 % y del 20 %) y por las mitosis en 2 mm²; manda el más alto; un G3 bien diferenciado no es un carcinoma, lo decide la morfología.',
  'suprarrenal': 'Si es homogénea y tiene 10 UH o menos sin contraste es benigna; con más de 4 cm y heterogénea va a cirugía; siempre metanefrinas y dexametasona; lo dudoso, a comité multidisciplinar.',
  'birads': 'Cada categoría de 0 a 6 tiene su probabilidad de malignidad (2 % o 95 %); la biopsia en 4 y 5 y el control a 6 meses en la 3.',
  'subtipos': 'Se miran los receptores de estrógeno y progesterona, el HER2 con la ISH si es 2+, y el Ki-67 con corte en 20; según el subtipo se elige hormonoterapia, quimioterapia o anti-HER2.'}
async def reply(prov, system, user, info): return ('t', 'Piensa en el Ki-67. ' + FUGA + ' ¿Qué mirarías primero?')
async def axe(p, donde):
    for _ in range(40):
        if not await p.evaluate("!!document.querySelector('#toast.on')"): break
        await p.wait_for_timeout(200)
    await p.wait_for_timeout(600)
    if not AXE.exists(): return print('  (sin axe-core: accesibilidad no comprobada)')
    if not await p.evaluate("typeof axe!=='undefined'"): await p.evaluate(AXE.read_text())
    v = await p.evaluate("axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}).then(r=>r.violations.map(v=>v.id+': '+v.nodes.slice(0,3).map(n=>n.target.join(' ')+' '+(n.any[0]?.message||'')).join(' | ')))")
    check('accesibilidad AA: ' + donde, not v, '\n     ' + '\n     '.join(v))
async def rango(p, sel, v): await p.evaluate("([s,v])=>{const i=document.querySelector(s);i.value=v;i.dispatchEvent(new Event('input'))}", [sel, v])
RIS = """TY  - JOUR
AU  - Cook, Richard J.
AU  - Sackett, David L.
TI  - The number needed to treat: a clinically useful measure of treatment effect
T2  - BMJ
PY  - 1995
VL  - 310
IS  - 6977
SP  - 452
EP  - 4
DO  - 10.1136/bmj.310.6977.452
ER  - 
TY  - JOUR
AU  - Alonso, Pablo
TI  - Una referencia incompleta
ER  - 
"""
async def main():
    global FUGA
    async with Harness(ROOT/'index.html', reply) as h:
        p = h.page; cap = lambda n: h.shot(str(CAP/(n + '.png'))) if CAP else asyncio.sleep(0)
        if CAP: CAP.mkdir(parents=True, exist_ok=True)
        check('CSP bloquea otros orígenes', await h.csp_bloquea()); check('CSP sin bases externas', 'eutils' not in await p.evaluate("document.querySelector('meta[http-equiv=Content-Security-Policy]').content"))
        check('español por defecto', await p.evaluate('LANG') == 'es'); f = await h.faltan_traducciones(); check('no faltan traducciones', f == [], str(f))
        check('figuran los 15 autores, 5 con ORCID', await p.locator('.fa-autor').count() == 15 and await p.locator('.fa-autor a.fa-orcid').count() == 5 and await p.locator('.fa-orcid-pend').count() == 10); await cap('inicio'); await axe(p, 'inicio')
        await h.ctx.set_offline(True)                                   # toda la app funciona sin red
        for i, l in enumerate(LABS):
            await p.evaluate(f"go(hubDe('{l}'))"); check(f'{l}: simulador bloqueado hasta predecir', await p.locator(f'#sim-{l} .fa-velo').count() == 1)
            await p.locator(f'#reto-{l} [data-r]').first.click(); await p.click(f'#reto-{l} [data-conf="2"]'); await p.click(f'#reto-{l} [data-act=predice]')
            S = f'#sim-{l} '; tx = lambda: p.inner_text(S)
            ev = lambda e: p.evaluate(e)
            if l == 'tirads':
                check('tirads: sólido e hipoecoico suma 4 (TR4) y 1,2 cm es seguimiento', '4 puntos' in await tx() and await ev("L(LABS.tirads.cond.seguir)") in await tx())
                await p.click(S + '[data-k=forma][data-v=alto]'); check('tirads: más alto que ancho, 7 puntos (TR5) y punción', '7 puntos' in await tx() and await ev("L(LABS.tirads.cond.paaf)") in await tx())
            elif l == 'bethesda':
                check('bethesda: IV tiene un 30 %', 'Riesgo de malignidad: 30 %' in await tx()); await p.click(S + '[data-k=c][data-v=VI]'); check('bethesda: VI tiene un 97 %', 'Riesgo de malignidad: 97 %' in await tx())
            elif l == 'paratiroides':
                check('paratiroides: sin criterios, vigilancia', 'Sin indicación' in await tx()); await rango(p, S + 'input[data-k=edad]', 45); check('paratiroides: con 45 años, cirugía', 'Indicación de cirugía' in await tx() and 'enos de 50 años' in await tx())
            elif l == 'men':
                check('men: solo hiperparatiroidismo no cumple criterios', 'ningún criterio' in await tx()); await p.click(S + '[data-k=hipofisis][data-v="1"]'); check('men: paratiroides e hipófisis, MEN1', 'MEN1' in await tx())
                await p.click(S + '[data-k=medular][data-v="1"]'); check('men: medular e hiperparatiroidismo, MEN2A y aviso de feocromocitoma', 'MEN2A' in await tx() and 'feocromocitoma' in await tx())
            elif l == 'net':
                check('net: Ki-67 2 % y 5 mitosis es G2', await ev("L(LABS.net.gradoD[2])") in await tx()); await rango(p, S + 'input[data-k=mit]', 0); check('net: sin mitosis, G1', await ev("L(LABS.net.gradoD[1])") in await tx())
            elif l == 'suprarrenal':
                check('suprarrenal: 25 UH y 3 cm va a comité', await ev("L(LABS.suprarrenal.res.comite)") in await tx()); await rango(p, S + 'input[data-k=hu]', 5); check('suprarrenal: 5 UH homogénea, benigna; lavado de adenoma; cortisol suprime', await ev("L(LABS.suprarrenal.res.benigno)") in await tx() and 'Lavado de adenoma' in await tx() and 'Suprime' in await tx())
            elif l == 'birads':
                check('birads: la 3 es control a corto plazo', 'Control a corto plazo' in await tx()); await p.click(S + '[data-k=c][data-v="5"]'); check('birads: la 5 es biopsia', await ev("L(LABS.birads.cond.biopsia)") in await tx())
            elif l == 'subtipos':
                check('subtipos: RE 90, RP 60, HER2 0, Ki-67 10, luminal A', 'Luminal A-like' in await tx()); await rango(p, S + 'input[data-k=ki]', 30); check('subtipos: Ki-67 30, luminal B HER2 negativo', 'Luminal B-like HER2 negativo' in await tx())
                await p.click(S + '[data-k=her2][data-v="3"]'); check('subtipos: HER2 3+, luminal B HER2 positivo', 'Luminal B-like HER2 positivo' in await tx())
            await cap(f'lab{i+1}_{l}'); await axe(p, l + ' (simulador)')
            await p.click(f'#reto-{l} [data-act=comprobado]'); await p.fill(f'#expl-{l}', EXPL[l]); await p.click(f'#reto-{l} [data-act=guardaExpl]')
            n = await p.locator(f'#exc-{l} .fa-chip.ok').count(); check(f'{l}: detecta los conceptos de una buena explicación', n >= 3, str(n)); await p.click(f'#reto-{l} [data-act=aPractica]')
            for k in range(6):
                tipo, sol = await p.evaluate(f"[lab('{l}').cur.reto.tipo, lab('{l}').cur.reto.ok]")
                if tipo == 'num': await p.fill(f'#num-{l}', str(sol).replace('.', ','))
                else: await p.click(f'#reto-{l} [data-r="{str(sol).lower()}"]')
                await p.click(f'#reto-{l} [data-act=responde]')
                if not await p.locator(f'#reto-{l} .fa-fb.ok').count(): check(f'{l}: reto {k} aceptado', False)
                if k < 5: await p.click(f'#reto-{l} [data-act=siguiente]')
            await axe(p, l + ' (práctica)')
        check('48 retos acertados y laboratorios completados', await p.evaluate('hechas().length') == 8)
        # foro y tareas (sin red)
        await p.evaluate('go(HCAS)'); await p.click('#casoBox summary'); await p.click('#csFict'); check('foro: el tema ficticio de tiroides queda puesto', 'lobectomía' in await p.input_value('#cs-pres'))
        larga = ' '.join(['palabra'] * 70)
        for k in ('diag', 'estadio', 'comite', 'seg'): await p.fill('#cs-' + k, larga)
        await p.fill('#cs-refs', 'Haugen BR, et al. 2015 American Thyroid Association management guidelines for adult patients with thyroid nodules. Thyroid. 2016;26:1-133.\nAli SZ, et al. The 2023 Bethesda System for Reporting Thyroid Cytopathology. Thyroid. 2023;33:1039-44.')
        ch = await p.inner_text('#csChk'); check('foro: seis comprobaciones superadas', '6 de 6' in ch, ch)
        await p.click('#casoBox [data-k=tipo][data-v=mam]'); check('foro: cada unidad se guarda aparte', await p.input_value('#cs-pres') == '')
        await p.click('#casoBox [data-k=tipo][data-v=tir]'); check('foro: al volver, tiroides sigue', 'lobectomía' in await p.input_value('#cs-pres'))
        await axe(p, 'foro'); await cap('casos')
        await h.descarga('#csWord', '/tmp/umh8787_foro.docx'); x = zipfile.ZipFile('/tmp/umh8787_foro.docx').read('word/document.xml').decode()
        check('foro en Word: las cuatro unidades y sus apartados', all(k in x for k in ('Tiroides y paratiroides', 'Tumores enteropancreáticos', 'Glándulas suprarrenales', 'Cáncer de mama', 'Argumento contrario')))
        # simulacro: 20 preguntas, +1 / −0,33, mínimo 4
        await p.evaluate('go(HSIM)'); await p.click('#simEmp'); n = await p.locator('#simBox ol.fa-sim > li').count(); check('simulacro: 20 preguntas', n == 20, str(n))
        oks = await p.evaluate("preguntasSimulacro(S.simul.seed).map(q=>q.ok)")
        for i, o in enumerate(oks[:17]): await p.click(f'#simBox [data-q="{i}"][data-v="{str(o).lower()}"]')
        mal = await p.evaluate("(()=>{const q=preguntasSimulacro(S.simul.seed);return q.slice(17,20).map((x,i)=>x.tipo==='vf'?!x.ok:(x.ok+1)%x.opc.length)})()")
        for i, o in enumerate(mal): await p.click(f'#simBox [data-q="{17+i}"][data-v="{str(o).lower()}"]')
        await cap('simulacro'); await axe(p, 'simulacro'); await p.click('#simFin'); tx = await p.inner_text('#simBox'); nota = await p.evaluate("notaSimulacro(preguntasSimulacro(S.simul.seed), S.simul.R).nota")
        check('simulacro: 17 bien y 3 mal (−0,33) dan un 8,005 y llega al 4', abs(nota - 8.005) < 1e-9 and 'llega al 4' in tx and 'no llega' not in tx, tx[:120]); await cap('simulacro_nota'); await axe(p, 'simulacro corregido')
        for n, i in (('ruta', 1), ('progreso', 2), ('profesorado', 'HPROF')): await p.evaluate(f'go({i})'); await cap(n); await axe(p, n)
        await h.ctx.set_offline(False)
        # tutor: la IA intenta revelar la respuesta
        await p.evaluate("localStorage.setItem('ia_openai_key','sk-test');localStorage.setItem(APP+'_prov','openai');const L0=lab('net');L0.cur={reto:nuevoReto('net','grado',77),motivo:'nueva',shown:Date.now(),pistas:0,resp:null,res:null};go(hubDe('net'))")
        FUGA = 'La respuesta es ' + await p.evaluate("okTxt(lab('net').cur.reto)") + '.'
        await p.fill('#tin-net', 'No sé, mi correo es ana@umh.es'); await p.click('#tutor-net [data-tut=envia]'); await p.wait_for_selector('#mEnvio.on'); await p.check('#envioOk'); await p.click('#envioSi'); await h.esp("S.tutor.net&&S.tutor.net.msgs.length===2")
        await p.wait_for_selector('#tmsgs-net .fa-msg.a'); tx = await p.inner_text('#tmsgs-net'); check('el código quita la frase que revela la respuesta', 'La respuesta es' not in tx and 'Ki-67' in tx, tx); check('el correo sale enmascarado', 'ana@umh.es' not in h.seen[-1]['user']); check('el tutor no resuelve los casos evaluables', 'tareas evaluables' in h.seen[-1]['system'] and 'umh8787' in h.seen[-1]['system'])
        # idiomas: todas las pantallas
        for l in ('en', 'pt', 'es'):
            await h.idioma(l); mal = []; hl, hr = await p.evaluate('[HCAS, HSIM]')
            for i in range(await p.evaluate('HPROF') + 1):
                await p.evaluate(f'go({i})'); tx = await p.evaluate("document.querySelector('.screen.on').innerText")
                if 'undefined' in tx or '[object' in tx or 'NaN' in tx: mal.append(i)
                malas = {'en': (' paciente', 'Laboratorio', 'Siguiente', ' los ', ' una ', 'tiroides', 'Tumores', 'Riesgo'), 'pt': (' los ', ' una ', 'Siguiente', 'ción ', 'Tamaño', 'Riesgo')}.get(l, ())
                w = [x for x in malas if x in tx.replace('Asunción', '')]
                if w and i not in (2, hl, hr): mal.append((i, w))
            check(f'todas las pantallas en {l}', not mal, str(mal)); f = await h.faltan_traducciones(); check(f'sin huecos de traducción ({l})', f == [], str(f))
        await h.idioma('en'); await p.evaluate("go(hubDe('subtipos'))"); await cap('en_subtipos'); await h.idioma('es')
        await p.set_viewport_size({'width': 375, 'height': 800}); mal = []
        for i in range(await p.evaluate('HPROF') + 1):
            await p.evaluate(f'go({i})'); await p.wait_for_timeout(80); w = await p.evaluate('document.documentElement.scrollWidth')
            if w > 376: mal.append((i, w))
            await cap(f'movil_{i}')
        check('sin desborde en móvil (375 px)', not mal, str(mal))
        await p.evaluate("S.labs={};guarda();go(0)"); await p.click('#btnEjemplo'); await p.wait_for_timeout(500); check('ejemplo de demostración', await p.evaluate('MODO_DEMO') and await p.evaluate('hechas().length') >= 1); await cap('movil_demo')
        check('sin errores de página', not h.errors, str(h.errors[:5]))
        cdp = await h.ctx.new_cdp_session(p); await cdp.send('Emulation.setCPUThrottlingRate', {'rate': 4}); await p.reload(); t = await p.evaluate("performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd"); check(f'gama baja (CPU ×4): lista en {t/1000:.1f} s', t < 3000)
    print('TODO CORRECTO' if ok else 'HAY FALLOS'); sys.exit(0 if ok else 1)
asyncio.run(main())
