'use client'

import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'

interface Work {
	company: string
	link?: string
	badges: string[]
	jobs: { title: string; start: string; end: string; description: string[]; highlights?: { value: string; label: string }[] }[]
}

export function WorkTimeline({ work }: { work: Work[] }) {
	return (
		<ol className='space-y-5'>
			{work.map((w, i) => (
				<Reveal as='li' key={w.company} delay={i * 60} className='list-none'>
					<article className='glass glass-lift grid gap-8 p-6 sm:p-9 lg:grid-cols-[220px_1fr]'>
						<div className='lg:sticky lg:top-24 lg:self-start'>
							<p className='eyebrow mb-3'>
								{w.jobs[w.jobs.length - 1]?.start} — {w.jobs[0]?.end}
							</p>
							<h3 className='font-display text-3xl leading-tight'>
								{w.link ? (
									<a
										href={w.link}
										target='_blank'
										rel='noreferrer'
										className='group inline-flex items-start gap-1 hover:text-primary'
									>
										{w.company}
										<ArrowUpRight className='mt-1.5 size-5 shrink-0 opacity-40 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100' />
									</a>
								) : (
									w.company
								)}
							</h3>
							{w.badges.length > 0 && (
								<div className='mt-3 flex flex-wrap gap-1.5'>
									{w.badges.map((b) => (
										<span key={b} className='eyebrow rounded-full px-2.5 py-1 ring-1 ring-inset ring-foreground/15'>
											{b}
										</span>
									))}
								</div>
							)}
						</div>

						<div className='space-y-9'>
							{w.jobs.map((job, ji) => (
								<div key={ji} className={ji > 0 ? 'border-t border-foreground/10 pt-9' : ''}>
									<div className='mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1'>
										<h4 className='text-lg font-medium tracking-tight'>{job.title}</h4>
										<time className='font-mono text-xs tabular-nums text-muted-foreground'>
											{job.start} — {job.end}
										</time>
									</div>
									{job.highlights && (
										<dl className='mb-8 grid grid-cols-2 gap-x-6 gap-y-6 rounded-2xl bg-foreground/[0.04] p-5 ring-1 ring-inset ring-foreground/10 sm:grid-cols-4'>
											{job.highlights.map((h) => (
												<div key={h.label}>
													<dd className='font-display text-4xl leading-none text-primary sm:text-5xl'>{h.value}</dd>
													<dt className='mt-2 text-xs leading-snug text-muted-foreground'>{h.label}</dt>
												</div>
											))}
										</dl>
									)}
									<ul className='space-y-2.5 text-[15px] leading-relaxed text-muted-foreground'>
										{job.description.map((d, di) => (
											<Reveal as='li' key={di} delay={Math.min(di, 8) * 55} className='relative list-none pl-5 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-primary'>
												{d}
											</Reveal>
										))}
									</ul>
								</div>
							))}
						</div>
					</article>
				</Reveal>
			))}
		</ol>
	)
}
