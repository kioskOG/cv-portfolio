'use client'

import { useEffect, useRef } from 'react'

/** Ambient light field. Scroll feeds --sy so the light drifts slower than the content (parallax depth). */
export function AmbientField() {
	const ref = useRef<HTMLDivElement>(null)
	useEffect(() => {
		let raf = 0
		const onScroll = () => {
			cancelAnimationFrame(raf)
			raf = requestAnimationFrame(() => ref.current?.style.setProperty('--sy', String(window.scrollY)))
		}
		window.addEventListener('scroll', onScroll, { passive: true })
		return () => {
			window.removeEventListener('scroll', onScroll)
			cancelAnimationFrame(raf)
		}
	}, [])
	return (
		<div ref={ref} className='ambient' aria-hidden>
			<i />
			<i />
			<i />
		</div>
	)
}
