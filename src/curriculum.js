/* ══ Currículo como datos (modo asignatura de Forja). Otra universidad adapta la app cambiando ESTE fichero y labs.js, no el código.
   Fuente: ficha UMH 8787, curso 2026-27. El objetivo con literal:true se copia de la guía en español tal como está («de las glándula»);
   inglés y portugués, traducción propia. Temas, medibles, textos y retos son PROPUESTAS pendientes de revisión por el profesorado. ══ */
const CURSO = {codigo: '8787', ects: 6, horas: 150, sede: 'UMH · Facultad de Medicina', semestre: 2, anio: 1,
  titulo: {es: 'Neoplasias endocrinas y de la mama', en: 'Endocrine and breast neoplasms', pt: 'Neoplasias endócrinas e da mama'},
  /* evaluación según la guía: examen tipo test 60 % (cada error descuenta 0,33; mínimo 4 sobre 10 para promediar) + foro y tareas 40 %; los dos obligatorios */
  evaluacion: {test: 60, foro: 40, penal: 0.33, minimo: 4}};
const _ra = (id, es, en, pt, mes, men, mpt) => ({id, literal: true, fuente: 'UMH 8787', txt: {es, en, pt}, medible: {es: mes, en: men, pt: mpt}});
const RA = [
  _ra('Obj. 1', 'El estudiante será capaz de plantear el protocolo diagnóstico y terapéutico correcto en caso de pacientes con una neoplasia endocrina de las glándula tiroides, paratiroides, entero-pancreáticas o ante la presencia de un cáncer de mama.', 'The student will be able to set out the correct diagnostic and therapeutic protocol for patients with an endocrine neoplasm of the thyroid, parathyroid or enteropancreatic glands, or with breast cancer.', 'O estudante será capaz de propor o protocolo diagnóstico e terapêutico correto em doentes com uma neoplasia endócrina das glândulas tiroide, paratiroides, enteropancreáticas ou perante um cancro da mama.',
    'Clasificar un nódulo (TI-RADS y Bethesda), indicar la cirugía del hiperparatiroidismo, reconocer un síndrome hereditario, graduar un tumor neuroendocrino, valorar un incidentaloma suprarrenal y asignar BI-RADS y subtipo de mama.', 'Classify a nodule (TI-RADS and Bethesda), indicate surgery for hyperparathyroidism, recognise a hereditary syndrome, grade a neuroendocrine tumour, assess an adrenal incidentaloma and assign BI-RADS and breast subtype.', 'Classificar um nódulo (TI-RADS e Bethesda), indicar a cirurgia do hiperparatiroidismo, reconhecer uma síndrome hereditária, graduar um tumor neuroendócrino, avaliar um incidentaloma suprarrenal e atribuir BI-RADS e subtipo da mama.')
];
/* temas: las 4 unidades de la guía (1 Tiroides y paratiroides · 2 Tumores enteropancreáticos · 3 Glándulas suprarrenales · 4 Cáncer de mama) */
const _tm = (id, es, en, pt) => ({id, mod: id[0], t: {es, en, pt}});
const TEMAS = [
  _tm('1.1', 'Ecografía del nódulo tiroideo: TI-RADS', 'Thyroid nodule ultrasound: TI-RADS', 'Ecografia do nódulo tiroideu: TI-RADS'),
  _tm('1.2', 'Citología tiroidea: Bethesda', 'Thyroid cytology: Bethesda', 'Citologia tiroideia: Bethesda'),
  _tm('1.3', 'Hiperparatiroidismo primario', 'Primary hyperparathyroidism', 'Hiperparatiroidismo primário'),
  _tm('2.1', 'Síndromes hereditarios: MEN y VHL', 'Hereditary syndromes: MEN and VHL', 'Síndromes hereditárias: MEN e VHL'),
  _tm('2.2', 'Tumores neuroendocrinos pancreáticos', 'Pancreatic neuroendocrine tumours', 'Tumores neuroendócrinos pancreáticos'),
  _tm('3.1', 'Incidentaloma suprarrenal', 'Adrenal incidentaloma', 'Incidentaloma suprarrenal'),
  _tm('4.1', 'Imagen de la mama: BI-RADS', 'Breast imaging: BI-RADS', 'Imagem da mama: BI-RADS'),
  _tm('4.2', 'Subtipos del cáncer de mama', 'Breast cancer subtypes', 'Subtipos do cancro da mama')
];
const _mi = (id, hub, ico, c, temas, t, d) => ({id, hub, ico, c, temas, t, d});
const MISIONES = [
  _mi('tirads', 'TI-RADS', 'target', '#BD2A34', ['1.1'], {es: 'Nódulo tiroideo: TI-RADS', en: 'Thyroid nodule: TI-RADS', pt: 'Nódulo tiroideu: TI-RADS'}, {es: 'Describe el nódulo en la ecografía, suma los puntos y mira si toca punción según su tamaño.', en: 'Describe the nodule on ultrasound, add the points and see whether it needs aspiration by size.', pt: 'Descreva o nódulo na ecografia, some os pontos e veja se precisa de punção segundo o tamanho.'}),
  _mi('bethesda', 'Bethesda', 'layers', '#1D6A9C', ['1.2'], {es: 'Citología tiroidea: Bethesda', en: 'Thyroid cytology: Bethesda', pt: 'Citologia tiroideia: Bethesda'}, {es: 'Elige la categoría de la citología y mira su riesgo de malignidad y la conducta.', en: 'Choose the cytology category and see its risk of malignancy and the next step.', pt: 'Escolha a categoria da citologia e veja o seu risco de malignidade e a conduta.'}),
  _mi('paratiroides', 'Paratiroides', 'scale', '#2B7157', ['1.3'], {es: 'Hiperparatiroidismo: ¿operar?', en: 'Hyperparathyroidism: operate?', pt: 'Hiperparatiroidismo: operar?'}, {es: 'Cambia el calcio, el hueso, el riñón y la edad y mira qué indicaciones de cirugía se cumplen.', en: 'Change calcium, bone, kidney and age and see which surgical indications are met.', pt: 'Mude o cálcio, o osso, o rim e a idade e veja que indicações cirúrgicas se cumprem.'}),
  _mi('men', 'MEN y VHL', 'users', '#6A4C93', ['2.1'], {es: 'Síndromes hereditarios: MEN y VHL', en: 'Hereditary syndromes: MEN and VHL', pt: 'Síndromes hereditárias: MEN e VHL'}, {es: 'Marca los tumores y rasgos de una familia y mira qué síndrome encaja y qué gen estudiar.', en: 'Tick a family’s tumours and features and see which syndrome fits and which gene to test.', pt: 'Marque os tumores e traços de uma família e veja que síndrome encaixa e que gene estudar.'}),
  _mi('net', 'Tumores neuroendocrinos', 'chart', '#A66A00', ['2.2'], {es: 'Tumor neuroendocrino pancreático: el grado', en: 'Pancreatic neuroendocrine tumour: grade', pt: 'Tumor neuroendócrino pancreático: o grau'}, {es: 'Mueve el Ki-67 y las mitosis y mira el grado de la OMS.', en: 'Move Ki-67 and mitoses and see the WHO grade.', pt: 'Mova o Ki-67 e as mitoses e veja o grau da OMS.'}),
  _mi('suprarrenal', 'Suprarrenal', 'help', '#34457F', ['3.1'], {es: 'Incidentaloma suprarrenal', en: 'Adrenal incidentaloma', pt: 'Incidentaloma suprarrenal'}, {es: 'Cambia las unidades Hounsfield, el tamaño y el cortisol tras dexametasona, y mira qué hacer.', en: 'Change Hounsfield units, size and post-dexamethasone cortisol, and see what to do.', pt: 'Mude as unidades Hounsfield, o tamanho e o cortisol após dexametasona, e veja o que fazer.'}),
  _mi('birads', 'BI-RADS', 'route', '#4A4345', ['4.1'], {es: 'Mamografía: BI-RADS', en: 'Mammography: BI-RADS', pt: 'Mamografia: BI-RADS'}, {es: 'Elige la categoría BI-RADS y mira la probabilidad de malignidad y la conducta.', en: 'Choose the BI-RADS category and see the likelihood of malignancy and the next step.', pt: 'Escolha a categoria BI-RADS e veja a probabilidade de malignidade e a conduta.'}),
  _mi('subtipos', 'Subtipos de mama', 'layers', '#8A4B2A', ['4.2'], {es: 'Cáncer de mama: el subtipo', en: 'Breast cancer: the subtype', pt: 'Cancro da mama: o subtipo'}, {es: 'Mueve receptores, HER2 y Ki-67 y mira el subtipo subrogado y qué tratamientos abre.', en: 'Move receptors, HER2 and Ki-67 and see the surrogate subtype and which treatments it opens.', pt: 'Mova recetores, HER2 e Ki-67 e veja o subtipo subrogado e que tratamentos abre.'})
];
const REFS = [
  {k: 'guia', txt: 'Universidad Miguel Hernández de Elche. Guía docente de la asignatura 8787, curso 2026-27. https://www.umh.es/contenido/Estudios/:asi_m_8787/datos_es.html'},
  {k: 'tirads', txt: 'Tessler, F. N. et al. (2017). ACR Thyroid Imaging, Reporting and Data System (TI-RADS): white paper of the ACR TI-RADS Committee. Journal of the American College of Radiology, 14, 587–595.', doi: '10.1016/j.jacr.2017.01.046'},
  {k: 'bethesda', txt: 'Ali, S. Z. et al. (2023). The 2023 Bethesda System for Reporting Thyroid Cytopathology. Thyroid, 33, 1039–1044.', doi: '10.1089/thy.2023.0141'},
  {k: 'phpt', txt: 'Bilezikian, J. P. et al. (2022). Evaluation and management of primary hyperparathyroidism: summary statement and guidelines from the Fifth International Workshop. Journal of Bone and Mineral Research, 37, 2293–2314.', doi: '10.1002/jbmr.4677'},
  {k: 'men1', txt: 'Thakker, R. V. et al. (2012). Clinical practice guidelines for multiple endocrine neoplasia type 1 (MEN1). Journal of Clinical Endocrinology & Metabolism, 97, 2990–3011.', doi: '10.1210/jc.2012-1230'},
  {k: 'cmt', txt: 'Wells, S. A. Jr. et al. (2015). Revised American Thyroid Association guidelines for the management of medullary thyroid carcinoma. Thyroid, 25, 567–610.', doi: '10.1089/thy.2014.0335'},
  {k: 'oms', txt: 'Nagtegaal, I. D. et al. (2020). The 2019 WHO classification of tumours of the digestive system. Histopathology, 76, 182–188.', doi: '10.1111/his.13975'},
  {k: 'ese', txt: 'Fassnacht, M. et al. (2023). European Society of Endocrinology clinical practice guidelines on the management of adrenal incidentalomas. European Journal of Endocrinology, 189, G1–G42.', doi: '10.1093/ejendo/lvad066'},
  {k: 'feo', txt: 'Lenders, J. W. M. et al. (2014). Pheochromocytoma and paraganglioma: an Endocrine Society clinical practice guideline. Journal of Clinical Endocrinology & Metabolism, 99, 1915–1942.', doi: '10.1210/jc.2014-1498'},
  {k: 'birads', txt: 'D’Orsi, C. J. et al. (2013). ACR BI-RADS® Atlas, Breast Imaging Reporting and Data System (5.ª ed.). American College of Radiology.'},
  {k: 'stgallen', txt: 'Goldhirsch, A. et al. (2013). Personalizing the treatment of women with early breast cancer: highlights of the St Gallen International Expert Consensus 2013. Annals of Oncology, 24, 2206–2223.', doi: '10.1093/annonc/mdt303'},
  {k: 'destiny', txt: 'Modi, S. et al. (2022). Trastuzumab deruxtecan in previously treated HER2-low advanced breast cancer. New England Journal of Medicine, 387, 9–20.', doi: '10.1056/NEJMoa2203690'},
  {k: 'kestin', txt: 'Kestin, G. et al. (2025). AI tutoring outperforms in-class active learning. Scientific Reports, 15, 17458.', doi: '10.1038/s41598-025-97652-6'},
  {k: 'roediger', txt: 'Roediger, H. L. & Karpicke, J. D. (2006). Test-enhanced learning. Psychological Science, 17, 249–255.', doi: '10.1111/j.1467-9280.2006.01693.x'},
  {k: 'cepeda', txt: 'Cepeda, N. J. et al. (2006). Distributed practice in verbal recall tasks. Psychological Bulletin, 132, 354–380.', doi: '10.1037/0033-2909.132.3.354'},
  {k: 'corbett', txt: 'Corbett, A. T. & Anderson, J. R. (1994). Knowledge tracing. User Modeling and User-Adapted Interaction, 4, 253–278.', doi: '10.1007/BF01099821'},
  {k: 'hake', txt: 'Hake, R. R. (1998). Interactive-engagement versus traditional methods. American Journal of Physics, 66, 64–74.', doi: '10.1119/1.18809'}
];
