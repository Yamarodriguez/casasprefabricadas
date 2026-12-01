# prefabricadascasas.es: el método de casascontenedores adaptado a «casas prefabricadas»

*27 de octubre de 2026 · Solo análisis: no se ha cambiado nada en la web.*

Es el mismo método de `D:\web\casas-contenedores\PROMPT-SEO-V1.md` y de su
resumen («Qué hicimos en casascontenedores.es…»), con estas diferencias: la
palabra clave principal es **casas prefabricadas** y esta web ya tiene hecha
parte del trabajo de AEO. Las cifras de abajo salen de los 600 JSON de
`src/content/pages/` y del export de Search Console que hay en la carpeta
(16 meses, de mayo de 2025 al 30 de agosto de 2026).

---

## 1. Qué cambia respecto a casascontenedores

| | casascontenedores.es | prefabricadascasas.es |
|---|---|---|
| Palabra clave principal | casas contenedores | **casas prefabricadas** (y «casa prefabricada», «vivienda prefabricada») |
| Familias (silos) | casas con contenedores y contenedores marítimos | **madera, hormigón, Steel Framing y casetas**, más las genéricas de «casas prefabricadas» |
| Páginas | 363 | **600** (597 indexables) |
| Páginas por ciudad | unas 200 en 2 familias | **unas 495**: las mismas 99 localidades en 5 familias (genéricas, madera, hormigón, Steel Framing y casetas) |
| Motor | campo `ampliacion` que se pinta al final | **Añade secciones, pero de plantilla**: `src/data/secciones-extra.js` mete 2 h2 al final de cada página con 3 variantes por línea (elegidas por el nombre del lugar) y `src/utils/faq.js` genera la FAQ de 490 páginas. No hay texto propio por página: falta el campo `ampliacion` (Fase 2) y los scripts `aplicar-ampliacion.mjs` y `comparar-encabezados.mjs` |
| AEO | se hizo en esta tanda | **Ya hecho el 12 de octubre**: «En resumen» bajo el título en 558 páginas, fechas reales, tabla madera / Steel Framing / hormigón, marcado Service, migas por línea, `llms.txt` y `robots.txt` con los bots de IA |
| Precios | no había datos; se pusieron rangos de la competencia | La web **ya publica cifras propias** (ver punto 3.4). Hay que confirmarlas |

**Variantes de la palabra clave** que se pueden usar para no repetir siempre
la misma: casa prefabricada, viviendas prefabricadas, vivienda prefabricada,
casas modulares (con cuidado: tiene página propia), y por familia «casas
prefabricadas de madera / de hormigón / de Steel Framing».

---

## 2. Lo que dice Search Console

**Total**: 2.991 clics y 196.743 impresiones en las 1.000 búsquedas del export.

### La palabra principal, hoy

| Búsqueda | Clics | Impresiones | Posición media |
|---|---|---|---|
| casas prefabricadas | 427 | 7.551 | **41** |
| casa prefabricada | 105 | 2.216 | 40 |
| casas prefabricadas baratas | 67 | 1.566 | 60 |
| casa prefabricadas | 14 | 725 | 60 |
| casas prefabricadas precios | 24 | 554 | 65 |
| casas prefabricadas llave en mano | 27 | 408 | 71 |
| casas prefabricadas precios y modelos | 25 | 408 | 63 |
| venta de casas prefabricadas | 12 | 372 | 67 |

Ya te ven por «casas prefabricadas», pero en la **cuarta página** de Google.
La portada (`/`) tiene 9.478 impresiones y está en la posición **81**: es la
página que más tendría que subir.

### Páginas que más traen

`/precios/` 364 clics · `/modelos/` 303 · `/baratas/` 165 ·
`/steel-framing-precios/` 161 (15.286 impresiones, posición 53) ·
`/llave-en-mano/` 130 · `/galicia/` 115 · `/hormigon-chiclana/` 113 ·
`/madera/` 112 · `/asturias/` 101.

117 de las 515 páginas del export no han tenido ni un clic en 16 meses.

### Oportunidades (muchas impresiones, posición 10-40)

vivienda prefabricada (869 impresiones, posición 14) · casas prefabricadas
gandia (422, 12) · casas prefabricadas ponferrada (419, 18) · casas de madera
crevillente (508, 13) · casas prefabricadas terrassa (569, 26) · steel framing
precios m2 españa (1.807, 33) · casetas de obra valladolid (1.055, 34) ·
casas prefabricadas cartagena, huelva, ávila y alcorcón (posición 33-40).

Las ciudades **sí funcionan** cuando hay poca competencia (Chiclana, Utrera,
Aranda de Duero, Azuqueca, Molina en el top 15-25): por eso conviene
**diferenciarlas, no borrarlas**.

---

## 3. Lo que te frena (medido)

### 3.1 Páginas de ciudad casi idénticas
Comparando 10 páginas de cada familia, se parecen entre sí un **89 %**
(madera), **95 %** (hormigón), **97 %** (casetas) y **98 %** (Steel
Framing). Es el mismo problema de las 76 ciudades de casascontenedores, pero
aquí son **unas 495 páginas**. Google puede tratarlas como páginas-puerta.

### 3.2 La palabra clave repetida de más
Las 92 páginas genéricas por lugar (`/alava/`, `/madrid/`…) dicen «casa(s)
prefabricada(s)» **unas 75 veces en ~1.450 palabras** (un 5 %). La portada,
148; `/precios/`, 141; `/catalogo/`, 119; algunas de hormigón, 114. En
casascontenedores funcionó **6-11 veces por página**. Esto es texto original:
bajarlo **necesita tu permiso**.

### 3.3 Frases copiadas en cientos de páginas
425 frases salen en 3 páginas o más. Las peores:

- «Los sistemas constructivos innovadores hacen que este proceso de
  fabricación sea rápido…»: **464 páginas**
- «Todo esto y más tenemos para mostrarte»: 371
- «Elige del catálogo el modelo que más se adecue a ti»: 367
- «Si quieres comprar o vender tu vivienda, ponte en contacto…»: 246
  (¿vendes o compras viviendas? Si no, sobra)
- «…serían entre un 21 y un 35 % más baratas»: **231 páginas**, sin fuente

### 3.4 Cifras que hay que confirmar
La web ya publica precios y plazos. El «En resumen» de octubre los repite en
558 páginas, sacados del propio contenido:

| Sistema | €/m² que se publica | Plazo que se publica |
|---|---|---|
| Madera | 600-900 €/m² | 3-6 meses desde la licencia |
| Hormigón | 900-1.500 €/m² | 4-9 meses |
| Steel Framing | desde 360 (obra gris) y 450 €/m² terminada | 3-5 meses |
| Casetas | desde 200 € (resina), 600-8.000 € (madera), 1.500-15.000 € (hormigón) | 1-4 semanas |
| General | — | 6-9 meses (236 páginas) frente a «12-18» o «10 meses mínimo» de una obra tradicional |

Y cifras sueltas que se repiten en ~110 páginas: una casa Steel Framing de
62 m² por 60.140 €, otras de 25.500, 100.100, 230.000 y 330.000 €. Regla de
casascontenedores: **cero cifras sin respaldo**. O me confirmas estas, o se
cambian por rangos de mercado con fecha (opción A de casascontenedores).

### 3.5 Títulos y descripciones
En los JSON, 591 descripciones llevan emojis y 130 títulos pasan de 60
caracteres, pero **el motor ya los reescribe al compilar** (`src/utils/seo.js`):
en la web publicada hay 0 emojis, 0 títulos de más de 60 caracteres y solo 51
descripciones de más de 160. Esto ya está resuelto.

Lo que sí hay que revisar son **promesas en las descripciones** y en
`llms.txt`: «catálogo en PDF gratis» (`/catalogo/`), «descarga gratis»
(planos), «te respondemos en 24-48 horas» (`/presupuesto/`), «desde 1.800
€/m²» (lujo), «desde 20.000 €» (móviles). Si el PDF no existe o el plazo de
respuesta no es real, se quitan (en casascontenedores el PDF prometido no
existía en 149 páginas).

### 3.6 Las dos webs compiten entre sí
casascontenedores.es tiene su propia página `/casas-prefabricadas/` y le
apuntan **624 enlaces internos** desde 266 páginas (los que antes iban a
prefabricadascasas.es). Las dos webs pelean por «casas prefabricadas».
Esa pregunta quedó sin contestar en casascontenedores y hay que cerrarla
aquí (pregunta 1 del cuestionario).

### 3.7 Lo que está bien
Páginas largas (mediana de 1.150 a 2.200 palabras según la familia), solo 2
páginas finas (`/modelos/` con 550 y `/casas-prefabricadas-100-m2-precio/`
con 597), FAQ en 313 páginas, un solo título duplicado y el AEO básico ya
hecho.

---

## 4. Los pasos, en este orden

1. **Cuestionario** (abajo) y tus respuestas apuntadas en `CLAUDE.md`.
2. **Competidores**: buscar «casas prefabricadas», «casa prefabricada»,
   «casas prefabricadas precios», «casas prefabricadas baratas», «casas
   prefabricadas llave en mano», «casas de madera prefabricadas», «casas
   prefabricadas de hormigón» y «steel framing precio m2». Elegir los 5-7
   que más se repiten y bajar de cada uno portada, precios, una ficha, una
   ciudad, `robots.txt`, mapa del sitio y `llms.txt`. *Lo puedo hacer ya.*
3. **Informe** `analisis/ANALISIS-SEO-AEO-COMPETENCIA.md`: lo que tienes
   mejor, lo que te frena, huecos priorizados y quién hace cada cosa.
4. **Motor**: montar el campo `ampliacion` y traer los scripts de
   casascontenedores (`aplicar-ampliacion`, `comparar-encabezados`,
   `precios-mercado` como ejemplo). Una ampliación de prueba pintada y
   validada.
5. **Cifras**: una sola referencia por concepto (las tuyas o rangos de
   mercado con fecha) y sustituirla en todas las páginas con un script en
   seco primero.
6. **Ampliaciones por tandas**, empezando por las que más traen: portada,
   `/precios/`, `/modelos/`, `/baratas/`, `/llave-en-mano/`, `/madera/`,
   `/hormigon/`, `/steel-framing-precios/`. «Casas prefabricadas» en todos
   los h2, 6-11 veces por página.
7. **Ciudades**: texto propio bajo cada h2 de las ~495 páginas, empezando
   por las que ya están en el top 40 (Gandía, Ponferrada, Crevillente,
   Terrassa, Cartagena…).
8. **Ramas**: una por trabajo, build + validar + comparar en verde, juntarlas
   y comprobar el resultado ya fusionado antes de subir a `main`.

---

## 5. Cuestionario (contesta por números: «1 esta, 2 sí, 3 no…»)

1. **¿Qué web quieres que salga por «casas prefabricadas»: esta o
   casascontenedores.es?** Si es esta, propongo que en casascontenedores la
   página `/casas-prefabricadas/` enlace aquí o deje de competir. *Bloquea:
   la estrategia de la portada.*
2. **Precios reales**: ¿son tuyas las cifras del punto 3.4? Si no, ¿pongo
   rangos de mercado con fecha, como en casascontenedores? ¿Con o sin IVA?
   ¿Qué incluyen? *Bloquea: precios, «En resumen» y tablas.*
3. **Plazos reales**: uno por sistema, separando licencia, fabricación y
   montaje.
4. **Qué haces de verdad**: ¿fabricas, vendes de otros fabricantes o pones
   en contacto? ¿Madera, hormigón, Steel Framing y casetas, las cuatro? ¿En
   toda España? ¿Compras o vendes viviendas usadas (frase de 246 páginas)?
5. **Quién hay detrás**: razón social, dirección, teléfono y horario,
   obras con fotos, reseñas, perfil de Google.
6. **Permiso para tocar el original**, una cosa por una:
   a) bajar «casas prefabricadas» de ~75 a ~10 veces en las 92 genéricas;
   b) quitar o variar las frases repetidas en cientos de páginas;
   c) quitar «un 21-35 % más baratas» si no tiene fuente;
   d) quitar las promesas que no se cumplan (PDF, «24-48 horas»).
7. **Ciudades**: ¿se enriquecen las ~495 con texto propio (lo recomendado) o
   se juntan las que no traen clics?
8. **Competidores** que tú ya conozcas y quieras que mire (todos ahora, de
   una vez).
9. **Formulario, Analytics y cookies**: ¿el formulario envía de verdad? ¿Hay
   aviso de cookies antes de Analytics y AdSense?

---

## 6. Reglas que se mantienen

Las de casascontenedores, igual: cero cifras inventadas; el texto original
no se toca sin permiso (y entonces con regla en un fichero y script que se
puede ejecutar dos veces); respuesta directa en la primera frase de cada
sección; tablas para precios y medidas; tuteo de España sin voseo ni
americanismos; después de cualquier sustitución masiva, buscar restos raros
(el `$1` de las 200 páginas); y no competir con uno mismo.
