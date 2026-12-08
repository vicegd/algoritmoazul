import articulos from '@site/src/data/articulos.json';
import temas from '@site/src/data/temas.json';

export {articulos, temas};

export function tema(slug) {
  return temas.find((t) => t.slug === slug) || {slug, name: slug, text: ''};
}

export function articulosDe(slug) {
  return articulos.filter((a) => a.temas.includes(slug));
}

export function formatDate(iso) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('es-ES', {day: 'numeric', month: 'long', year: 'numeric'});
}
