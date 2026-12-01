// PILOTO de casas modulares por ciudad: /modulares-<ciudad>/.
// Parte de la página genérica de la ciudad ("Casas prefabricadas en X") y
// cambia el producto a "casas prefabricadas modulares" solo en el texto
// visible (no en enlaces ni atributos). Sin cifras nuevas. Foto: la de
// /modulares/.
//   node scripts/modulares-piloto.mjs
import fs from 'node:fs';

const NOMBRES = { lleida: 'Lleida', 'pais-vasco': 'País Vasco', 'santa-fe': 'Santa Fe', 'santa-maria': 'El Puerto de Santa María', castro: 'Castro Urdiales', chiclana: 'Chiclana de la Frontera', molina: 'Molina de Segura', vitoria: 'Vitoria-Gasteiz' };

/* todas las localidades: las que enlaza la home (lista "por localización") */
const home = JSON.parse(fs.readFileSync('src/content/pages/prefabricadas-casas.json', 'utf8')).cuerpo;
const lista = home.slice(home.lastIndexOf('por localizacion'.length ? 'Construcciones casas prefabricadas por localizacion' : ''));
const CIUDADES = [...lista.matchAll(/href="\/([a-z0-9-]+)\/"/g)].map((m) => m[1]).filter((s, i, a) => a.indexOf(s) === i).map((s) => {
  const pag = JSON.parse(fs.readFileSync(`src/content/pages/${s}.json`, 'utf8'));
  const lugar = pag.palabraClave.replace(/^casas\s+prefabricadas\s+/i, '').trim();
  return [s, `modulares-${s}`, NOMBRES[s] || lugar];
});

const dir = 'src/content/pages';
const leer = (s) => JSON.parse(fs.readFileSync(`${dir}/${s}.json`, 'utf8'));
const hero = leer('modulares').hero;

/* solo texto entre etiquetas; "casas prefabricadas" -> "casas prefabricadas modulares" */
const RX = /\b(casas?|viviendas?)(\s+prefabricadas?)(?!\s+modulares?)/gi;
const modular = (html) =>
  html
    .split(/(<[^>]+>)/)
    .map((p) => (p.startsWith('<') ? p : p.replace(RX, (m, a, b) => `${a}${b} ${/s$/i.test(b.trim()) ? 'modulares' : 'modular'}`)))
    .join('');
const enTitulos = (t) => t.replace(/^Casas Prefabricadas/i, 'Casas Prefabricadas Modulares').replace(/Casa prefabricada /i, 'Casa prefabricada modular ');

for (const [base, slug, lugar] of CIUDADES) {
  const dest = `${dir}/${slug}.json`;
  if (fs.existsSync(dest)) { console.log('ya existe', slug); continue; }
  const b = leer(base);
  const n = {
    ...b,
    slug,
    ruta: `/${slug}/`,
    titulo: `Casas Prefabricadas Modulares ${lugar}`,
    h1: `Casas prefabricadas modulares en ${lugar}, arquitectura y construcción de viviendas modulares`,
    tituloSeo: `Casas Prefabricadas Modulares ${lugar} - Casa modular ${lugar}`,
    descripcion: `Casas prefabricadas modulares ${lugar} ✅ Construcción de casas modulares, diseños y presupuesto ✅ viviendas modulares en ${lugar}`,
    palabraClave: `Casas Prefabricadas Modulares ${lugar}`,
    hero: { ...hero },
    faq: [],
    cuerpo: modular(b.cuerpo),
  };
  n.palabras = n.cuerpo.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  fs.writeFileSync(dest, JSON.stringify(n, null, 1) + '\n');
  console.log('creada', slug, n.palabras, 'palabras');
}

