import type { Metadata } from 'next'
import { HomePage } from '@/components/home-page'
import { DICT } from '@/i18n/dict'
import { RESUME_DATA } from '@/data/resume-data'

export const metadata: Metadata = {
	title: `बायोडाटा | ${RESUME_DATA.name}`,
	description: DICT.hi.about,
	alternates: { canonical: '/hi', languages: { en: '/', hi: '/hi', 'x-default': '/' } },
	openGraph: { title: `बायोडाटा | ${RESUME_DATA.name}`, description: DICT.hi.about, locale: 'hi_IN' }
}

export default function Page() {
	return <HomePage locale='hi' />
}
