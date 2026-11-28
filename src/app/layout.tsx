// app/layout.tsx
import React from 'react'
import { type Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import Script from 'next/script'
import { Instrument_Serif } from 'next/font/google'
import { TooltipProvider } from '@/components/ui/tooltip'
import { RESUME_DATA } from '@/data/resume-data'
import { cn } from '@/lib/utils'
import { ThemeProvider } from 'next-themes'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { WebAnalytics } from '@/components/web-analytics'
import './globals.css'

const display = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-display', display: 'swap' })

export const metadata: Metadata = {
	metadataBase: new URL(RESUME_DATA.personalWebsiteUrl.url),
	title: `CV | ${RESUME_DATA.name}`,
	description: `${RESUME_DATA.about}`,
	keywords: ['DevOps', 'Cloud Engineer', 'Kubernetes', 'Terraform', 'AWS', 'GCP', 'Infrastructure', 'MLOps'],
	authors: [{ name: RESUME_DATA.name }],
	creator: RESUME_DATA.name,
	openGraph: {
		title: `CV | ${RESUME_DATA.name}`,
		description: RESUME_DATA.about,
		type: 'website',
		locale: 'en_US',
	},
	twitter: {
		card: 'summary_large_image',
		title: `CV | ${RESUME_DATA.name}`,
		description: RESUME_DATA.about,
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			'max-video-preview': -1,
			'max-image-preview': 'large',
			'max-snippet': -1,
		},
	},
	other: {
		'preload': `<${RESUME_DATA.avatar}>; rel=preload; as=image`
	}
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html
			lang='en'
			suppressHydrationWarning
			className={cn(
				GeistSans.variable,
				GeistMono.variable,
				display.variable
			)}
		>
			<body
				className={cn(
					'min-h-screen bg-background font-sans antialiased'
				)}
			>
				<Script id='js-fx-flags' strategy='beforeInteractive'>{"document.documentElement.classList.add('js');try{if(localStorage.getItem('fx')==='off')document.documentElement.dataset.fx='off'}catch(e){}"}</Script>
				<ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
					<TooltipProvider>
						{children}
					</TooltipProvider>
				</ThemeProvider>
				<Analytics />
				<SpeedInsights />
				<WebAnalytics />
			</body>
		</html>
	)
}
