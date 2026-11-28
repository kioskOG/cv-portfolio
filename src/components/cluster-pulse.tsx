'use client'

import { useEffect, useMemo, useRef, useState } from 'react'

const EVENTS = [
	'argo-cd synced  payments-api  ✓',
	'karpenter scaled  +3 nodes  (spot)',
	'terraform apply  0 to destroy  ✓',
	'velero backup  completed  12.4 GiB',
	'cilium  0 dropped flows  /5m',
	'mlflow  model v14 → staging',
	'signoz  p99 142ms  within SLO'
]

const PODS = 60

/** A small, honest-to-label simulation of a healthy cluster: pods roll, events tick. */
export function ClusterPulse() {
	const [tick, setTick] = useState(0)
	const [rolling, setRolling] = useState<number[]>([])

	const ref = useRef<HTMLDivElement>(null)
	const [visible, setVisible] = useState(false)

	useEffect(() => {
		const el = ref.current
		if (!el) return
		const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
		io.observe(el)
		return () => io.disconnect()
	}, [])

	useEffect(() => {
		if (!visible || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
		const id = setInterval(() => {
			if (document.hidden) return
			setTick((t) => t + 1)
			const picks = Array.from({ length: 3 }, () => Math.floor(Math.random() * PODS))
			setRolling(picks)
			setTimeout(() => setRolling([]), 1100)
		}, 2600)
		return () => clearInterval(id)
	}, [visible])

	const log = useMemo(() => [0, 1, 2].map((i) => EVENTS[(tick + i) % EVENTS.length]), [tick])

	return (
		<div ref={ref} className='glass p-6 [--glass-r:1.5rem]' role='img' aria-label='Decorative simulation of a healthy Kubernetes cluster'>
			<div className='mb-5 flex items-center justify-between'>
				<div className='flex items-center gap-2.5'>
					<span className='pulse-dot' />
					<span className='font-mono text-xs'>eks-prod</span>
				</div>
				<span className='eyebrow'>simulated</span>
			</div>

			<div className='grid grid-cols-[repeat(20,minmax(0,1fr))] gap-[5px]'>
				{Array.from({ length: PODS }, (_, i) => (
					<span
						key={i}
						style={{ transitionDelay: `${(i % 7) * 30}ms` }}
						className={`aspect-square rounded-[3px] transition-all duration-500 ${
							rolling.includes(i) ? 'scale-75 bg-primary' : 'bg-foreground/[0.16]'
						}`}
					/>
				))}
			</div>

			<div className='mt-6 space-y-1.5 font-mono text-[11px] leading-relaxed text-muted-foreground'>
				{log.map((line, i) => (
					<p key={`${tick}-${i}`} style={{ opacity: 1 - i * 0.3 }} className='animate-fade-in truncate'>
						<span className='text-primary'>›</span> {line}
					</p>
				))}
			</div>
		</div>
	)
}
