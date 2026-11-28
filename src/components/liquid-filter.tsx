'use client'

import { useEffect } from 'react'

/**
 * Registers an SVG displacement "lens" and flags Chromium so .glass-refract can bend
 * the backdrop (url() in backdrop-filter is Chromium-only; others keep the blur look).
 */
export function LiquidFilter() {
	useEffect(() => {
		const ua = navigator.userAgent
		const chromium = /Chrome|Chromium|Edg\//.test(ua) && !/Firefox/.test(ua)
		if (chromium && !window.matchMedia('(prefers-reduced-transparency: reduce)').matches) {
			document.documentElement.classList.add('can-refract')
		}
	}, [])

	return (
		<svg aria-hidden width='0' height='0' className='pointer-events-none absolute'>
			<defs>
				<filter id='liquid-lens' x='-5%' y='-5%' width='110%' height='110%' colorInterpolationFilters='sRGB'>
					<feTurbulence type='fractalNoise' baseFrequency='0.012 0.02' numOctaves='1' seed='7' result='noise' />
					<feGaussianBlur in='noise' stdDeviation='2' result='soft' />
					<feDisplacementMap in='SourceGraphic' in2='soft' scale='34' xChannelSelector='R' yChannelSelector='G' />
				</filter>
			</defs>
		</svg>
	)
}
