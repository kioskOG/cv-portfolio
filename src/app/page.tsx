import type { Metadata } from 'next'
import { HomePage } from '@/components/home-page'

export const metadata: Metadata = {
	alternates: { canonical: '/', languages: { en: '/', hi: '/hi', 'x-default': '/' } }
}

export default function Page() {
	return <HomePage locale='en' />
}
