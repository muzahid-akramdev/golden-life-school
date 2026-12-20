import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/student-portal', '/teacher-portal'],
    },
    sitemap: 'https://golden-life-school.vercel.app/sitemap.xml',
  }
}
