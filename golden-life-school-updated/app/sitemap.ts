import type { MetadataRoute } from 'next'

const SITE = 'https://golden-life-school.vercel.app'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/about', '/academics', '/admission', '/notice', '/result', '/gallery', '/blog', '/contact']
  return pages.map((p) => ({
    url: SITE + p,
    changeFrequency: p === '' || p === '/notice' ? 'weekly' : 'monthly',
    priority: p === '' ? 1 : p === '/admission' || p === '/result' ? 0.9 : 0.7,
  }))
}
