import { groq } from 'next-sanity'

// Service queries
export const servicesQuery = groq`
  *[_type == "service"] | order(order asc) {
    _id,
    title,
    description,
    icon,
    category,
    features,
    order
  }
`

export const serviceByIdQuery = groq`
  *[_type == "service" && _id == $id][0] {
    _id,
    title,
    description,
    icon,
    category,
    features,
    order
  }
`

// Case study queries
export const caseStudiesQuery = groq`
  *[_type == "caseStudy"] | order(publishedAt desc) {
    _id,
    title,
    industry,
    challenge,
    solution,
    results,
    metrics,
    publishedAt
  }
`

export const caseStudyByIdQuery = groq`
  *[_type == "caseStudy" && _id == $id][0] {
    _id,
    title,
    industry,
    challenge,
    solution,
    results,
    metrics,
    publishedAt
  }
`

// Site settings query
export const siteSettingsQuery = groq`
  *[_type == "siteSettings"][0] {
    _id,
    companyName,
    tagline,
    email,
    phone,
    address,
    socialMedia,
    seo
  }
`

