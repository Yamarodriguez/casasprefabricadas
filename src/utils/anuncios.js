/* Bloques de AdSense puestos a mano, además de los automáticos.

   Los identificadores de cada bloque (data-ad-slot) están en
   src/data/site.json → anuncios. Un identificador vacío = ese bloque no se
   pinta: el código queda listo y apagado hasta que se creen en el panel.

   Dónde van (todas son zonas de lectura; nunca junto al formulario):
   - superior   tras la tabla de precios si la página la tiene; si no, tras
                el cuadro «En resumen». Es lo primero que lee quien llega
                desde Google.
   - articulo   «In-article» entre bloques del texto: antes de un H2 suelto
                o de una caja (rejilla, galería, preguntas), nunca dentro de
                ella ni entre un H2 y lo que presenta. Como mucho
                `maximoEnTexto`, separados `palabrasEntreAnuncios` palabras
                entre sí y del superior, y a 150 del formulario.
   - multiplex  al final del contenido, antes de la franja de cierre.

   El script de AdSense se carga diferido (Base.astro): cada bloque deja
   su push() en la cola window.adsbygoogle y se rellena cuando llega. */
import site from '../data/site.json';

const conf = site.anuncios || {};
const cliente = site.adsense;
const valido = (slot) => Boolean(cliente && slot && /^\d+$/.test(String(slot)));
const numero = (v, porDefecto) => (Number.isFinite(v) ? Math.max(0, v) : porDefecto);

export function hayAnuncios(ruta) {
  return Boolean(cliente) && !(conf.sinAnuncios || []).includes(ruta);
}

const FORMATOS = {
  superior: 'data-ad-format="auto" data-full-width-responsive="true"',
  articulo: 'data-ad-layout="in-article" data-ad-format="fluid"',
  multiplex: 'data-ad-format="autorelaxed"',
};

/** HTML de un bloque, o '' si no hay identificador. */
export function bloque(tipo) {
  const slot = conf[tipo];
  if (!valido(slot)) return '';
  return (
    `<aside class="anuncio anuncio--${tipo}" aria-label="Publicidad">` +
    `<p class="anuncio__etiqueta">Publicidad</p>` +
    `<ins class="adsbygoogle" style="display:block" data-ad-client="${cliente}" data-ad-slot="${slot}" ${FORMATOS[tipo]}></ins>` +
    `<script>(window.adsbygoogle=window.adsbygoogle||[]).push({});</script>` +
    `</aside>`
  );
}

/* etiquetas que abren una caja: lo de dentro no se parte */
const CAJAS = new Set(['div', 'section', 'nav', 'aside', 'details', 'ul', 'ol', 'table', 'figure', 'form', 'article', 'header', 'footer']);
const ETIQUETA = /<(\/?)([a-z][a-z0-9]*)\b([^>]*?)(\/?)>/gi;
const contar = (texto) => (texto.replace(/&[a-z#0-9]+;/gi, ' ').match(/[\p{L}\p{N}]+/gu) || []).length;
const LEJOS_DEL_FORMULARIO = 150; // palabras
const LEJOS_DEL_FINAL = 250; // palabras: al final ya va el multiplex

/** Si el superior (tras la tabla) quedó a menos de 150 palabras del
    formulario, se quita de ahí: devuelve { html, quitado } y la página lo
    pone tras el resumen. Un anuncio pegado al formulario le roba la
    atención justo donde se pide el presupuesto. */
export function alejarDelFormulario(html) {
  const ini = html.indexOf('<aside class="anuncio anuncio--superior"');
  if (ini < 0) return { html, quitado: false };
  const fin = html.indexOf('</aside>', ini) + '</aside>'.length;
  const form = html.indexOf('data-formulario="1"', fin);
  const entre = form < 0 ? Infinity : contar(html.slice(fin, form).replace(/<[^>]+>/g, ' '));
  if (entre >= LEJOS_DEL_FORMULARIO) return { html, quitado: false };
  return { html: html.slice(0, ini) + html.slice(fin), quitado: true };
}

/** Reparte el bloque «articulo» entre los bloques sueltos del texto. */
export function intercalarEnTexto(html) {
  const anuncio = bloque('articulo');
  if (!anuncio) return html;
  const hueco = numero(conf.palabrasEntreAnuncios, 400);
  const maximo = numero(conf.maximoEnTexto, 3);

  /* una pasada: nivel de anidamiento y palabras leídas hasta cada etiqueta */
  const candidatos = [];
  const anuncios = []; // en palabras
  const formularios = []; // en palabras
  let nivel = 0;
  let palabras = 0;
  let ultimo = 0;
  let enScript = false;
  let finH2 = -1; // dónde acabó el último H2 suelto
  for (const m of html.matchAll(ETIQUETA)) {
    if (!enScript) palabras += contar(html.slice(ultimo, m.index));
    ultimo = m.index + m[0].length;
    const [, cierra, nombre, atributos, autocierre] = m;
    const tag = nombre.toLowerCase();
    if (tag === 'script') { enScript = !cierra; continue; }
    if (nivel === 0) {
      if (cierra && tag === 'h2') finH2 = ultimo;
      if (!cierra) {
        if (tag === 'aside' && /\banuncio\b/.test(atributos)) anuncios.push(palabras);
        else if (/data-formulario="1"/.test(atributos)) formularios.push(palabras);
        else if (tag === 'h2') candidatos.push({ pos: m.index, palabras });
        /* una caja, salvo que vaya justo detrás de su H2 */
        else if (CAJAS.has(tag) && !(finH2 >= 0 && html.slice(finH2, m.index).trim() === '')) {
          candidatos.push({ pos: m.index, palabras });
        }
      }
    }
    if (CAJAS.has(tag) && !autocierre) nivel = Math.max(0, nivel + (cierra ? -1 : 1));
  }
  const total = palabras + contar(html.slice(ultimo));

  const elegidos = [];
  for (const c of candidatos) {
    if (elegidos.length >= maximo) break;
    const lejos = (lista, d) => lista.every((p) => Math.abs(p - c.palabras) >= d);
    if (c.palabras < hueco) continue;
    if (total - c.palabras < LEJOS_DEL_FINAL) continue;
    if (!lejos(formularios, LEJOS_DEL_FORMULARIO)) continue;
    if (!lejos(anuncios, hueco) || !lejos(elegidos.map((e) => e.palabras), hueco)) continue;
    elegidos.push(c);
  }

  let salida = html;
  for (const e of elegidos.reverse()) salida = salida.slice(0, e.pos) + anuncio + salida.slice(e.pos);
  return salida;
}
