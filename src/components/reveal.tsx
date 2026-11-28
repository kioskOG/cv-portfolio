'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

export function Reveal({
	children,
	className,
	delay = 0,
	as: Tag = 'div'
}: {
	children: React.ReactNode
	className?: string
	delay?: number
	as?: 'div' | 'li' | 'section'
}) {
	const ref = useRef<HTMLDivElement>(null)
	const [shown, setShown] = useState(false)

	useEffect(() => {
		const el = ref.current
		if (!el) return
		const io = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setShown(true)
					io.disconnect()
				}
			},
			{ threshold: 0.08, rootMargin: '0px 0px -6% 0px' }
		)
		io.observe(el)
		return () => io.disconnect()
	}, [])

	const Comp = Tag as 'div'
	return (
		<Comp ref={ref} className={cn('reveal', shown && 'in', className)} style={{ ['--d' as string]: `${delay}ms` }}>
			{children}
		</Comp>
	)
}
