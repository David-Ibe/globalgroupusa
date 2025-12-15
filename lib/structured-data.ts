// JSON-LD Structured Data for SEO

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Global Group USA',
  alternateName: 'Global Group USA Consulting',
  url: 'https://globalgroupusa.com',
  logo: 'https://globalgroupusa.com/logo.png',
  description:
    'Leading management and financial engineering consulting firm with 30+ years of expertise serving enterprises, governments, and NGOs worldwide.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '595 Rainbow Drive',
    addressLocality: 'Sumter',
    addressRegion: 'SC',
    postalCode: '29150',
    addressCountry: 'US',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+1-803-481-5935',
    contactType: 'Customer Service',
    email: 'info@globalgroupusa.com',
    areaServed: 'Worldwide',
    availableLanguage: ['English'],
  },
  sameAs: [
    'https://www.linkedin.com/company/globalgroupusa',
  ],
  foundingDate: '1994',
  numberOfEmployees: {
    '@type': 'QuantitativeValue',
    value: '50-200',
  },
  areaServed: {
    '@type': 'GeoCircle',
    geoMidpoint: {
      '@type': 'GeoCoordinates',
      latitude: '40.7128',
      longitude: '-74.0060',
    },
    geoRadius: 'Worldwide',
  },
}

export const professionalServiceSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Global Group USA',
  image: 'https://globalgroupusa.com/logo.png',
  '@id': 'https://globalgroupusa.com',
  url: 'https://globalgroupusa.com',
  telephone: '+1-803-481-5935',
  priceRange: '$$$$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '595 Rainbow Drive',
    addressLocality: 'Sumter',
    addressRegion: 'SC',
    postalCode: '29150',
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 33.9204,
    longitude: -80.3414,
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '18:00',
  },
  sameAs: [
    'https://www.linkedin.com/company/globalgroupusa',
  ],
}

export const breadcrumbSchema = (items: { name: string; url: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
})

export const serviceSchema = (service: {
  name: string
  description: string
  url: string
}) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: service.name,
  description: service.description,
  provider: {
    '@type': 'Organization',
    name: 'Global Group USA',
    url: 'https://globalgroupusa.com',
  },
  url: service.url,
  areaServed: {
    '@type': 'Place',
    name: 'Worldwide',
  },
})

