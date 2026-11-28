'use client'

import { useEffect } from 'react'

/** One delegated listener: feeds pointer position into every .glass surface so its specular light follows the cursor. */
export function GlassLight() {
	useEffect(() => {
		if (window.matchMedia('(pointer: coarse)').matches) return
		let raf = 0
		const onMove = (e: PointerEvent) => {
			const el = (e.target as HTMLElement | null)?.closest<HTMLElement>('.glass')
			if (!el) return
			cancelAnimationFrame(raf)
			raf = requestAnimationFrame(() => {
				const r = el.getBoundingClientRect()
				el.style.setProperty('--mx', `${e.clientX - r.left}px`)
				el.style.setProperty('--my', `${e.clientY - r.top}px`)
			})
		}
		document.addEventListener('pointermove', onMove, { passive: true })
		return () => {
			document.removeEventListener('pointermove', onMove)
			cancelAnimationFrame(raf)
		}
	}, [])
	return null
}
