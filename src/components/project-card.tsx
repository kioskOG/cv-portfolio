import React from 'react'
import { ArrowUpRight, Star } from 'lucide-react'

interface Props {
	title: string
	description: string
	tags: readonly string[]
	link?: string
	isNew?: boolean
	stars?: number
	language?: string | null
}

function host(link: string) {
	try {
		const u = new URL(link)
		return u.hostname.replace('www.', '') === 'github.com' ? 'GitHub' : u.hostname.replace('www.', '')
	} catch {
		return ''
	}
}

export const ProjectCard = React.memo(function ProjectCard({ title, description, tags, link, isNew, stars, language }: Props) {
	const Wrapper = (link ? 'a' : 'div') as 'a'
	const props = link ? { href: link, target: '_blank', rel: 'noreferrer', 'aria-label': `Open ${title}` } : {}
	return (
		<Wrapper {...props} className='glass glass-lift group flex h-full flex-col justify-between gap-8 p-6 [--glass-r:1.5rem]'>
			<div>
				<div className='mb-3 flex items-start justify-between gap-3'>
					<h3 className='font-display text-[1.7rem] leading-tight transition-colors group-hover:text-primary'>{title}</h3>
					{link && (
						<ArrowUpRight className='mt-1.5 size-5 shrink-0 text-muted-foreground opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary group-hover:opacity-100' />
					)}
				</div>
				{isNew && (
					<span className='eyebrow mb-3 inline-flex items-center gap-1.5 text-primary'>
						<span className='size-1.5 rounded-full bg-primary' /> New
					</span>
				)}
				<p className='text-sm leading-relaxed text-muted-foreground'>{description}</p>
			</div>
			<div className='space-y-4'>
				<ul className='flex flex-wrap gap-x-3 gap-y-1'>
					{tags.map((t) => (
						<li key={t} className='font-mono text-[11px] text-muted-foreground/80'>
							{t}
						</li>
					))}
				</ul>
				{link && (
					<div className='flex items-center justify-between border-t border-foreground/10 pt-4 font-mono text-[11px] text-muted-foreground'>
						<span>{host(link)}</span>
						<span className='flex items-center gap-3'>
							{language && <span>{language}</span>}
							{typeof stars === 'number' && (
								<span className='inline-flex items-center gap-1'>
									<Star className='size-3' /> {stars}
								</span>
							)}
						</span>
					</div>
				)}
			</div>
		</Wrapper>
	)
})
