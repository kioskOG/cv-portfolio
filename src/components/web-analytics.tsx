import Script from 'next/script'

/** Privacy-friendly analytics — renders only when configured via env. No cookies. */
export function WebAnalytics() {
	const plausible = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN
	const umamiId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID
	const umamiSrc = process.env.NEXT_PUBLIC_UMAMI_SRC || 'https://cloud.umami.is/script.js'
	return (
		<>
			{plausible && <Script defer data-domain={plausible} src='https://plausible.io/js/script.js' strategy='afterInteractive' />}
			{umamiId && <Script defer data-website-id={umamiId} src={umamiSrc} strategy='afterInteractive' />}
		</>
	)
}
