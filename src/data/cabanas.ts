/**
 * Cabañas, temporadas y tarifas orientativas (pesos argentinos, por noche, temporada 2026-2027).
 * Cambiar un precio acá actualiza las fichas, la tabla de tarifas y el estimado del formulario de consulta.
 */
export type SeasonKey = 'baja' | 'media' | 'alta';

export const seasons: { key: SeasonKey; name: string; months: string; minNights: number }[] = [
  { key: 'baja', name: 'Baja', months: 'Abril a junio · octubre y noviembre', minNights: 2 },
  { key: 'media', name: 'Media', months: 'Marzo · agosto y septiembre · 1 al 25 de diciembre', minNights: 3 },
  { key: 'alta', name: 'Alta', months: '26 de diciembre a febrero · julio · Semana Santa', minNights: 4 },
];

/** Temporada de una noche según su fecha (mes 0-11). Semana Santa y fines largos se confirman a mano. */
export function seasonOf(month: number, day: number): SeasonKey {
  if (month === 0 || month === 1 || month === 6 || (month === 11 && day >= 26)) return 'alta';
  if (month === 2 || month === 7 || month === 8 || month === 11) return 'media';
  return 'baja';
}

export type Cabana = {
  slug: string;
  name: string;
  short: string;
  guests: number;
  size: number;
  beds: string;
  desc: string;
  features: string[];
  prices: Record<SeasonKey, number>;
  photos: { id: string; alt: string }[];
};

export const cabanas: Cabana[] = [
  {
    slug: 'nire',
    name: 'Ñire',
    short: 'Para dos, con altillo bajo el techo a dos aguas',
    guests: 2,
    size: 38,
    beds: 'Cama queen en el altillo',
    desc: 'La más chica y la más buscada por parejas: estufa a leña, ventanal al bosque y un altillo con la cama mirando al techo de madera. Ideal para escapadas de tres o cuatro noches.',
    features: ['Estufa a leña + losa radiante', 'Kitchenette equipada', 'Ducha con buena presión', 'Deck con dos reposeras'],
    prices: { baja: 98000, media: 125000, alta: 158000 },
    photos: [
      { id: 'photo-1795460115288-029becd0e7ac', alt: 'Cama con almohadones tejidos y mesa de luz de tronco junto a la pared de madera' },
      { id: 'photo-1758983065583-9cea714214f9', alt: 'Altillo bajo el techo a dos aguas con cortinas abiertas hacia el valle' },
    ],
  },
  {
    slug: 'coihue',
    name: 'Coihue',
    short: 'Para cuatro, con living vidriado y salamandra',
    guests: 4,
    size: 62,
    beds: '1 dormitorio matrimonial · 1 con dos camas',
    desc: 'Living con ventanales en dos lados y una salamandra colgante que calienta todo el ambiente. Cocina completa para no depender de salir a comer y deck con parrilla para las noches de verano.',
    features: ['Salamandra + calefacción central', 'Cocina completa con horno', 'Deck con parrilla propia', 'Lugar para auto techado'],
    prices: { baja: 135000, media: 172000, alta: 215000 },
    photos: [
      { id: 'photo-1631756964162-25c8c07579b5', alt: 'Living de madera con salamandra negra, sillón y ventanales con sol de la tarde' },
      { id: 'photo-1631555542605-877a63b6e3a6', alt: 'Cocina integrada con mesada blanca, horno y repisa de madera bajo luces cálidas' },
    ],
  },
  {
    slug: 'lenga',
    name: 'Lenga',
    short: 'Casa para seis, con tinaja de agua caliente',
    guests: 6,
    size: 95,
    beds: '3 dormitorios · 2 baños',
    desc: 'La casa del fondo del terreno, en dos plantas, pensada para familias o dos parejas. Hogar a leña, mesa para ocho y una tinaja de agua caliente en el deck que encendemos cuando nos avisás.',
    features: ['Hogar a leña + calefacción central', 'Tinaja a leña en el deck', 'Lavarropas y secarropas', 'Dos lugares de estacionamiento'],
    prices: { baja: 185000, media: 236000, alta: 298000 },
    photos: [
      { id: 'photo-1794013798897-913c6a220409', alt: 'Fachada de madera de la casa iluminada por el sol del atardecer entre los árboles' },
      { id: 'photo-1697807713050-b0e7d00956a2', alt: 'Interior de madera con estufa verde encendida y la puerta abierta al deck' },
    ],
  },
];

export const ars = (n: number) => `$${n.toLocaleString('es-AR')}`;
export const minPrice = (c: Cabana) => Math.min(...Object.values(c.prices));
