import { Reveal } from '@/components/reveal'

export interface Testimonial {
	quote: string
	name: string
	role: string
	company?: string
	url?: string
}

/** Renders nothing until real testimonials exist in resume-data.tsx. */
export function Testimonials({ items }: { items: Testimonial[] }) {
	if (!items.length) return null
	return (
		<div className='grid gap-4 md:grid-cols-2'>
			{items.map((t, i) => (
				<Reveal key={t.name} delay={i * 70}>
					<figure className='glass flex h-full flex-col justify-between gap-8 p-7 sm:p-8'>
						<blockquote className='font-display text-2xl leading-snug sm:text-[1.7rem]'>“{t.quote}”</blockquote>
						<figcaption className='text-sm'>
							<span className='font-medium'>
								{t.url ? (
									<a href={t.url} target='_blank' rel='noopener noreferrer' className='hover:text-primary'>{t.name}</a>
								) : (
									t.name
								)}
							</span>
							<span className='block text-muted-foreground'>
								{t.role}
								{t.company ? `, ${t.company}` : ''}
							</span>
						</figcaption>
					</figure>
				</Reveal>
			))}
		</div>
	)
}
