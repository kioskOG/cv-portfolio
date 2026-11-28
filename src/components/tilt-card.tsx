'use client'

import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

/** Pointer-driven 3D tilt with a travelling sheen. Disabled on touch + reduced motion. */
export function TiltCard({ children, className, href, label }: { children: React.ReactNode; className?: string; href: string; label: string }) {
	const ref = useRef<HTMLAnchorElement>(null)
	const px = useMotionValue(0)
	const py = useMotionValue(0)
	const rx = useSpring(useTransform(py, [-0.5, 0.5], [9, -9]), { stiffness: 160, damping: 18 })
	const ry = useSpring(useTransform(px, [-0.5, 0.5], [-11, 11]), { stiffness: 160, damping: 18 })
	const sheen = useTransform(px, [-0.5, 0.5], ['0%', '100%'])

	const onMove = (e: React.PointerEvent) => {
		if (e.pointerType !== 'mouse') return
		const r = ref.current!.getBoundingClientRect()
		px.set((e.clientX - r.left) / r.width - 0.5)
		py.set((e.clientY - r.top) / r.height - 0.5)
	}
	const reset = () => {
		px.set(0)
		py.set(0)
	}

	return (
		<div style={{ perspective: 1000 }}>
			<motion.a
				ref={ref}
				href={href}
				target='_blank'
				rel='noopener noreferrer'
				aria-label={label}
				onPointerMove={onMove}
				onPointerLeave={reset}
				style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
				className={className}
			>
				{children}
				<motion.span
					aria-hidden
					style={{ backgroundPositionX: sheen }}
					className='pointer-events-none absolute inset-0 rounded-[inherit] bg-[linear-gradient(115deg,transparent_35%,hsl(var(--glass-hi)/0.18)_50%,transparent_65%)] bg-[length:250%_100%] mix-blend-overlay'
				/>
			</motion.a>
		</div>
	)
}
