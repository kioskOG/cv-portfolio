import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { CASE_STUDIES } from '@/data/case-studies'
import { Reveal } from '@/components/reveal'

export function CaseStudyList({ heading = 'Case studies', cta = 'Read the case study' }: { heading?: string; cta?: string }) {
	return (
		<div className='mt-16'>
			<Reveal>
				<p className='eyebrow mb-5'>{heading}</p>
			</Reveal>
			<div className='grid gap-4 md:grid-cols-2'>
				{CASE_STUDIES.map((c, i) => (
					<Reveal key={c.slug} delay={i * 70}>
						<Link href={`/work/${c.slug}`} className='glass glass-lift group flex h-full flex-col justify-between gap-8 p-7'>
							<div>
								<p className='eyebrow mb-3'>{c.client}</p>
								<h3 className='font-display text-[1.7rem] leading-tight transition-colors group-hover:text-primary'>{c.title}</h3>
							</div>
							<div className='flex items-end justify-between gap-4'>
								<div className='flex gap-6'>
									{c.stats.slice(0, 2).map((s) => (
										<div key={s.label}>
											<div className='font-display text-3xl leading-none'>{s.value}</div>
											<div className='eyebrow mt-2 !text-[10px]'>{s.label}</div>
										</div>
									))}
								</div>
								<span className='sr-only'>{cta}</span>
								<ArrowUpRight className='size-5 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary' aria-hidden />
							</div>
						</Link>
					</Reveal>
				))}
			</div>
		</div>
	)
}
