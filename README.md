# umh8787 · Neoplasias endocrinas y de la mama

App de aprendizaje para la asignatura 8787 (Neoplasias endocrinas y de la mama) del Máster Universitario en Investigación Clínica y Quirúrgica (UMH). Un solo `index.html`, en español, inglés y portugués, que funciona en el navegador sin cuenta y sin clave de IA.

**Abrir la app:** https://campusia-masterclinicaquirurgica.github.io/umh8787/

## Qué contiene
- **Ocho laboratorios** (predecir, experimentar, explicar y practicar): ACR TI-RADS, citología de Bethesda 2023, indicaciones de cirugía del hiperparatiroidismo primario (2022), síndromes MEN1, MEN2A, MEN2B y von Hippel-Lindau, grado OMS de los tumores neuroendocrinos, incidentaloma suprarrenal (ESE 2023) con lavado y cortisol tras dexametasona, BI-RADS y subtipos subrogados del cáncer de mama (St. Gallen 2013, con HER2-low).
- **Foro y tareas** (40 % de la nota): una aportación por unidad (postura, evidencia, argumento contrario y respuesta a un compañero), con temas ficticios para practicar y descarga en Word.
- **Simulacro de test** (60 %): 20 preguntas con una sola válida; cada fallo descuenta 0,33 y hace falta un 4 para promediar, como dice la guía.
- **Panel del profesorado** para corregir los textos (`labs.json`) y analizar registros anónimos.

## Autoría
- Fernando Borrás Rocher · Universidad Miguel Hernández de Elche · ORCID [0000-0002-5519-4573](https://orcid.org/0000-0002-5519-4573)
- Antonio F. Compañ Rosique · Universidad Miguel Hernández de Elche · ORCID [0000-0002-8166-396X](https://orcid.org/0000-0002-8166-396X)
- María Nieves Díaz Fernández · Universidad Miguel Hernández de Elche · ORCID pendiente
- María Carmen Zaragoza Zaragoza · Universidad Miguel Hernández de Elche · ORCID pendiente
- Asunción Candela Gomis · Universidad Miguel Hernández de Elche · ORCID [0000-0002-7493-5218](https://orcid.org/0000-0002-7493-5218)
- Francisco Miguel Ivorra Muñoz · Universidad Miguel Hernández de Elche · ORCID pendiente
- María Fermina Lorente Fernández · Universidad Miguel Hernández de Elche · ORCID pendiente
- Ana María Carrión Tomás · Universidad Miguel Hernández de Elche · ORCID pendiente
- Manuel Díez Miralles · Universidad Miguel Hernández de Elche · ORCID pendiente
- María del Pilar Cansado Martínez · Profesorado externo de la asignatura (UMH 8787) · ORCID pendiente
- Ana Beatriz Sánchez Heras · Profesorado externo de la asignatura (UMH 8787) · ORCID pendiente
- Laia Bernet Vegué · Profesorado externo de la asignatura (UMH 8787) · ORCID pendiente
- Francesc Treserra Casas · Profesorado externo de la asignatura (UMH 8787) · ORCID pendiente
- Antonio Piñero Madrona · Profesorado externo de la asignatura (UMH 8787) · ORCID [0000-0002-7718-8318](https://orcid.org/0000-0002-7718-8318)
- Beatriz Febrero Sánchez · Profesorado externo de la asignatura (UMH 8787) · ORCID [0000-0002-8806-2147](https://orcid.org/0000-0002-8806-2147)

Fernando Borrás Rocher desarrolla la app; el profesorado de la asignatura (interno y externo, según la guía) figura como coautor. Antes de publicar hace falta la conformidad de cada coautor con la licencia MIT. Los ORCID pendientes se añadirán en una versión nueva.

## Límites
- El objetivo es literal de la guía; el resto de textos docentes está pendiente de revisión por el profesorado.
- La guía no detalla los temas de cada unidad: los ocho laboratorios son una propuesta del equipo de desarrollo sobre las cuatro unidades.
- La guía dice que cada error «descontará 0,33 de la nota del examen»; la app lo aplica como 0,33 de una pregunta. Hay que confirmarlo con el profesorado.
- Los pacientes y casos son ficticios. Las reglas de los simuladores (criterios clínicos de MEN y VHL, subtipos subrogados) están simplificadas para enseñar y no son recomendaciones para pacientes reales.
- El tutor de IA se ha probado con respuestas simuladas, no con una clave real. No se ha probado con estudiantes: no hay datos de su efecto en el aprendizaje.

## Desarrollo
```bash
python3 build.py                     # monta index.html
node tests/retos_test.cjs            # retos y cálculos del núcleo
AXE=… python3 tests/smoke_test.py    # interfaz, accesibilidad, sin red, idiomas y móvil
```
Licencia MIT.
