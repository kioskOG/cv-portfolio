import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'
import { CASE_STUDIES } from '@/data/case-studies'

export default function sitemap(): MetadataRoute.Sitemap {
	const now = new Date()
	const alt = (path: string) => ({ languages: { en: `${SITE_URL}${path}`, hi: `${SITE_URL}/hi${path === '/' ? '' : path}` } })
	return [
		{ url: SITE_URL, lastModified: now, changeFrequency: 'monthly', priority: 1, alternates: alt('/') },
		{ url: `${SITE_URL}/hi`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
		{ url: `${SITE_URL}/resume`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
		...CASE_STUDIES.map((c) => ({
			url: `${SITE_URL}/work/${c.slug}`,
			lastModified: now,
			changeFrequency: 'yearly' as const,
			priority: 0.7
		}))
	]
}
