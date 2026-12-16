/** JSON-LD schema.org/LodgingBusiness armado desde site.ts y data/cabanas.ts (se pasa a Base vía la prop `schema`). */
import { site } from '../config/site';
import { cabanas, minPrice } from '../data/cabanas';

export function lodgingSchema(opts: { image?: string } = {}) {
  const amenities = ['Wifi', 'Desayuno incluido', 'Estacionamiento gratuito', 'Calefacción', 'Parrilla', 'Se aceptan mascotas'];
  return {
    '@context': 'https://schema.org',
    '@type': site.schemaType,
    name: site.name,
    description: site.description,
    url: site.url,
    image: opts.image,
    telephone: site.contact.phone,
    email: site.contact.email,
    priceRange: site.priceRange,
    checkinTime: site.stay.checkin,
    checkoutTime: site.stay.checkout,
    petsAllowed: true,
    numberOfRooms: cabanas.length,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.contact.street,
      addressLocality: site.contact.city,
      addressRegion: site.contact.region,
      postalCode: site.contact.postalCode,
      addressCountry: 'AR',
    },
    geo: { '@type': 'GeoCoordinates', latitude: site.contact.geo.lat, longitude: site.contact.geo.lng },
    amenityFeature: amenities.map((name) => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
    containsPlace: cabanas.map((c) => ({
      '@type': 'Accommodation',
      name: `Cabaña ${c.name}`,
      description: c.desc,
      occupancy: { '@type': 'QuantitativeValue', maxValue: c.guests },
      floorSize: { '@type': 'QuantitativeValue', value: c.size, unitCode: 'MTK' },
      offers: { '@type': 'Offer', price: minPrice(c), priceCurrency: 'ARS', description: 'Tarifa orientativa por noche, desde' },
    })),
  };
}
