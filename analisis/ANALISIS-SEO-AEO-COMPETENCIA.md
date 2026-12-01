# prefabricadascasas.es frente a la competencia: análisis SEO y AEO

*27 de octubre de 2026 · Solo análisis: no se ha cambiado nada en la web.*

**SEO** es salir arriba en Google. **AEO** es que las IA que responden
directamente (el resumen con IA de Google, ChatGPT, Perplexity, Gemini,
Copilot) lean tu web, se fíen de ella y la citen. Casi todo lo que sirve para
una cosa sirve para la otra, así que van juntas.

---

## 0. Cómo se ha hecho y qué límites tiene

- **Tu web**: los 600 JSON de `src/content/pages/`, el motor
  (`src/utils/aeo.js`, `seo.js`, `faq.js`, `src/data/secciones-extra.js`,
  `site.json`) y las 601 páginas compiladas de `dist/`. La versión publicada
  en prefabricadascasas.es es esta misma (Netlify, con el «En resumen»).
  Search Console: el export de 16 meses que hay en la carpeta (mayo de 2025 a
  agosto de 2026).
- **Competencia**: 12 búsquedas («casas prefabricadas», «casa prefabricada»,
  «… precios», «… baratas», «… llave en mano», «… de madera», «… de
  hormigón», «steel framing precio m2», «fabricantes…», «… Madrid», «…
  Galicia Asturias», «casetas prefabricadas hormigón»). Se eligieron las **7
  webs que más se repiten** y se bajaron unas 30 páginas suyas, más sus
  `robots.txt`, mapas del sitio y `llms.txt`.
- **Límite**: el buscador usado no es Google España desde un ordenador
  español. El orden exacto puede cambiar, pero estas webs salen una y otra
  vez. **Tu web no salió en ninguna de las 12 búsquedas**, lo que cuadra con
  la posición 41 de Search Console para «casas prefabricadas».

---

## 1. Los siete competidores

| Web | Qué es | Por qué sale |
|---|---|---|
| **idealista.com/news** | Guías de un portal inmobiliario | Sale en casi todas. Unos 40 modelos con marca, m² y precio. Recicla artículos viejos con «2026» en el título y la fecha nueva |
| **habitissimo.es** | Portal de presupuestos | Cifra en un recuadro arriba («precio medio 95.000 €»), una tabla, FAQ con marcado, valoraciones (352 votos) y autor con nombre |
| **cronoshare.com** | Portal de presupuestos | 88 páginas de Steel Framing por ciudad con precio mín./medio/máx. (360/950/1.300 €/m²) y 1.494 guías «cuánto cuesta» |
| **modularhome.es** | Fabricante de hormigón | **~50 artículos «precios de casas prefabricadas en [provincia]»** con €/m² y precio de 4 modelos, y 105 páginas de delegación |
| **casasinhaus.com** | Fabricante premium (InHAUS) | Marca: fábrica propia, 160 viviendas, premios, prensa, 111 modelos. **No publica ni un precio** (hay que registrarse) |
| **cocampo.com** | Medio rural | Lista «las 21 mejores empresas de casas prefabricadas» (actualizada el 23-10-2026). Lo que leen las IA cuando alguien pregunta qué empresa elegir |
| **realadvisor.es** | Blog inmobiliario | FAQ con marcado y rangos por material, pero con «2024» y «2025» en los títulos |

### Tabla comparativa

| | **Tu web** | idealista | habitissimo | cronoshare | modularhome | InHAUS |
|---|---|---|---|---|---|---|
| Respuesta con cifra en la primera frase | **Sí, en 558 páginas** | No (llega en el primer h2) | Sí (recuadro) | Solo en un widget | Solo en delegaciones | No |
| Tabla de precios en HTML | Sí (precios y comparativa) | 1 (prestada de un fabricante) | 1 por guía | No | No | No |
| Precio por modelo con marca | **No** | ~40 | 8 (hormigón) | No | Sí, 4 modelos por artículo | Oculto |
| FAQ con marcado FAQPage | Sí, 313 páginas | No | Sí (4-9) | No | Sí (empresa y delegaciones) | No |
| Marcado de oferta (Service/Product) | **Sí** (Service con €/m²) | No | Product (con errores) | No | No | No |
| Autor con nombre | **No** | Sí | Sí | No | «admin» | No |
| Fecha visible y en el marcado | Sí, real | Sí (reciclada) | Sí | No | Sí | Parcial |
| Páginas por ciudad | **~495 (99 localidades × 5 familias)** | No | Solo un h3 | 88 (Steel Framing) | ~155 | ~30 de 2015 |
| Datos locales de verdad | **No** (plantilla) | — | No | Profesionales locales | No (plantilla con municipios) | No |
| Teléfono, dirección, quiénes somos | **No** | — | — | — | Teléfono 900, ISO, 570 viviendas | Teléfono, fábrica, equipo |
| Obras reales y reseñas | **No** | — | Votos | 176 reseñas | Testimonios con nombre | Testimonios, premios |
| Formulario que envía | **No** (solo botón de correo) | — | Sí | Sí | Sí | Sí |
| `llms.txt` y bots de IA nombrados | **Sí** | No | No | No | No | No |

---

## 2. Lo que tienes mejor

1. **La respuesta arriba**: el «En resumen» con precio, plazo y licencia bajo
   el título es justo lo que copian las IA. Solo habitissimo hace algo
   parecido.
2. **El marcado más completo** de las siete: FAQPage, Service con precio por
   m², migas por niveles, Organization, fechas reales.
3. **Cobertura**: 99 localidades en cada familia, y las cuatro líneas
   (madera, hormigón, Steel Framing, casetas). Nadie más cubre Steel Framing
   con texto (cronoshare solo pone un listado).
4. **Eres el único con `llms.txt`** y con los bots de IA nombrados en
   `robots.txt`. Ninguno de ellos bloquea a las IA, así que no es una ventaja
   decisiva, pero suma.
5. **Las ciudades funcionan donde hay poca competencia**: Chiclana (posición
   9), Utrera (15), Aranda de Duero (12), Gandía (12), Ponferrada (18).

## 3. Lo que te frena frente a ellos

1. **No se puede contactar contigo de verdad.** No hay formulario (falta la
   clave de Web3Forms en `site.json`), ni teléfono, ni dirección, ni NIF.
   Analytics está vacío: no sabes cuántas visitas acaban en contacto. Todos
   los competidores tienen formulario y casi todos teléfono.
2. **Nadie sabe quién eres.** Ni «quiénes somos», ni autor, ni obras, ni
   reseñas. InHAUS gana con eso sin dar un precio; modularhome pone «570
   viviendas», ISO y testimonios con nombre. Para las IA, una web sin
   empresa detrás es una fuente débil.
3. **Tus precios son genéricos y sin fuente.** Las cifras del «En resumen»
   (madera 600-900 €/m², Steel Framing desde 450, hormigón 900-1.500) no
   dicen si son kit, obra gris o llave en mano, ni si llevan IVA, ni de dónde
   salen. Frente al mercado:

   | | Tu web | Lo que publica la competencia |
   |---|---|---|
   | Madera | 600-900 €/m² terminada | 1.000-1.400 €/m² (tabla de idealista); kits desde ~8.000 € (Pineca); 400-900 €/m² modular (habitissimo) |
   | Hormigón | 900-1.500 €/m² | 700-1.800, media 1.230 €/m² (habitissimo); 400-560 €/m² estructura y 1.300-1.650 llave en mano (modularhome) |
   | Steel Framing | desde 360 obra gris, 450 terminada | 360-1.300, media 950 €/m² (cronoshare); 500 a más de 1.300 con acabados |

   Tu rango de madera queda **por debajo** de casi todos para casa
   terminada, y el de Steel Framing también. No es que esté mal, pero sin
   decir qué incluye no se puede defender.
4. **Ciudades de plantilla**: se parecen entre sí un 89-98 %. Modularhome
   hace lo mismo, pero al menos nombra municipios y pone cifras en euros.
5. **La palabra clave repetida de más**: unas 75 veces en cada página
   genérica de ciudad. Ninguno de los siete pasa de unas 20.
6. **Sin modelos con nombre y precio.** Es lo que más citan las IA («Cube 100,
   156.000 € + IVA»). Tu `/modelos/` tiene 550 palabras y ningún modelo con
   precio.
7. **No sales en las listas de empresas** (idealista y cocampo): ni
   prefabricadascasas.es ni casascontenedores.es.

---

## 4. Huecos, por orden

**Quién**: **Yo** = lo hago sin más · **Permiso** = lo hago si dices sí ·
**Datos** = necesito datos tuyos · **Tú** = lo haces tú.

### Grupo 1. Lo que hace perder contactos (antes que el SEO)

| # | Qué | Impacto | Esfuerzo | Quién |
|---|---|---|---|---|
| 1 | **Formulario que envíe**: clave de Web3Forms y correo de destino en `site.json` | Muy alto | 5 min | **Datos** (la clave la sacas tú en web3forms.com) |
| 2 | **Analytics** (código GA4) y comprobar que el aviso de cookies de AdSense está activo antes de cargar nada | Alto | 15 min | **Datos** |
| 3 | **Teléfono visible**, y razón social, NIF y dirección en el aviso legal | Alto | 30 min | **Datos** |
| 4 | **Quitar promesas que no se cumplen**: «catálogo en PDF gratis» (no hay ningún PDF en la web), «descarga gratis» de planos, «te respondemos en 24-48 horas» | Medio (confianza) | 1 h | **Permiso** |

### Grupo 2. Lo que no necesita datos tuyos

| # | Qué | Impacto | Esfuerzo | Quién |
|---|---|---|---|---|
| 5 | **Tabla de precios de mercado con fuente y fecha**, separando kit, obra gris y llave en mano, y diciendo si lleva IVA. Es el hueco que nadie cubre: los propios lectores de idealista se quejan de que mezclan precios. Sustituye a las cifras actuales en todo el sitio con un script en seco primero | Muy alto | 1 día | **Permiso** (si no me das cifras tuyas: es la opción A de casascontenedores) |
| 6 | **Guía «qué incluye y qué no»**: cimentación, acometidas, proyecto y licencia, ICIO, IVA, transporte y grúa, con una tabla. Los datos están sueltos en habitissimo y realadvisor; nadie los junta | Alto | 1 día | **Yo** (en `/precios/` y `/llave-en-mano/`, o página nueva) |
| 7 | **Steel Framing**: ampliar `/steel-framing-precios/` (15.286 impresiones, posición 53). Cronoshare solo tiene listados de profesionales que ni hacen Steel Framing | Alto | medio día | **Yo** |
| 8 | **Ampliar las páginas que más traen**: portada (posición 81), `/precios/`, `/modelos/`, `/baratas/`, `/llave-en-mano/`, `/madera/`, `/casas-prefabricadas-100-m2-precio/` (597 palabras) | Alto | 2-3 días | **Yo** |
| 9 | **Página «cómo calculamos los precios»** (fuentes, fecha, qué incluye cada rango), como el recuadro «¿Cómo obtenemos los precios?» de habitissimo. Da credibilidad sin necesitar obras | Medio | medio día | **Yo** |
| 10 | **Ciudades con datos locales verificables**: ley del suelo de la comunidad, documento de habitabilidad, zona climática del CTE, clase de suelo habitual. Empezar por las que ya están en el top 40 (Gandía, Ponferrada, Crevillente, Terrassa, Cartagena, Huelva, Ávila, Alcorcón). Así se supera el «falso local» de modularhome | Alto | por tandas | **Yo** (fichas verificadas antes de redactar) |
| 11 | **Modelos por superficie** (50, 80, 100, 120, 150 m²) con distribución y rango de mercado, sin inventar modelos ni marcas | Medio | 2 días | **Yo** |
| 12 | **Bajar la palabra clave** de ~75 a ~10 veces en las 92 genéricas y variar las frases que salen en cientos de páginas | Medio-alto | 1 día con script | **Permiso** |

### Grupo 3. Lo que necesita cifras o datos reales

| # | Qué | Impacto | Quién |
|---|---|---|---|
| 13 | **Precios propios por modelo** (con marcado de oferta en cada ficha). Es lo que más citan las IA | Muy alto | **Datos** |
| 14 | **Quiénes somos, autor con nombre, obras reales con lugar y fotos, reseñas** | Muy alto | **Datos** |
| 15 | **Entrar en las listas** de idealista y cocampo (escribirles con datos de la empresa) | Medio | **Tú** |
| 16 | **Decidir qué web sale por «casas prefabricadas»**: esta o casascontenedores.es, que tiene su propia `/casas-prefabricadas/` con 624 enlaces internos | Alto | **Tú** |

---

## 5. Recomendaciones AEO (para que las IA te citen)

1. **Una cifra con contexto en la primera frase**: «desde X €/m² llave en
   mano, sin terreno ni licencia, IVA aparte, octubre de 2026». Ya tienes la
   primera mitad; falta el contexto.
2. **Una sola tabla de precios** para todo el sitio, con fecha y fuente, y que
   el «En resumen», las FAQ, el marcado Service y `llms.txt` lean de ella.
   Hoy ya comparten cifras; falta que tengan respaldo.
3. **Autor con nombre** en el marcado (`Article` con `author` y
   `datePublished`) y una página sobre quién escribe y de dónde salen los
   datos.
4. **FAQ más corta y propia en cada ciudad**: las de `faq.js` son las mismas
   preguntas con el nombre cambiado en unas 100 páginas por familia.
5. **No reciclar fechas**: idealista cambia la fecha sin cambiar el texto, y
   los lectores lo notan. Tus fechas ya son reales; mantenlas así.
6. **Marcado de valoraciones solo con reseñas reales**: si llegan.

---

## 6. Propuesta de estructura

```
/ (casas prefabricadas: guía y comparativa)
├── /precios/  ← hub de cifras (tabla única, «qué incluye», «cómo calculamos»)
│   ├── /casas-prefabricadas-100-m2-precio/  y modelos por superficie
│   ├── /baratas/  /casas-prefabricadas-menos-100000-euros/
│   └── /llave-en-mano/  /financiacion/  /licencia-casa-prefabricada-terreno-rustico/
├── /madera/        → 99 ciudades /casas-de-madera-*/
├── /hormigon/      → 99 ciudades /hormigon-*/
├── /casas-steel-framing/ + /steel-framing-precios/ → 99 ciudades /steel-framing-*/
├── /casetas/ y temas de casetas → 99 ciudades /casetas-*/
└── 99 genéricas por lugar (/madrid/, /galicia/…) → enlazan a las 4 líneas de su lugar
```

Las ciudades enlazan a su hub y al de precios; los bloques generales viven en
los hubs y no se repiten en cada ciudad.

---

## 7. Siguiente paso

Con lo que contestes al cuestionario de `PLAN-SEO-CASAS-PREFABRICADAS.md`
(sobre todo las preguntas 1, 2 y 6), monto el motor de ampliaciones (Fase 2)
y empiezo por los huecos 5-8. Los del grupo 1 son cinco minutos cada uno en
cuanto tenga la clave del formulario y el código de Analytics.

---

## Fuentes (leídas el 27-10-2026)

- idealista/news: [cuánto cuesta](https://www.idealista.com/news/node/769643),
  [baratas](https://www.idealista.com/news/node/796559),
  [hormigón](https://www.idealista.com/news/node/809444),
  [madera](https://www.idealista.com/news/node/817410),
  [100 m²](https://www.idealista.com/news/node/794631),
  [mejores empresas](https://www.idealista.com/news/node/790670)
- habitissimo: [casas prefabricadas](https://www.habitissimo.es/presupuestos/construccion-casas-prefabricadas),
  [hormigón](https://www.habitissimo.es/presupuestos/construir-casa-prefabricada-de-hormigon),
  [madera](https://www.habitissimo.es/presupuestos/construir-casa-de-madera),
  [empresas en Asturias](https://www.habitissimo.es/empresas/construccion-casas-prefabricadas/asturias)
- cronoshare: [Steel Framing](https://www.cronoshare.com/servicios/construccion-steel-framing),
  [Madrid](https://www.cronoshare.com/servicios/construccion-steel-framing/madrid/madrid),
  [Zaragoza](https://www.cronoshare.com/servicios/construccion-steel-framing/zaragoza/zaragoza)
- modularhome.es: [portada](https://modularhome.es/),
  [precios en Asturias](https://modularhome.es/blog/precios-de-casas-prefabricadas-en-asturias/),
  [precios en Cádiz](https://modularhome.es/blog/precios-de-casas-prefabricadas-en-cadiz/),
  [delegación Cádiz](https://modularhome.es/delegaciones/casas-modulares-en-cadiz/),
  [casa Dalí](https://modularhome.es/viviendas-prefabricadas/casa-dali/)
- casasinhaus.com: [portada](https://casasinhaus.com/),
  [precios](https://casasinhaus.com/precios-casas-prefabricadas-inhaus/),
  [llave en mano](https://casasinhaus.com/casas-prefabricadas-llave-en-mano/),
  [Madrid](https://casasinhaus.com/casas-prefabricadas-madrid/)
- [cocampo: mejores empresas](https://www.cocampo.com/es/es/noticias/mejores-empresas-de-casas-prefabricadas-en-espana/)
- realadvisor: [cuánto cuesta](https://realadvisor.es/es/blog/cuanto-cuesta-una-casa-prefabricada),
  [casas modulares](https://realadvisor.es/es/blog/precios-casas-modulares)
