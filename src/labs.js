/* ══ Textos de los laboratorios: el «JSON del profesorado».
   Todo el texto docente de los 8 laboratorios vive aquí, en español, inglés y portugués. El profesorado puede descargarlo desde el panel
   («labs.json»), corregirlo y volver a cargarlo sin tocar el código: la app lo valida y lo guarda en este navegador.
   Huecos {0}, {1}…: los rellena el código con los datos de cada reto.
   Todo lo que no es literal de la guía UMH es una PROPUESTA pendiente de revisión por el profesorado (meta.aviso). Los pacientes y casos de los laboratorios son FICTICIOS. ══ */
const _ = (es, en, pt) => ({es, en, pt});
const _c = (id, txt, es, en, pt) => ({id, txt, sin: {es: es.split('|'), en: en.split('|'), pt: pt.split('|')}});
const _VF = {enun: _('¿Verdadero o falso? {0}', 'True or false? {0}', 'Verdadeiro ou falso? {0}'), pistas: [_('Busca un ejemplo que contradiga la frase.', 'Look for an example that contradicts the statement.', 'Procure um exemplo que contradiga a frase.')], sol: _('{1}. {2}', '{1}. {2}', '{1}. {2}')};
const _CL = (es, en, pt, pes, pen, ppt) => ({enun: _(es, en, pt), pistas: [_(pes, pen, ppt)], sol: _('{1}. {2}', '{1}. {2}', '{1}. {2}')});
const LABS = {
  meta: {
    version: 1,
    aviso: _('Contenido docente propuesto por el equipo de desarrollo, pendiente de revisión por el profesorado. Los pacientes y casos de los laboratorios son ficticios.', 'Teaching content proposed by the development team, pending review by the teaching staff. The patients and cases in the labs are fictional.', 'Conteúdo didático proposto pela equipa de desenvolvimento, pendente de revisão pelos docentes. Os doentes e casos dos laboratórios são fictícios.'),
    modelo: _('Para aprender: no sustituye a las guías clínicas, a la valoración multidisciplinar ni al criterio de tu tutor.', 'For learning: it does not replace clinical guidelines, multidisciplinary assessment or your tutor’s judgement.', 'Para aprender: não substitui as guias clínicas, a avaliação multidisciplinar nem o critério do seu tutor.'),
    vf: {v: _('Verdadero', 'True', 'Verdadeiro'), f: _('Falso', 'False', 'Falso')}
  },


  /* ── 1 · Nódulo tiroideo: ACR TI-RADS ── */
  tirads: {
    ciclo: {
      experimenta: _('Describe el nódulo (composición, ecogenicidad, forma, margen y focos), mira los puntos y su TR, y cambia el tamaño.', 'Describe the nodule (composition, echogenicity, shape, margin and foci), see the points and its TR, and change the size.', 'Descreva o nódulo (composição, ecogenicidade, forma, margem e focos), veja os pontos e o seu TR, e mude o tamanho.'),
      explica: _('Explica cómo se puntúa un nódulo en TI-RADS y por qué el tamaño decide entre punción, seguimiento o nada.', 'Explain how a nodule is scored in TI-RADS and why size decides between aspiration, follow-up or nothing.', 'Explique como se pontua um nódulo em TI-RADS e porque o tamanho decide entre punção, seguimento ou nada.'),
      conceptos: [
        _c('cinco', _('cinco características', 'five features', 'cinco características'), 'composicion|ecogenicidad|forma|margen|focos', 'composition|echogenicity|shape|margin|foci', 'composicao|ecogenicidade|forma|margem|focos'),
        _c('suma', _('los puntos dan el TR', 'points give the TR', 'os pontos dão o TR'), 'puntos|suma|tr1|tr5|tr4', 'points|sum|tr1|tr5|tr4', 'pontos|soma|tr1|tr5|tr4'),
        _c('tam', _('umbral de tamaño', 'size threshold', 'limiar de tamanho'), 'tamano|cm|umbral|centimetro', 'size|cm|threshold|centimetre', 'tamanho|cm|limiar|centimetro'),
        _c('paaf', _('punción o seguimiento', 'aspiration or follow-up', 'punção ou seguimento'), 'puncion|paaf|seguimiento', 'aspiration|fna|follow-up', 'puncao|paaf|seguimento')
      ]
    },
    comp: {quistico: _('quístico', 'cystic', 'quístico'), espongiforme: _('espongiforme', 'spongiform', 'espongiforme'), mixto: _('mixto quístico-sólido', 'mixed cystic and solid', 'misto quístico-sólido'), solido: _('sólido', 'solid', 'sólido')},
    eco: {anecoico: _('anecoico', 'anechoic', 'anecoico'), hiper: _('hiper o isoecoico', 'hyper- or isoechoic', 'hiper ou isoecoico'), hipo: _('hipoecoico', 'hypoechoic', 'hipoecoico'), muyHipo: _('muy hipoecoico', 'very hypoechoic', 'muito hipoecoico')},
    forma: {ancho: _('más ancho que alto', 'wider than tall', 'mais largo do que alto'), alto: _('más alto que ancho', 'taller than wide', 'mais alto do que largo')},
    margen: {liso: _('margen liso', 'smooth margin', 'margem lisa'), malDef: _('margen mal definido', 'ill-defined margin', 'margem mal definida'), irregular: _('margen lobulado o irregular', 'lobulated or irregular margin', 'margem lobulada ou irregular'), extra: _('extensión extratiroidea', 'extrathyroidal extension', 'extensão extratiroideia')},
    focos: {macro: _('macrocalcificaciones', 'macrocalcifications', 'macrocalcificações'), periferico: _('calcificación periférica', 'peripheral rim calcification', 'calcificação periférica'), punteado: _('focos ecogénicos puntiformes', 'punctate echogenic foci', 'focos ecogénicos punctiformes')},
    sinFocos: _('sin focos ecogénicos', 'no echogenic foci', 'sem focos ecogénicos'),
    tr: {1: _('TR1 benigno', 'TR1 benign', 'TR1 benigno'), 2: _('TR2 no sospechoso', 'TR2 not suspicious', 'TR2 não suspeito'), 3: _('TR3 levemente sospechoso', 'TR3 mildly suspicious', 'TR3 ligeiramente suspeito'), 4: _('TR4 moderadamente sospechoso', 'TR4 moderately suspicious', 'TR4 moderadamente suspeito'), 5: _('TR5 muy sospechoso', 'TR5 highly suspicious', 'TR5 muito suspeito')},
    cond: {paaf: _('Punción (PAAF)', 'Aspiration (FNA)', 'Punção (PAAF)'), seguir: _('Seguimiento ecográfico', 'Ultrasound follow-up', 'Seguimento ecográfico'), nada: _('Ni punción ni seguimiento', 'Neither aspiration nor follow-up', 'Nem punção nem seguimento')},
    nod: _('{0}, {1}, {2}, {3}; {4}', '{0}, {1}, {2}, {3}; {4}', '{0}, {1}, {2}, {3}; {4}'),
    preOp: [_('Seguimiento ecográfico: en TR5 se punciona a partir de 1 cm', 'Ultrasound follow-up: in TR5 aspiration starts at 1 cm', 'Seguimento ecográfico: em TR5 punciona-se a partir de 1 cm'), _('Punción inmediata: es muy sospechoso', 'Immediate aspiration: it is highly suspicious', 'Punção imediata: é muito suspeito'), _('Nada: mide menos de 1 cm', 'Nothing: it is under 1 cm', 'Nada: mede menos de 1 cm'), _('Tiroidectomía total', 'Total thyroidectomy', 'Tiroidectomia total')],
    afirma: [
      {v: true, txt: _('En TI-RADS, los focos ecogénicos puntiformes suman 3 puntos.', 'In TI-RADS, punctate echogenic foci add 3 points.', 'Em TI-RADS, os focos ecogénicos punctiformes somam 3 pontos.'), por: _('Es el foco más sospechoso.', 'They are the most suspicious foci.', 'É o foco mais suspeito.')},
      {v: false, txt: _('Un nódulo espongiforme es sospechoso de malignidad.', 'A spongiform nodule is suspicious for malignancy.', 'Um nódulo espongiforme é suspeito de malignidade.'), por: _('Puntúa 0 en composición: suele ser benigno.', 'It scores 0 for composition: it is usually benign.', 'Pontua 0 na composição: costuma ser benigno.')},
      {v: true, txt: _('Un nódulo TR3 se punciona a partir de 2,5 cm.', 'A TR3 nodule is aspirated from 2.5 cm.', 'Um nódulo TR3 punciona-se a partir de 2,5 cm.'), por: _('Y se sigue desde 1,5 cm.', 'And followed from 1.5 cm.', 'E segue-se a partir de 1,5 cm.')},
      {v: false, txt: _('Todo nódulo TR5 debe puncionarse, mida lo que mida.', 'Every TR5 nodule must be aspirated, whatever its size.', 'Todo o nódulo TR5 deve ser puncionado, meça o que medir.'), por: _('Por debajo de 1 cm se sigue (desde 0,5 cm).', 'Below 1 cm it is followed (from 0.5 cm).', 'Abaixo de 1 cm segue-se (a partir de 0,5 cm).')}
    ],
    retos: {
      pre: {enun: _('Nódulo tiroideo sólido, hipoecoico y más alto que ancho, de 8 mm. ¿Qué haces?', 'A solid, hypoechoic, taller-than-wide thyroid nodule of 8 mm. What do you do?', 'Nódulo tiroideu sólido, hipoecoico e mais alto do que largo, de 8 mm. O que faz?'),
        pistas: [_('Suma los puntos y mira el umbral de tamaño de su TR.', 'Add the points and look at the size threshold for its TR.', 'Some os pontos e veja o limiar de tamanho do seu TR.')], sol: _('Seguimiento: suma 7 (TR5) y en TR5 se punciona desde 1 cm.', 'Follow-up: it scores 7 (TR5), and TR5 is aspirated from 1 cm.', 'Seguimento: soma 7 (TR5) e em TR5 punciona-se a partir de 1 cm.')},
      puntos: {enun: _('Nódulo: {0}. ¿Cuántos puntos TI-RADS suma?', 'Nodule: {0}. How many TI-RADS points?', 'Nódulo: {0}. Quantos pontos TI-RADS soma?'),
        pistas: [_('Composición 0-2, ecogenicidad 0-3, forma 0 o 3, margen 0-3 y focos sumados 0-3 cada uno.', 'Composition 0-2, echogenicity 0-3, shape 0 or 3, margin 0-3 and foci added at 0-3 each.', 'Composição 0-2, ecogenicidade 0-3, forma 0 ou 3, margem 0-3 e focos somados 0-3 cada um.')], sol: _('{1} puntos.', '{1} points.', '{1} pontos.')},
      tr: {enun: _('Nódulo: {0}. ¿Qué categoría TI-RADS es?', 'Nodule: {0}. Which TI-RADS category is it?', 'Nódulo: {0}. Que categoria TI-RADS é?'),
        pistas: [_('0-1 TR1, 2 TR2, 3 TR3, 4-6 TR4, 7 o más TR5.', '0-1 TR1, 2 TR2, 3 TR3, 4-6 TR4, 7 or more TR5.', '0-1 TR1, 2 TR2, 3 TR3, 4-6 TR4, 7 ou mais TR5.')], sol: _('{1} puntos: {2}.', '{1} points: {2}.', '{1} pontos: {2}.')},
      cond: {enun: _('Nódulo {0} de {1} cm. ¿Qué haces?', 'A {0} nodule of {1} cm. What do you do?', 'Nódulo {0} de {1} cm. O que faz?'),
        pistas: [_('Punción desde 2,5 cm en TR3, 1,5 en TR4 y 1 en TR5; seguimiento desde 1,5, 1 y 0,5.', 'Aspiration from 2.5 cm in TR3, 1.5 in TR4 and 1 in TR5; follow-up from 1.5, 1 and 0.5.', 'Punção a partir de 2,5 cm em TR3, 1,5 em TR4 e 1 em TR5; seguimento a partir de 1,5, 1 e 0,5.')], sol: _('{2}.', '{2}.', '{2}.')},
      afirma: _VF
    }
  },

  /* ── 2 · Citología tiroidea: Bethesda 2023 ── */
  bethesda: {
    ciclo: {
      experimenta: _('Elige una categoría de Bethesda y mira su riesgo de malignidad y la conducta propuesta.', 'Choose a Bethesda category and see its risk of malignancy and the suggested next step.', 'Escolha uma categoria de Bethesda e veja o seu risco de malignidade e a conduta proposta.'),
      explica: _('Explica las seis categorías de Bethesda, cómo cambia el riesgo de malignidad y por qué la citología no diagnostica el carcinoma folicular.', 'Explain the six Bethesda categories, how the risk of malignancy changes and why cytology cannot diagnose follicular carcinoma.', 'Explique as seis categorias de Bethesda, como muda o risco de malignidade e porque a citologia não diagnostica o carcinoma folicular.'),
      conceptos: [
        _c('seis', _('seis categorías', 'six categories', 'seis categorias'), 'seis categorias|i a vi|categoria', 'six categories|i to vi|category', 'seis categorias|i a vi|categoria'),
        _c('rom', _('riesgo de malignidad', 'risk of malignancy', 'risco de malignidade'), 'riesgo|malignidad|%', 'risk|malignancy|%', 'risco|malignidade|%'),
        _c('mol', _('molecular o lobectomía', 'molecular testing or lobectomy', 'molecular ou lobectomia'), 'molecular|lobectomia|repetir', 'molecular|lobectomy|repeat', 'molecular|lobectomia|repetir'),
        _c('fol', _('invasión en la pieza', 'invasion in the specimen', 'invasão na peça'), 'folicular|capsula|invasion|pieza', 'follicular|capsul|invasion|specimen', 'folicular|capsula|invasao|peca')
      ]
    },
    cat: {I: _('I · No diagnóstica', 'I · Nondiagnostic', 'I · Não diagnóstica'), II: _('II · Benigna', 'II · Benign', 'II · Benigna'), III: _('III · Atipia de significado incierto', 'III · Atypia of undetermined significance', 'III · Atipia de significado indeterminado'), IV: _('IV · Neoplasia folicular', 'IV · Follicular neoplasm', 'IV · Neoplasia folicular'), V: _('V · Sospechosa de malignidad', 'V · Suspicious for malignancy', 'V · Suspeita de malignidade'), VI: _('VI · Maligna', 'VI · Malignant', 'VI · Maligna')},
    cond: {repetir: _('Repetir la PAAF guiada por ecografía', 'Repeat ultrasound-guided FNA', 'Repetir a PAAF guiada por ecografia'), seguir: _('Seguimiento clínico y ecográfico', 'Clinical and ultrasound follow-up', 'Seguimento clínico e ecográfico'), repetirMol: _('Repetir PAAF, estudio molecular, lobectomía diagnóstica o vigilancia', 'Repeat FNA, molecular testing, diagnostic lobectomy or surveillance', 'Repetir PAAF, estudo molecular, lobectomia diagnóstica ou vigilância'), molLob: _('Estudio molecular o lobectomía diagnóstica', 'Molecular testing or diagnostic lobectomy', 'Estudo molecular ou lobectomia diagnóstica'), molCir: _('Estudio molecular, lobectomía o tiroidectomía casi total', 'Molecular testing, lobectomy or near-total thyroidectomy', 'Estudo molecular, lobectomia ou tiroidectomia quase total'), cirugia: _('Lobectomía o tiroidectomía casi total', 'Lobectomy or near-total thyroidectomy', 'Lobectomia ou tiroidectomia quase total')},
    casos: [
      {k: 'I', txt: _('Muestra con muy pocas células foliculares, por debajo del mínimo de grupos exigido.', 'Sample with very few follicular cells, below the required minimum of groups.', 'Amostra com muito poucas células foliculares, abaixo do mínimo de grupos exigido.'), por: _('No diagnóstica.', 'Nondiagnostic.', 'Não diagnóstica.')},
      {k: 'II', txt: _('Abundante coloide con macrófagos y células foliculares benignas.', 'Abundant colloid with macrophages and benign follicular cells.', 'Abundante coloide com macrófagos e células foliculares benignas.'), por: _('Nódulo coloide benigno.', 'Benign colloid nodule.', 'Nódulo coloide benigno.')},
      {k: 'III', txt: _('Atipia nuclear focal que no basta para llamarla sospechosa.', 'Focal nuclear atypia not enough to call it suspicious.', 'Atipia nuclear focal que não basta para a chamar suspeita.'), por: _('Atipia de significado incierto.', 'Atypia of undetermined significance.', 'Atipia de significado indeterminado.')},
      {k: 'IV', txt: _('Celularidad alta con patrón microfolicular y escaso coloide.', 'High cellularity with a microfollicular pattern and scant colloid.', 'Celularidade alta com padrão microfolicular e escasso coloide.'), por: _('Neoplasia folicular.', 'Follicular neoplasm.', 'Neoplasia folicular.')},
      {k: 'V', txt: _('Algunos rasgos nucleares de carcinoma papilar, sin bastar para confirmarlo.', 'Some nuclear features of papillary carcinoma, not enough to confirm it.', 'Alguns traços nucleares de carcinoma papilar, sem bastar para o confirmar.'), por: _('Sospechosa de malignidad.', 'Suspicious for malignancy.', 'Suspeita de malignidade.')},
      {k: 'VI', txt: _('Núcleos con pseudoinclusiones, surcos y cuerpos de psamoma típicos de carcinoma papilar.', 'Nuclei with pseudoinclusions, grooves and psammoma bodies typical of papillary carcinoma.', 'Núcleos com pseudoinclusões, sulcos e corpos de psamoma típicos de carcinoma papilar.'), por: _('Maligna.', 'Malignant.', 'Maligna.')}
    ],
    preOp: [_('Porque la malignidad depende de la invasión de la cápsula o de los vasos, que solo se ve en la pieza', 'Because malignancy depends on capsular or vascular invasion, seen only in the specimen', 'Porque a malignidade depende da invasão da cápsula ou dos vasos, que só se vê na peça'), _('Porque la muestra es insuficiente', 'Because the sample is insufficient', 'Porque a amostra é insuficiente'), _('Porque siempre es benigna', 'Because it is always benign', 'Porque é sempre benigna'), _('Porque hay que repetir la punción tres veces', 'Because the aspiration must be repeated three times', 'Porque há que repetir a punção três vezes')],
    afirma: [
      {v: true, txt: _('En Bethesda 2023, la categoría III se llama atipia de significado incierto.', 'In Bethesda 2023, category III is called atypia of undetermined significance.', 'Em Bethesda 2023, a categoria III chama-se atipia de significado indeterminado.'), por: _('Abreviada AUS.', 'Abbreviated AUS.', 'Abreviada AUS.')},
      {v: false, txt: _('Un Bethesda II tiene un riesgo de malignidad del 20 %.', 'A Bethesda II has a 20% risk of malignancy.', 'Um Bethesda II tem um risco de malignidade de 20 %.'), por: _('Ronda el 4 %.', 'It is around 4%.', 'Ronda os 4 %.')},
      {v: true, txt: _('La citología no distingue el adenoma folicular del carcinoma folicular.', 'Cytology cannot tell follicular adenoma from follicular carcinoma.', 'A citologia não distingue o adenoma folicular do carcinoma folicular.'), por: _('Hace falta ver invasión en la pieza.', 'Invasion must be seen in the specimen.', 'É preciso ver invasão na peça.')},
      {v: false, txt: _('Un Bethesda I indica un nódulo benigno.', 'A Bethesda I means a benign nodule.', 'Um Bethesda I indica um nódulo benigno.'), por: _('Es una muestra no diagnóstica: hay que repetir.', 'It is a nondiagnostic sample: it must be repeated.', 'É uma amostra não diagnóstica: há que repetir.')}
    ],
    retos: {
      pre: {enun: _('Una PAAF tiroidea informa «neoplasia folicular» (Bethesda IV). ¿Por qué no basta la citología para decir si es maligna?', 'A thyroid FNA reports “follicular neoplasm” (Bethesda IV). Why is cytology not enough to say whether it is malignant?', 'Uma PAAF tiroideia relata «neoplasia folicular» (Bethesda IV). Porque não basta a citologia para dizer se é maligna?'),
        pistas: [_('Piensa en qué diferencia un adenoma de un carcinoma folicular.', 'Think about what separates a follicular adenoma from a carcinoma.', 'Pense no que distingue um adenoma de um carcinoma folicular.')], sol: _('Porque se necesita ver invasión capsular o vascular en la pieza quirúrgica.', 'Because capsular or vascular invasion must be seen in the surgical specimen.', 'Porque é preciso ver invasão capsular ou vascular na peça cirúrgica.')},
      cat: _CL('¿Qué categoría de Bethesda es? {0}', 'Which Bethesda category is it? {0}', 'Que categoria de Bethesda é? {0}', 'Fíjate en la celularidad y en los rasgos nucleares.', 'Look at cellularity and nuclear features.', 'Repare na celularidade e nos traços nucleares.'),
      rom: {enun: _('¿Qué riesgo medio de malignidad tiene un Bethesda {0}?', 'What is the mean risk of malignancy of a Bethesda {0}?', 'Que risco médio de malignidade tem um Bethesda {0}?'),
        pistas: [_('Sube de II a VI; la I no es diagnóstica.', 'It rises from II to VI; I is nondiagnostic.', 'Sobe de II a VI; a I não é diagnóstica.')], sol: _('Un {1} %.', '{1}%.', 'Cerca de {1} %.')},
      cond: {enun: _('Citología {0}. ¿Qué conducta propone Bethesda 2023?', 'Cytology {0}. What does Bethesda 2023 suggest?', 'Citologia {0}. Que conduta propõe Bethesda 2023?'),
        pistas: [_('Cuanto más alto el riesgo, más cerca de la cirugía.', 'The higher the risk, the closer to surgery.', 'Quanto mais alto o risco, mais perto da cirurgia.')], sol: _('{1}.', '{1}.', '{1}.')},
      afirma: _VF
    }
  },

  /* ── 3 · Hiperparatiroidismo primario: indicaciones de cirugía ── */
  paratiroides: {
    ciclo: {
      experimenta: _('Cambia el calcio, la densitometría, el filtrado, la calciuria, la litiasis y la edad, y mira qué indicaciones de cirugía se cumplen.', 'Change calcium, densitometry, filtration, urine calcium, stones and age, and see which surgical indications are met.', 'Mude o cálcio, a densitometria, a filtração, a calciúria, a litíase e a idade, e veja que indicações cirúrgicas se cumprem.'),
      explica: _('Explica cuándo se opera un hiperparatiroidismo primario asintomático y por qué basta una sola indicación.', 'Explain when asymptomatic primary hyperparathyroidism is operated on and why one indication is enough.', 'Explique quando se opera um hiperparatiroidismo primário assintomático e porque basta uma só indicação.'),
      conceptos: [
        _c('ca', _('calcio > 1 mg/dL sobre el límite', 'calcium > 1 mg/dL above the limit', 'cálcio > 1 mg/dL acima do limite'), 'calcio|1 mg|limite superior', 'calcium|1 mg|upper limit', 'calcio|1 mg|limite superior'),
        _c('hueso', _('hueso: T-score o fractura', 'bone: T-score or fracture', 'osso: T-score ou fratura'), 'densitometria|t-score|2,5|fractura|osteoporosis', 'densitometry|t-score|2.5|fracture|osteoporosis', 'densitometria|t-score|2,5|fratura|osteoporose'),
        _c('rinon', _('riñón: filtrado, calciuria o litiasis', 'kidney: filtration, urine calcium or stones', 'rim: filtração, calciúria ou litíase'), 'filtrado|60|litiasis|hipercalciuria|rinon', 'filtration|gfr|60|stones|hypercalciuria|kidney', 'filtracao|60|litiase|hipercalciuria|rim'),
        _c('edad', _('menos de 50 años', 'under 50', 'menos de 50 anos'), '50|edad|joven', '50|age|young', '50|idade|jovem')
      ]
    },
    ind: {sintomas: _('enfermedad sintomática', 'symptomatic disease', 'doença sintomática'), calcio: _('calcio más de 1 mg/dL por encima del límite', 'calcium over 1 mg/dL above the limit', 'cálcio mais de 1 mg/dL acima do limite'), hueso: _('T-score ≤ −2,5 o fractura vertebral', 'T-score ≤ −2.5 or vertebral fracture', 'T-score ≤ −2,5 ou fratura vertebral'), renal: _('filtrado glomerular < 60 mL/min', 'glomerular filtration < 60 mL/min', 'filtração glomerular < 60 mL/min'), orina: _('hipercalciuria (> 250 mg/24 h en mujeres, > 300 en hombres)', 'hypercalciuria (> 250 mg/24 h in women, > 300 in men)', 'hipercalciúria (> 250 mg/24 h nas mulheres, > 300 nos homens)'), litiasis: _('litiasis renal o nefrocalcinosis', 'kidney stones or nephrocalcinosis', 'litíase renal ou nefrocalcinose'), edad: _('menos de 50 años', 'under 50 years old', 'menos de 50 anos')},
    sexo: {m: _('mujer', 'woman', 'mulher'), h: _('hombre', 'man', 'homem')},
    pac: _('{0} de {1} años, sin síntomas; calcio {2} mg/dL sobre el límite; T-score más bajo {3}; filtrado {4} mL/min; calciuria {5} mg/24 h; {6}', '{0}, {1} years old, with no symptoms; calcium {2} mg/dL above the limit; lowest T-score {3}; filtration {4} mL/min; urine calcium {5} mg/24 h; {6}', '{0} de {1} anos, sem sintomas; cálcio {2} mg/dL acima do limite; T-score mais baixo {3}; filtração {4} mL/min; calciúria {5} mg/24 h; {6}'),
    lit: {si: _('con litiasis renal', 'with kidney stones', 'com litíase renal'), no: _('sin litiasis', 'no stones', 'sem litíase')},
    preOp: [_('Sí: por tener menos de 50 años', 'Yes: because she is under 50', 'Sim: por ter menos de 50 anos'), _('No: es asintomática', 'No: she is asymptomatic', 'Não: é assintomática'), _('No: el calcio está poco elevado', 'No: calcium is only slightly raised', 'Não: o cálcio está pouco elevado'), _('Solo si aparece una litiasis', 'Only if a stone appears', 'Só se aparecer uma litíase')],
    afirma: [
      {v: true, txt: _('Todo hiperparatiroidismo primario sintomático tiene indicación de cirugía.', 'All symptomatic primary hyperparathyroidism has an indication for surgery.', 'Todo o hiperparatiroidismo primário sintomático tem indicação cirúrgica.'), por: _('Las indicaciones son para los asintomáticos.', 'The indications are for asymptomatic patients.', 'As indicações são para os assintomáticos.')},
      {v: false, txt: _('La edad no cuenta para indicar la cirugía.', 'Age does not count when indicating surgery.', 'A idade não conta para indicar a cirurgia.'), por: _('Tener menos de 50 años es indicación.', 'Being under 50 is an indication.', 'Ter menos de 50 anos é indicação.')},
      {v: true, txt: _('Una fractura vertebral, aunque no dé síntomas, es indicación de cirugía.', 'A vertebral fracture, even without symptoms, is an indication for surgery.', 'Uma fratura vertebral, mesmo sem sintomas, é indicação cirúrgica.'), por: _('Se busca con imagen de la columna.', 'It is looked for with spine imaging.', 'Procura-se com imagem da coluna.')},
      {v: false, txt: _('La cirugía solo está indicada con un calcio por encima de 12 mg/dL.', 'Surgery is only indicated with calcium above 12 mg/dL.', 'A cirurgia só está indicada com cálcio acima de 12 mg/dL.'), por: _('El criterio es más de 1 mg/dL sobre el límite superior.', 'The criterion is over 1 mg/dL above the upper limit.', 'O critério é mais de 1 mg/dL acima do limite superior.')}
    ],
    retos: {
      pre: {enun: _('Mujer de 45 años con hiperparatiroidismo primario asintomático, calcio 0,6 mg/dL por encima del límite y densitometría normal. ¿Tiene indicación de cirugía?', 'A 45-year-old woman with asymptomatic primary hyperparathyroidism, calcium 0.6 mg/dL above the limit and normal densitometry. Is surgery indicated?', 'Mulher de 45 anos com hiperparatiroidismo primário assintomático, cálcio 0,6 mg/dL acima do limite e densitometria normal. Tem indicação cirúrgica?'),
        pistas: [_('Repasa todas las indicaciones, no solo el calcio.', 'Go through every indication, not just calcium.', 'Reveja todas as indicações, não só o cálcio.')], sol: _('Sí: tener menos de 50 años basta.', 'Yes: being under 50 is enough.', 'Sim: ter menos de 50 anos basta.')},
      motivo: {enun: _('{0}. ¿Qué indicación de cirugía cumple?', '{0}. Which surgical indication is met?', '{0}. Que indicação cirúrgica cumpre?'),
        pistas: [_('Calcio > 1 sobre el límite, T-score ≤ −2,5, filtrado < 60, calciuria alta, litiasis o menos de 50 años.', 'Calcium > 1 above the limit, T-score ≤ −2.5, filtration < 60, high urine calcium, stones or under 50.', 'Cálcio > 1 acima do limite, T-score ≤ −2,5, filtração < 60, calciúria alta, litíase ou menos de 50 anos.')], sol: _('{1}.', '{1}.', '{1}.')},
      n: {enun: _('{0}. ¿Cuántas indicaciones de cirugía cumple?', '{0}. How many surgical indications are met?', '{0}. Quantas indicações cirúrgicas cumpre?'),
        pistas: [_('Revisa una a una: calcio, hueso, filtrado, calciuria, litiasis y edad.', 'Check one by one: calcium, bone, filtration, urine calcium, stones and age.', 'Reveja uma a uma: cálcio, osso, filtração, calciúria, litíase e idade.')], sol: _('{1}.', '{1}.', '{1}.')},
      afirma: _VF
    }
  },

  /* ── 4 · Síndromes hereditarios: MEN y VHL ── */
  men: {
    ciclo: {
      experimenta: _('Marca los tumores y rasgos de un paciente o su familia y mira qué síndromes encajan.', 'Tick a patient’s or family’s tumours and features and see which syndromes fit.', 'Marque os tumores e traços de um doente ou da sua família e veja que síndromes encaixam.'),
      explica: _('Explica qué tumores definen el MEN1, el MEN2A, el MEN2B y el von Hippel-Lindau, qué gen se estudia y qué hay que descartar antes de operar.', 'Explain which tumours define MEN1, MEN2A, MEN2B and von Hippel-Lindau, which gene is tested and what must be ruled out before surgery.', 'Explique que tumores definem a MEN1, a MEN2A, a MEN2B e a von Hippel-Lindau, que gene se estuda e o que há que excluir antes de operar.'),
      conceptos: [
        _c('men1', _('MEN1: paratiroides, hipófisis y páncreas', 'MEN1: parathyroid, pituitary and pancreas', 'MEN1: paratiroides, hipófise e pâncreas'), 'paratiroides|hipofisis|pancreas|men1', 'parathyroid|pituitary|pancreas|men1', 'paratiroides|hipofise|pancreas|men1'),
        _c('men2', _('MEN2: medular, feocromocitoma y RET', 'MEN2: medullary, pheochromocytoma and RET', 'MEN2: medular, feocromocitoma e RET'), 'medular|feocromocitoma|ret|men2', 'medullary|pheochromocytoma|ret|men2', 'medular|feocromocitoma|ret|men2'),
        _c('vhl', _('VHL', 'VHL', 'VHL'), 'hemangioblastoma|renal|vhl|von hippel', 'haemangioblastoma|hemangioblastoma|renal|vhl|von hippel', 'hemangioblastoma|renal|vhl|von hippel'),
        _c('fam', _('estudio genético familiar', 'family genetic testing', 'estudo genético familiar'), 'genetico|familia|cribado|portadores', 'genetic|family|screening|carriers', 'genetico|familia|rastreio|portadores')
      ]
    },
    rasgo: {pth: _('hiperparatiroidismo', 'hyperparathyroidism', 'hiperparatiroidismo'), hipofisis: _('adenoma hipofisario', 'pituitary adenoma', 'adenoma hipofisário'), pnet: _('tumor neuroendocrino pancreático', 'pancreatic neuroendocrine tumour', 'tumor neuroendócrino pancreático'), medular: _('carcinoma medular de tiroides', 'medullary thyroid carcinoma', 'carcinoma medular da tiroide'), feo: _('feocromocitoma', 'pheochromocytoma', 'feocromocitoma'), neuromas: _('neuromas mucosos', 'mucosal neuromas', 'neuromas mucosos'), marfanoide: _('hábito marfanoide', 'marfanoid habitus', 'hábito marfanoide'), hemangio: _('hemangioblastomas', 'haemangioblastomas', 'hemangioblastomas'), renal: _('carcinoma renal de células claras', 'clear cell renal carcinoma', 'carcinoma renal de células claras')},
    sind: {men1: _('MEN1', 'MEN1', 'MEN1'), men2a: _('MEN2A', 'MEN2A', 'MEN2A'), men2b: _('MEN2B', 'MEN2B', 'MEN2B'), vhl: _('Von Hippel-Lindau', 'Von Hippel-Lindau', 'Von Hippel-Lindau')},
    gen: {MEN1: _('gen MEN1 (menina)', 'MEN1 gene (menin)', 'gene MEN1 (menina)'), RET: _('protooncogén RET', 'RET proto-oncogene', 'proto-oncogene RET'), VHL: _('gen VHL', 'VHL gene', 'gene VHL'), SDHB: _('gen SDHB', 'SDHB gene', 'gene SDHB')},
    ninguno: _('Con estos datos no se cumple ningún criterio clínico: valora el estudio genético si la historia familiar lo sugiere.', 'With these data no clinical criterion is met: consider genetic testing if the family history suggests it.', 'Com estes dados não se cumpre nenhum critério clínico: considere o estudo genético se a história familiar o sugerir.'),
    casos: [
      {k: 'men1', txt: _('Hiperparatiroidismo, prolactinoma y gastrinoma en el mismo paciente.', 'Hyperparathyroidism, prolactinoma and gastrinoma in the same patient.', 'Hiperparatiroidismo, prolactinoma e gastrinoma no mesmo doente.'), por: _('Las tres «P»: paratiroides, pituitaria y páncreas.', 'The three “P”s: parathyroid, pituitary and pancreas.', 'Os três «P»: paratiroides, pituitária e pâncreas.')},
      {k: 'men1', txt: _('Insulinoma con hipercalcemia por hiperparatiroidismo.', 'Insulinoma with hypercalcaemia from hyperparathyroidism.', 'Insulinoma com hipercalcemia por hiperparatiroidismo.'), por: _('Dos de los tres tumores del MEN1.', 'Two of the three MEN1 tumours.', 'Dois dos três tumores da MEN1.')},
      {k: 'men2a', txt: _('Carcinoma medular de tiroides, feocromocitoma e hiperparatiroidismo.', 'Medullary thyroid carcinoma, pheochromocytoma and hyperparathyroidism.', 'Carcinoma medular da tiroide, feocromocitoma e hiperparatiroidismo.'), por: _('Tríada del MEN2A.', 'The MEN2A triad.', 'Tríade da MEN2A.')},
      {k: 'men2b', txt: _('Carcinoma medular en un joven con neuromas en labios y lengua y hábito marfanoide.', 'Medullary carcinoma in a young person with lip and tongue neuromas and marfanoid habitus.', 'Carcinoma medular num jovem com neuromas nos lábios e língua e hábito marfanoide.'), por: _('Rasgos del MEN2B.', 'MEN2B features.', 'Traços da MEN2B.')},
      {k: 'vhl', txt: _('Hemangioblastoma cerebeloso, carcinoma renal de células claras y feocromocitoma.', 'Cerebellar haemangioblastoma, clear cell renal carcinoma and pheochromocytoma.', 'Hemangioblastoma cerebeloso, carcinoma renal de células claras e feocromocitoma.'), por: _('Von Hippel-Lindau.', 'Von Hippel-Lindau.', 'Von Hippel-Lindau.')},
      {k: 'vhl', txt: _('Tumor neuroendocrino pancreático y hemangioblastomas de retina en una familia con cáncer renal.', 'Pancreatic neuroendocrine tumour and retinal haemangioblastomas in a family with kidney cancer.', 'Tumor neuroendócrino pancreático e hemangioblastomas da retina numa família com cancro renal.'), por: _('Von Hippel-Lindau.', 'Von Hippel-Lindau.', 'Von Hippel-Lindau.')}
    ],
    preOp: [_('Un feocromocitoma', 'A pheochromocytoma', 'Um feocromocitoma'), _('Un prolactinoma', 'A prolactinoma', 'Um prolactinoma'), _('Un insulinoma', 'An insulinoma', 'Um insulinoma'), _('Un carcinoma renal', 'A renal carcinoma', 'Um carcinoma renal')],
    afirma: [
      {v: true, txt: _('En el MEN2 hay que descartar un feocromocitoma antes de operar el tiroides.', 'In MEN2 a pheochromocytoma must be ruled out before thyroid surgery.', 'Na MEN2 há que excluir um feocromocitoma antes de operar a tiroide.'), por: _('Una crisis hipertensiva en la anestesia puede ser mortal.', 'A hypertensive crisis under anaesthesia can be fatal.', 'Uma crise hipertensiva na anestesia pode ser mortal.')},
      {v: false, txt: _('El MEN1 se debe a mutaciones del protooncogén RET.', 'MEN1 is caused by mutations of the RET proto-oncogene.', 'A MEN1 deve-se a mutações do proto-oncogene RET.'), por: _('Se debe al gen MEN1 (menina); RET es del MEN2.', 'It is caused by the MEN1 gene (menin); RET belongs to MEN2.', 'Deve-se ao gene MEN1 (menina); RET é da MEN2.')},
      {v: true, txt: _('El MEN2B asocia neuromas mucosos y hábito marfanoide.', 'MEN2B combines mucosal neuromas and a marfanoid habitus.', 'A MEN2B associa neuromas mucosos e hábito marfanoide.'), por: _('Y un carcinoma medular precoz.', 'And early medullary carcinoma.', 'E um carcinoma medular precoce.')},
      {v: false, txt: _('En el MEN2A, el hiperparatiroidismo es el componente casi constante.', 'In MEN2A, hyperparathyroidism is the almost constant component.', 'Na MEN2A, o hiperparatiroidismo é o componente quase constante.'), por: _('Lo casi constante es el carcinoma medular.', 'The almost constant component is medullary carcinoma.', 'O quase constante é o carcinoma medular.')}
    ],
    retos: {
      pre: {enun: _('Un paciente con carcinoma medular de tiroides tiene una mutación de RET. ¿Qué hay que descartar antes de operarle el tiroides?', 'A patient with medullary thyroid carcinoma has a RET mutation. What must be ruled out before thyroid surgery?', 'Um doente com carcinoma medular da tiroide tem uma mutação de RET. O que há que excluir antes de lhe operar a tiroide?'),
        pistas: [_('Piensa en lo que puede dar una crisis en la anestesia.', 'Think about what can cause a crisis under anaesthesia.', 'Pense no que pode dar uma crise na anestesia.')], sol: _('Un feocromocitoma: se opera primero, con bloqueo alfa.', 'A pheochromocytoma: it is operated on first, with alpha blockade.', 'Um feocromocitoma: opera-se primeiro, com bloqueio alfa.')},
      sind: _CL('¿Qué síndrome encaja? {0}', 'Which syndrome fits? {0}', 'Que síndrome encaixa? {0}', 'Busca la combinación característica de tumores.', 'Look for the characteristic combination of tumours.', 'Procure a combinação característica de tumores.'),
      gen: {enun: _('¿Qué gen se estudia ante una sospecha de {0}?', 'Which gene is tested when {0} is suspected?', 'Que gene se estuda perante uma suspeita de {0}?'),
        pistas: [_('El MEN2A y el MEN2B comparten gen.', 'MEN2A and MEN2B share a gene.', 'A MEN2A e a MEN2B partilham gene.')], sol: _('{1}.', '{1}.', '{1}.')},
      afirma: _VF
    }
  },

  /* ── 5 · Tumor neuroendocrino pancreático: grado de la OMS ── */
  net: {
    ciclo: {
      experimenta: _('Mueve el Ki-67 y las mitosis y mira el grado que da cada uno y el grado final.', 'Move Ki-67 and mitoses and see the grade each gives and the final grade.', 'Mova o Ki-67 e as mitoses e veja o grau que cada um dá e o grau final.'),
      explica: _('Explica cómo se gradúa un tumor neuroendocrino bien diferenciado, qué manda si el Ki-67 y las mitosis no coinciden y en qué se diferencia del carcinoma neuroendocrino.', 'Explain how a well-differentiated neuroendocrine tumour is graded, which counts when Ki-67 and mitoses disagree and how it differs from neuroendocrine carcinoma.', 'Explique como se gradua um tumor neuroendócrino bem diferenciado, o que conta se o Ki-67 e as mitoses não coincidem e em que difere do carcinoma neuroendócrino.'),
      conceptos: [
        _c('ki', _('Ki-67: 3 y 20 %', 'Ki-67: 3 and 20%', 'Ki-67: 3 e 20 %'), 'ki-67|ki67|proliferacion|3 %|20 %', 'ki-67|ki67|proliferation|3%|20%', 'ki-67|ki67|proliferacao|3 %|20 %'),
        _c('mit', _('mitosis por 2 mm²', 'mitoses per 2 mm²', 'mitoses por 2 mm²'), 'mitosis|2 mm', 'mitoses|mitosis|2 mm', 'mitoses|2 mm'),
        _c('alto', _('manda el más alto', 'the higher one counts', 'conta o mais alto'), 'mas alto|el peor|manda|mayor', 'higher|worst|highest', 'mais alto|o pior|maior'),
        _c('dif', _('diferenciación', 'differentiation', 'diferenciação'), 'bien diferenciado|carcinoma|morfologia|g3', 'well differentiated|carcinoma|morphology|g3', 'bem diferenciado|carcinoma|morfologia|g3')
      ]
    },
    grado: {1: _('G1', 'G1', 'G1'), 2: _('G2', 'G2', 'G2'), 3: _('G3', 'G3', 'G3')},
    gradoD: {1: _('G1: Ki-67 < 3 % y < 2 mitosis', 'G1: Ki-67 < 3% and < 2 mitoses', 'G1: Ki-67 < 3 % e < 2 mitoses'), 2: _('G2: Ki-67 3-20 % o 2-20 mitosis', 'G2: Ki-67 3-20% or 2-20 mitoses', 'G2: Ki-67 3-20 % ou 2-20 mitoses'), 3: _('G3: Ki-67 > 20 % o > 20 mitosis', 'G3: Ki-67 > 20% or > 20 mitoses', 'G3: Ki-67 > 20 % ou > 20 mitoses')},
    preOp: [_('G2: manda el más alto', 'G2: the higher one counts', 'G2: conta o mais alto'), _('G1: manda el Ki-67', 'G1: Ki-67 counts', 'G1: conta o Ki-67'), _('G3', 'G3', 'G3'), _('No se puede graduar', 'It cannot be graded', 'Não se pode graduar')],
    afirma: [
      {v: true, txt: _('Un tumor bien diferenciado con Ki-67 del 30 % es un TNE G3, no un carcinoma neuroendocrino.', 'A well-differentiated tumour with Ki-67 of 30% is a G3 NET, not a neuroendocrine carcinoma.', 'Um tumor bem diferenciado com Ki-67 de 30 % é um TNE G3, não um carcinoma neuroendócrino.'), por: _('El carcinoma es pobremente diferenciado: decide la morfología.', 'The carcinoma is poorly differentiated: morphology decides.', 'O carcinoma é pouco diferenciado: decide a morfologia.')},
      {v: false, txt: _('El grado se decide solo por el número de mitosis.', 'Grade is decided by mitotic count alone.', 'O grau decide-se só pelo número de mitoses.'), por: _('Cuentan el Ki-67 y las mitosis; manda el más alto.', 'Ki-67 and mitoses both count; the higher one wins.', 'Contam o Ki-67 e as mitoses; conta o mais alto.')},
      {v: true, txt: _('El insulinoma es el tumor neuroendocrino pancreático funcionante más frecuente.', 'Insulinoma is the most common functioning pancreatic neuroendocrine tumour.', 'O insulinoma é o tumor neuroendócrino pancreático funcionante mais frequente.'), por: _('Suele ser pequeño y benigno.', 'It is usually small and benign.', 'Costuma ser pequeno e benigno.')},
      {v: false, txt: _('Una cromogranina A normal descarta un tumor neuroendocrino.', 'A normal chromogranin A rules out a neuroendocrine tumour.', 'Uma cromogranina A normal exclui um tumor neuroendócrino.'), por: _('Puede ser normal, sobre todo en tumores pequeños.', 'It can be normal, especially in small tumours.', 'Pode ser normal, sobretudo em tumores pequenos.')}
    ],
    retos: {
      pre: {enun: _('Un tumor neuroendocrino pancreático tiene un Ki-67 del 2 % y 5 mitosis por 2 mm². ¿Qué grado tiene?', 'A pancreatic neuroendocrine tumour has Ki-67 of 2% and 5 mitoses per 2 mm². What grade is it?', 'Um tumor neuroendócrino pancreático tem Ki-67 de 2 % e 5 mitoses por 2 mm². Que grau tem?'),
        pistas: [_('Gradúa con cada dato por separado.', 'Grade with each value separately.', 'Gradue com cada dado em separado.')], sol: _('G2: por mitosis es G2 y manda el más alto.', 'G2: by mitoses it is G2, and the higher one counts.', 'G2: pelas mitoses é G2 e conta o mais alto.')},
      grado: {enun: _('Ki-67 del {0} % y {1} mitosis por 2 mm². ¿Qué grado tiene?', 'Ki-67 of {0}% and {1} mitoses per 2 mm². What grade is it?', 'Ki-67 de {0} % e {1} mitoses por 2 mm². Que grau tem?'),
        pistas: [_('G1 < 3 % y < 2; G3 > 20 % o > 20; el resto, G2. Manda el más alto.', 'G1 < 3% and < 2; G3 > 20% or > 20; the rest G2. The higher one counts.', 'G1 < 3 % e < 2; G3 > 20 % ou > 20; o resto G2. Conta o mais alto.')], sol: _('{2}.', '{2}.', '{2}.')},
      ki: {enun: _('Con un Ki-67 del {0} % y menos de 2 mitosis por 2 mm², ¿qué grado tiene?', 'With Ki-67 of {0}% and under 2 mitoses per 2 mm², what grade is it?', 'Com um Ki-67 de {0} % e menos de 2 mitoses por 2 mm², que grau tem?'),
        pistas: [_('Los cortes del Ki-67 son 3 y 20 %.', 'The Ki-67 cut-offs are 3 and 20%.', 'Os cortes do Ki-67 são 3 e 20 %.')], sol: _('{1}.', '{1}.', '{1}.')},
      afirma: _VF
    }
  },

  /* ── 6 · Incidentaloma suprarrenal ── */
  suprarrenal: {
    ciclo: {
      experimenta: _('Cambia las unidades Hounsfield sin contraste, el tamaño, la homogeneidad, el lavado y el cortisol tras dexametasona.', 'Change unenhanced Hounsfield units, size, homogeneity, washout and post-dexamethasone cortisol.', 'Mude as unidades Hounsfield sem contraste, o tamanho, a homogeneidade, a lavagem e o cortisol após dexametasona.'),
      explica: _('Explica cuándo un incidentaloma es benigno por la imagen, cuándo va a comité o a cirugía y qué estudio hormonal necesita siempre.', 'Explain when an incidentaloma is benign on imaging, when it goes to a multidisciplinary meeting or surgery, and what hormonal work-up it always needs.', 'Explique quando um incidentaloma é benigno pela imagem, quando vai a reunião multidisciplinar ou a cirurgia, e que estudo hormonal precisa sempre.'),
      conceptos: [
        _c('hu', _('≤ 10 UH sin contraste', '≤ 10 HU unenhanced', '≤ 10 UH sem contraste'), 'hounsfield|uh|10|sin contraste', 'hounsfield|hu|10|unenhanced', 'hounsfield|uh|10|sem contraste'),
        _c('tam', _('tamaño y heterogeneidad', 'size and heterogeneity', 'tamanho e heterogeneidade'), '4 cm|tamano|heterogene', '4 cm|size|heterogene|inhomogeneous', '4 cm|tamanho|heterogene'),
        _c('fun', _('metanefrinas y dexametasona', 'metanephrines and dexamethasone', 'metanefrinas e dexametasona'), 'metanefrinas|dexametasona|cortisol|1,8', 'metanephrines|dexamethasone|cortisol|1.8', 'metanefrinas|dexametasona|cortisol|1,8'),
        _c('com', _('comité multidisciplinar', 'multidisciplinary meeting', 'reunião multidisciplinar'), 'comite|multidisciplinar|cirugia', 'multidisciplinary|meeting|surgery', 'multidisciplinar|reuniao|cirurgia')
      ]
    },
    res: {benigno: _('Benigno: no necesita más imagen', 'Benign: no further imaging needed', 'Benigno: não precisa de mais imagem'), comite: _('Indeterminado: comité multidisciplinar y más pruebas', 'Indeterminate: multidisciplinary meeting and more tests', 'Indeterminado: reunião multidisciplinar e mais exames'), cirugia: _('Riesgo alto: la cirugía suele ser lo indicado', 'High risk: surgery is usually indicated', 'Risco alto: a cirurgia costuma ser o indicado')},
    cort: {normal: _('Suprime: cortisol ≤ 1,8 µg/dL', 'Suppresses: cortisol ≤ 1.8 µg/dL', 'Suprime: cortisol ≤ 1,8 µg/dL'), macs: _('No suprime: secreción autónoma leve de cortisol (MACS) si no hay signos de Cushing', 'Does not suppress: mild autonomous cortisol secretion (MACS) if there are no signs of Cushing’s', 'Não suprime: secreção autónoma ligeira de cortisol (MACS) se não houver sinais de Cushing')},
    hom: {si: _('homogénea', 'homogeneous', 'homogénea'), no: _('heterogénea', 'heterogeneous', 'heterogénea')},
    masa: _('Masa suprarrenal {0} de {1} cm con {2} UH sin contraste', '{0} adrenal mass of {1} cm with {2} HU unenhanced', 'Massa suprarrenal {0} de {1} cm com {2} UH sem contraste'),
    preOp: [_('No: homogéneo y ≤ 10 UH es benigno, sea cual sea el tamaño', 'No: homogeneous and ≤ 10 HU is benign, whatever the size', 'Não: homogéneo e ≤ 10 UH é benigno, seja qual for o tamanho'), _('Sí: más de 4 cm obliga a operar', 'Yes: over 4 cm means surgery', 'Sim: mais de 4 cm obriga a operar'), _('Sí: hay que hacer una PET', 'Yes: a PET scan is needed', 'Sim: é preciso uma PET'), _('Sí: hay que biopsiarlo', 'Yes: it must be biopsied', 'Sim: é preciso biopsá-lo')],
    afirma: [
      {v: true, txt: _('Todo incidentaloma necesita metanefrinas y una supresión con 1 mg de dexametasona.', 'Every incidentaloma needs metanephrines and a 1 mg dexamethasone suppression test.', 'Todo o incidentaloma precisa de metanefrinas e de uma supressão com 1 mg de dexametasona.'), por: _('Para descartar feocromocitoma y exceso de cortisol.', 'To rule out pheochromocytoma and cortisol excess.', 'Para excluir feocromocitoma e excesso de cortisol.')},
      {v: false, txt: _('Antes de operar un feocromocitoma se empieza por el betabloqueante.', 'Before pheochromocytoma surgery, beta-blockers come first.', 'Antes de operar um feocromocitoma começa-se pelo betabloqueante.'), por: _('Primero el bloqueo alfa; el beta, después y solo si hace falta.', 'Alpha blockade first; beta later and only if needed.', 'Primeiro o bloqueio alfa; o beta, depois e só se for preciso.')},
      {v: true, txt: _('Un cortisol tras 1 mg de dexametasona de más de 1,8 µg/dL, sin signos de Cushing, se llama MACS.', 'Cortisol above 1.8 µg/dL after 1 mg dexamethasone, without signs of Cushing’s, is called MACS.', 'Um cortisol após 1 mg de dexametasona acima de 1,8 µg/dL, sem sinais de Cushing, chama-se MACS.'), por: _('Secreción autónoma leve de cortisol (ESE 2023).', 'Mild autonomous cortisol secretion (ESE 2023).', 'Secreção autónoma ligeira de cortisol (ESE 2023).')},
      {v: false, txt: _('La biopsia es la prueba habitual para saber si un incidentaloma es maligno.', 'Biopsy is the usual test to know whether an incidentaloma is malignant.', 'A biópsia é o exame habitual para saber se um incidentaloma é maligno.'), por: _('No es de rutina: se decide por la imagen y el estudio hormonal.', 'It is not routine: imaging and hormonal work-up decide.', 'Não é de rotina: decide-se pela imagem e pelo estudo hormonal.')}
    ],
    retos: {
      pre: {enun: _('Incidentaloma suprarrenal homogéneo de 5 cm con 6 UH sin contraste. ¿Necesita más pruebas de imagen?', 'A homogeneous 5 cm adrenal incidentaloma with 6 HU unenhanced. Does it need more imaging?', 'Incidentaloma suprarrenal homogéneo de 5 cm com 6 UH sem contraste. Precisa de mais exames de imagem?'),
        pistas: [_('Mira primero las unidades Hounsfield.', 'Look at the Hounsfield units first.', 'Veja primeiro as unidades Hounsfield.')], sol: _('No: homogéneo y ≤ 10 UH es benigno, sea cual sea el tamaño (ESE 2023).', 'No: homogeneous and ≤ 10 HU is benign, whatever the size (ESE 2023).', 'Não: homogéneo e ≤ 10 UH é benigno, seja qual for o tamanho (ESE 2023).')},
      tac: {enun: _('{0}. ¿Qué indica la imagen?', '{0}. What does imaging indicate?', '{0}. O que indica a imagem?'),
        pistas: [_('Homogénea y ≤ 10 UH, benigna; > 4 cm y heterogénea o > 20 UH, alto riesgo; el resto, a comité.', 'Homogeneous and ≤ 10 HU, benign; > 4 cm and heterogeneous or > 20 HU, high risk; the rest, to the meeting.', 'Homogénea e ≤ 10 UH, benigna; > 4 cm e heterogénea ou > 20 UH, alto risco; o resto, a reunião.')], sol: _('{1}.', '{1}.', '{1}.')},
      lavado: {enun: _('TC con {0} UH sin contraste, {1} UH en fase portal y {2} UH a los 15 minutos. ¿Cuál es el lavado absoluto (%)?', 'CT with {0} HU unenhanced, {1} HU in the portal phase and {2} HU at 15 minutes. What is the absolute washout (%)?', 'TC com {0} UH sem contraste, {1} UH na fase portal e {2} UH aos 15 minutos. Qual é a lavagem absoluta (%)?'),
        pistas: [_('(portal − tardía) / (portal − sin contraste) × 100.', '(portal − delayed) / (portal − unenhanced) × 100.', '(portal − tardia) / (portal − sem contraste) × 100.')], sol: _('{3} %.', '{3}%.', '{3} %.')},
      afirma: _VF
    }
  },

  /* ── 7 · Mamografía: BI-RADS ── */
  birads: {
    ciclo: {
      experimenta: _('Elige una categoría BI-RADS y mira su probabilidad de malignidad y la conducta.', 'Choose a BI-RADS category and see its likelihood of malignancy and the next step.', 'Escolha uma categoria BI-RADS e veja a sua probabilidade de malignidade e a conduta.'),
      explica: _('Explica las categorías BI-RADS, su probabilidad de malignidad y qué conducta corresponde a cada una.', 'Explain the BI-RADS categories, their likelihood of malignancy and the action for each.', 'Explique as categorias BI-RADS, a sua probabilidade de malignidade e que conduta corresponde a cada uma.'),
      conceptos: [
        _c('cat', _('categorías de 0 a 6', 'categories 0 to 6', 'categorias de 0 a 6'), 'categoria|bi-rads|birads|0 a 6', 'category|bi-rads|birads|0 to 6', 'categoria|bi-rads|birads|0 a 6'),
        _c('prob', _('probabilidad de malignidad', 'likelihood of malignancy', 'probabilidade de malignidade'), 'probabilidad|2 %|95|malignidad', 'likelihood|probability|2%|95|malignancy', 'probabilidade|2 %|95|malignidade'),
        _c('bio', _('biopsia en 4 y 5', 'biopsy in 4 and 5', 'biópsia em 4 e 5'), 'biopsia|4 y 5', 'biopsy|4 and 5', 'biopsia|4 e 5'),
        _c('corto', _('control a corto plazo en 3', 'short-interval follow-up in 3', 'controlo a curto prazo em 3'), '6 meses|control|seguimiento|corto plazo', '6 months|short-interval|follow-up', '6 meses|controlo|seguimento|curto prazo')
      ]
    },
    cat: {0: _('BI-RADS 0 · Incompleta', 'BI-RADS 0 · Incomplete', 'BI-RADS 0 · Incompleta'), 1: _('BI-RADS 1 · Negativa', 'BI-RADS 1 · Negative', 'BI-RADS 1 · Negativa'), 2: _('BI-RADS 2 · Benigna', 'BI-RADS 2 · Benign', 'BI-RADS 2 · Benigna'), 3: _('BI-RADS 3 · Probablemente benigna', 'BI-RADS 3 · Probably benign', 'BI-RADS 3 · Provavelmente benigna'), 4: _('BI-RADS 4 · Sospechosa', 'BI-RADS 4 · Suspicious', 'BI-RADS 4 · Suspeita'), 5: _('BI-RADS 5 · Muy sugestiva de malignidad', 'BI-RADS 5 · Highly suggestive of malignancy', 'BI-RADS 5 · Muito sugestiva de malignidade'), 6: _('BI-RADS 6 · Malignidad confirmada', 'BI-RADS 6 · Known malignancy', 'BI-RADS 6 · Malignidade confirmada')},
    prob: {0: _('no aplicable', 'not applicable', 'não aplicável'), 1: _('esencialmente 0 %', 'essentially 0%', 'essencialmente 0 %'), 2: _('esencialmente 0 %', 'essentially 0%', 'essencialmente 0 %'), 3: _('2 % o menos', '2% or less', '2 % ou menos'), 4: _('más del 2 % y menos del 95 %', 'over 2% and under 95%', 'mais de 2 % e menos de 95 %'), 5: _('95 % o más', '95% or more', '95 % ou mais'), 6: _('confirmada por biopsia', 'proven by biopsy', 'confirmada por biópsia')},
    cond: {completar: _('Completar con más imagen', 'Complete with further imaging', 'Completar com mais imagem'), cribado: _('Cribado habitual', 'Routine screening', 'Rastreio habitual'), corto: _('Control a corto plazo (unos 6 meses)', 'Short-interval follow-up (about 6 months)', 'Controlo a curto prazo (cerca de 6 meses)'), biopsia: _('Biopsia', 'Biopsy', 'Biópsia'), tratar: _('Tratamiento según el diagnóstico', 'Treatment according to the diagnosis', 'Tratamento segundo o diagnóstico')},
    casos: [
      {k: 2, txt: _('Quiste simple en la ecografía.', 'Simple cyst on ultrasound.', 'Quisto simples na ecografia.'), por: _('Hallazgo benigno.', 'Benign finding.', 'Achado benigno.')},
      {k: 5, txt: _('Masa irregular de bordes espiculados.', 'Irregular mass with spiculated margins.', 'Massa irregular de bordos espiculados.'), por: _('Muy sugestiva de malignidad.', 'Highly suggestive of malignancy.', 'Muito sugestiva de malignidade.')},
      {k: 3, txt: _('Nódulo ovalado, circunscrito y no palpable en un primer estudio.', 'Oval, circumscribed, non-palpable nodule on a first study.', 'Nódulo ovalado, circunscrito e não palpável num primeiro estudo.'), por: _('Probablemente benigno.', 'Probably benign.', 'Provavelmente benigno.')},
      {k: 6, txt: _('Carcinoma ya confirmado por biopsia, pendiente de cirugía.', 'Carcinoma already proven by biopsy, awaiting surgery.', 'Carcinoma já confirmado por biópsia, à espera de cirurgia.'), por: _('Malignidad conocida.', 'Known malignancy.', 'Malignidade conhecida.')},
      {k: 0, txt: _('Asimetría que necesita proyecciones adicionales para valorarla.', 'Asymmetry that needs additional views to assess.', 'Assimetria que precisa de projeções adicionais para a avaliar.'), por: _('Evaluación incompleta.', 'Incomplete assessment.', 'Avaliação incompleta.')},
      {k: 1, txt: _('Mamografía sin ningún hallazgo.', 'Mammogram with no findings.', 'Mamografia sem nenhum achado.'), por: _('Negativa.', 'Negative.', 'Negativa.')},
      {k: 4, txt: _('Microcalcificaciones amorfas agrupadas.', 'Grouped amorphous microcalcifications.', 'Microcalcificações amorfas agrupadas.'), por: _('Sospechosas: biopsia.', 'Suspicious: biopsy.', 'Suspeitas: biópsia.')}
    ],
    preOp: [_('Control a corto plazo: es un BI-RADS 3', 'Short-interval follow-up: it is BI-RADS 3', 'Controlo a curto prazo: é um BI-RADS 3'), _('Biopsia inmediata', 'Immediate biopsy', 'Biópsia imediata'), _('Cribado habitual', 'Routine screening', 'Rastreio habitual'), _('Mastectomía', 'Mastectomy', 'Mastectomia')],
    afirma: [
      {v: true, txt: _('BI-RADS 3 significa una probabilidad de malignidad del 2 % o menos.', 'BI-RADS 3 means a likelihood of malignancy of 2% or less.', 'BI-RADS 3 significa uma probabilidade de malignidade de 2 % ou menos.'), por: _('Por eso se controla en vez de biopsiar.', 'That is why it is followed instead of biopsied.', 'Por isso controla-se em vez de biopsar.')},
      {v: false, txt: _('BI-RADS 0 indica una mamografía normal.', 'BI-RADS 0 means a normal mammogram.', 'BI-RADS 0 indica uma mamografia normal.'), por: _('Es una evaluación incompleta: faltan pruebas.', 'It is an incomplete assessment: tests are missing.', 'É uma avaliação incompleta: faltam exames.')},
      {v: true, txt: _('Ante un BI-RADS 4 se indica biopsia.', 'BI-RADS 4 calls for biopsy.', 'Perante um BI-RADS 4 indica-se biópsia.'), por: _('Su probabilidad va del 2 al 95 %.', 'Its likelihood runs from 2 to 95%.', 'A sua probabilidade vai de 2 a 95 %.')},
      {v: false, txt: _('BI-RADS 6 se asigna cuando la imagen es muy sospechosa.', 'BI-RADS 6 is assigned when the image is highly suspicious.', 'BI-RADS 6 atribui-se quando a imagem é muito suspeita.'), por: _('Se reserva para la malignidad ya confirmada por biopsia.', 'It is kept for malignancy already proven by biopsy.', 'Reserva-se para a malignidade já confirmada por biópsia.')}
    ],
    retos: {
      pre: {enun: _('Una mamografía muestra un nódulo ovalado, circunscrito y no palpable en el primer estudio. ¿Qué conducta es la habitual?', 'A mammogram shows an oval, circumscribed, non-palpable nodule on the first study. What is the usual action?', 'Uma mamografia mostra um nódulo ovalado, circunscrito e não palpável no primeiro estudo. Que conduta é a habitual?'),
        pistas: [_('Es probablemente benigno.', 'It is probably benign.', 'É provavelmente benigno.')], sol: _('Control a corto plazo: es un BI-RADS 3.', 'Short-interval follow-up: it is BI-RADS 3.', 'Controlo a curto prazo: é um BI-RADS 3.')},
      cat: _CL('¿Qué categoría BI-RADS es? {0}', 'Which BI-RADS category is it? {0}', 'Que categoria BI-RADS é? {0}', 'Piensa en la probabilidad de malignidad del hallazgo.', 'Think about the finding’s likelihood of malignancy.', 'Pense na probabilidade de malignidade do achado.'),
      cond: {enun: _('Informe {0}. ¿Qué conducta corresponde?', 'Report {0}. What action follows?', 'Relatório {0}. Que conduta corresponde?'),
        pistas: [_('0 completar, 1-2 cribado, 3 corto plazo, 4-5 biopsia, 6 tratar.', '0 complete, 1-2 screening, 3 short interval, 4-5 biopsy, 6 treat.', '0 completar, 1-2 rastreio, 3 curto prazo, 4-5 biópsia, 6 tratar.')], sol: _('{1}.', '{1}.', '{1}.')},
      afirma: _VF
    }
  },

  /* ── 8 · Subtipos del cáncer de mama ── */
  subtipos: {
    ciclo: {
      experimenta: _('Mueve los receptores de estrógeno y progesterona, el HER2, la hibridación y el Ki-67, y mira el subtipo.', 'Move oestrogen and progesterone receptors, HER2, hybridisation and Ki-67, and see the subtype.', 'Mova os recetores de estrogénio e progesterona, o HER2, a hibridação e o Ki-67, e veja o subtipo.'),
      explica: _('Explica cómo se asigna el subtipo subrogado de un cáncer de mama y qué tratamientos abre cada uno.', 'Explain how the surrogate subtype of a breast cancer is assigned and which treatments each opens.', 'Explique como se atribui o subtipo subrogado de um cancro da mama e que tratamentos abre cada um.'),
      conceptos: [
        _c('rh', _('receptores hormonales', 'hormone receptors', 'recetores hormonais'), 'estrogeno|progesterona|receptores|hormonal', 'oestrogen|estrogen|progesterone|receptors|hormone', 'estrogenio|progesterona|recetores|hormonal'),
        _c('her2', _('HER2 e ISH', 'HER2 and ISH', 'HER2 e ISH'), 'her2|ish|2+|3+|amplific', 'her2|ish|2+|3+|amplif', 'her2|ish|2+|3+|amplific'),
        _c('ki', _('Ki-67', 'Ki-67', 'Ki-67'), 'ki-67|ki67|proliferacion|20', 'ki-67|ki67|proliferation|20', 'ki-67|ki67|proliferacao|20'),
        _c('tto', _('tratamiento según el subtipo', 'treatment by subtype', 'tratamento segundo o subtipo'), 'hormonoterapia|quimioterapia|anti-her2|trastuzumab', 'endocrine|chemotherapy|anti-her2|trastuzumab', 'hormonoterapia|quimioterapia|anti-her2|trastuzumab')
      ]
    },
    sub: {lumA: _('Luminal A-like', 'Luminal A-like', 'Luminal A-like'), lumB: _('Luminal B-like HER2 negativo', 'Luminal B-like HER2-negative', 'Luminal B-like HER2 negativo'), lumBher2: _('Luminal B-like HER2 positivo', 'Luminal B-like HER2-positive', 'Luminal B-like HER2 positivo'), her2: _('HER2 positivo no luminal', 'HER2-positive non-luminal', 'HER2 positivo não luminal'), tn: _('Triple negativo', 'Triple negative', 'Triplo negativo')},
    abre: {lumA: _('Hormonoterapia; la quimioterapia rara vez', 'Endocrine therapy; chemotherapy rarely', 'Hormonoterapia; a quimioterapia raramente'), lumB: _('Hormonoterapia y, a menudo, quimioterapia', 'Endocrine therapy and often chemotherapy', 'Hormonoterapia e, muitas vezes, quimioterapia'), lumBher2: _('Anti-HER2, quimioterapia y hormonoterapia', 'Anti-HER2, chemotherapy and endocrine therapy', 'Anti-HER2, quimioterapia e hormonoterapia'), her2: _('Anti-HER2 y quimioterapia', 'Anti-HER2 and chemotherapy', 'Anti-HER2 e quimioterapia'), tn: _('Quimioterapia; inmunoterapia en algunos casos', 'Chemotherapy; immunotherapy in some cases', 'Quimioterapia; imunoterapia em alguns casos')},
    h2: {pos: _('HER2 positivo', 'HER2-positive', 'HER2 positivo'), low: _('HER2-low (negativo, pero bajo)', 'HER2-low (negative, but low)', 'HER2-low (negativo, mas baixo)'), cero: _('HER2 0', 'HER2 0', 'HER2 0')},
    perfil: _('RE {0} %, RP {1} %, HER2 {2}{3}, Ki-67 {4} %', 'ER {0}%, PR {1}%, HER2 {2}{3}, Ki-67 {4}%', 'RE {0} %, RP {1} %, HER2 {2}{3}, Ki-67 {4} %'),
    ishTxt: {si: _(' con ISH amplificada', ' with amplified ISH', ' com ISH amplificada'), no: _(' con ISH no amplificada', ' with non-amplified ISH', ' com ISH não amplificada')},
    preOp: [_('Depende: hay que hacer ISH y ver si está amplificado', 'It depends: ISH must be done to see whether it is amplified', 'Depende: há que fazer ISH e ver se está amplificado'), _('Sí: 2+ es positivo', 'Yes: 2+ is positive', 'Sim: 2+ é positivo'), _('No: solo cuenta 3+ y no hace falta más', 'No: only 3+ counts and nothing more is needed', 'Não: só conta 3+ e não é preciso mais'), _('No: 2+ es triple negativo', 'No: 2+ is triple negative', 'Não: 2+ é triplo negativo')],
    afirma: [
      {v: true, txt: _('Con HER2 2+, la hibridación in situ decide si es positivo.', 'With HER2 2+, in situ hybridisation decides whether it is positive.', 'Com HER2 2+, a hibridação in situ decide se é positivo.'), por: _('Positivo si está amplificado.', 'Positive if amplified.', 'Positivo se estiver amplificado.')},
      {v: false, txt: _('Un tumor con receptores de estrógeno positivos no puede ser HER2 positivo.', 'A tumour with positive oestrogen receptors cannot be HER2-positive.', 'Um tumor com recetores de estrogénio positivos não pode ser HER2 positivo.'), por: _('Existe el luminal B-like HER2 positivo.', 'Luminal B-like HER2-positive exists.', 'Existe o luminal B-like HER2 positivo.')},
      {v: true, txt: _('El HER2-low (1+ o 2+ sin amplificar) abrió el trastuzumab deruxtecán en la enfermedad avanzada previamente tratada.', 'HER2-low (1+ or 2+ non-amplified) opened trastuzumab deruxtecan in previously treated advanced disease.', 'O HER2-low (1+ ou 2+ não amplificado) abriu o trastuzumab deruxtecano na doença avançada previamente tratada.'), por: _('Ensayo DESTINY-Breast04 (2022).', 'DESTINY-Breast04 trial (2022).', 'Ensaio DESTINY-Breast04 (2022).')},
      {v: false, txt: _('El triple negativo expresa receptores hormonales pero no HER2.', 'Triple negative expresses hormone receptors but not HER2.', 'O triplo negativo expressa recetores hormonais mas não HER2.'), por: _('No expresa receptores de estrógeno, de progesterona ni HER2.', 'It expresses neither oestrogen nor progesterone receptors nor HER2.', 'Não expressa recetores de estrogénio, de progesterona nem HER2.')}
    ],
    retos: {
      pre: {enun: _('Un carcinoma de mama tiene HER2 2+ en la inmunohistoquímica. ¿Es HER2 positivo?', 'A breast carcinoma has HER2 2+ on immunohistochemistry. Is it HER2-positive?', 'Um carcinoma da mama tem HER2 2+ na imuno-histoquímica. É HER2 positivo?'),
        pistas: [_('2+ es un resultado dudoso.', '2+ is an equivocal result.', '2+ é um resultado duvidoso.')], sol: _('Depende de la ISH: positivo solo si está amplificado.', 'It depends on ISH: positive only if amplified.', 'Depende da ISH: positivo só se estiver amplificado.')},
      sub: {enun: _('Perfil: {0}. ¿Qué subtipo subrogado es?', 'Profile: {0}. Which surrogate subtype is it?', 'Perfil: {0}. Que subtipo subrogado é?'),
        pistas: [_('Primero HER2 (3+, o 2+ con ISH amplificada); luego receptores; luego Ki-67 ≥ 20 % o RP < 20 %.', 'HER2 first (3+, or 2+ with amplified ISH); then receptors; then Ki-67 ≥ 20% or PR < 20%.', 'Primeiro HER2 (3+, ou 2+ com ISH amplificada); depois recetores; depois Ki-67 ≥ 20 % ou RP < 20 %.')], sol: _('{1}.', '{1}.', '{1}.')},
      her2: {enun: _('HER2 {0}{1} en la inmunohistoquímica. ¿Cómo se clasifica?', 'HER2 {0}{1} on immunohistochemistry. How is it classified?', 'HER2 {0}{1} na imuno-histoquímica. Como se classifica?'),
        pistas: [_('3+, o 2+ amplificado, es positivo; 1+, o 2+ sin amplificar, es HER2-low.', '3+, or amplified 2+, is positive; 1+, or non-amplified 2+, is HER2-low.', '3+, ou 2+ amplificado, é positivo; 1+, ou 2+ não amplificado, é HER2-low.')], sol: _('{2}.', '{2}.', '{2}.')},
      afirma: _VF
    }
  }
};
