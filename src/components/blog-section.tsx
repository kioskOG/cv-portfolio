'use client'

import { useState, useEffect } from 'react'
import { ArrowUpRight, Rss } from 'lucide-react'

interface Blog {
	title: string
	description: string
	link: string
	date?: string | null
	readingMinutes?: number | null
	tags?: string[]
}

const FEED_URL = 'https://blog.jatinog.com/feed.xml'

const fmtDate = (iso: string) => new Date(iso).toLocaleDateString('en', { month: 'short', year: 'numeric' })

export function BlogSection({ blogs: initialBlogs = [], rssLabel = 'Subscribe via RSS' }: { blogs?: Blog[]; rssLabel?: string }) {
	const [blogs, setBlogs] = useState<Blog[]>(initialBlogs)
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		fetch('/api/rss')
			.then((r) => r.json())
			.then((data) => data.status === 'ok' && data.items && setBlogs(data.items))
			.catch((e) => console.error('Failed to fetch blogs:', e))
			.finally(() => setLoading(false))
	}, [])

	if (loading && blogs.length === 0) {
		return (
			<div className='glass divide-y divide-foreground/10'>
				{[0, 1, 2].map((i) => (
					<div key={i} className='space-y-3 p-7'>
						<div className='h-6 w-1/2 animate-pulse rounded-full bg-foreground/10' />
						<div className='h-4 w-3/4 animate-pulse rounded-full bg-foreground/5' />
					</div>
				))}
			</div>
		)
	}
	if (blogs.length === 0) return null

	return (
		<div>
		<div className='glass divide-y divide-foreground/10 overflow-hidden'>
			{blogs.map((blog, i) => (
				<a
					key={`${blog.link}-${i}`}
					href={blog.link}
					target='_blank'
					rel='noopener noreferrer'
					className='group grid items-baseline gap-x-8 gap-y-2 px-6 py-7 transition-colors hover:bg-foreground/[0.04] sm:px-9 md:grid-cols-[3rem_1fr_auto]'
				>
					<span className='eyebrow hidden md:block'>{String(i + 1).padStart(2, '0')}</span>
					<div>
						{(blog.date || blog.readingMinutes || (blog.tags && blog.tags.length > 0)) && (
							<p className='eyebrow mb-2.5 flex flex-wrap items-center gap-x-3 gap-y-1'>
								{blog.date && <time dateTime={blog.date}>{fmtDate(blog.date)}</time>}
								{blog.readingMinutes && <span>{blog.readingMinutes} min read</span>}
								{blog.tags?.map((t) => (
									<span key={t} className='text-primary'>#{t}</span>
								))}
							</p>
						)}
						<h3 className='font-display text-2xl leading-snug transition-colors group-hover:text-primary sm:text-[1.7rem]'>{blog.title}</h3>
						<p className='mt-2 line-clamp-2 max-w-2xl text-sm leading-relaxed text-muted-foreground'>{blog.description}</p>
					</div>
					<ArrowUpRight className='hidden size-5 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-primary md:block' />
				</a>
			))}
		</div>
		<a href={FEED_URL} className='eyebrow mt-5 inline-flex items-center gap-2 transition-colors hover:text-primary'>
			<Rss className='size-3.5' /> {rssLabel}
		</a>
		</div>
	)
}
