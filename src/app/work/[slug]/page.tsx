import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { CASE_STUDIES, getCaseStudy } from '@/data/case-studies'
import { RESUME_DATA } from '@/data/resume-data'
import { SITE_URL } from '@/lib/site'
import { PageShell } from '@/components/page-shell'
import { JsonLd } from '@/components/json-ld'
import { Reveal } from '@/components/reveal'
import { Badge } from '@/components/ui/badge'

type Params = { slug: string }

export function generateStaticParams() {
	return CASE_STUDIES.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
	const c = getCaseStudy((await params).slug)
	if (!c) return {}
	return {
		title: `${c.title} | ${RESUME_DATA.name}`,
		description: c.summary,
		alternates: { canonical: `/work/${c.slug}` },
		openGraph: { title: c.title, description: c.summary, type: 'article' }
	}
}

export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
	const c = getCaseStudy((await params).slug)
	if (!c) notFound()
	const idx = CASE_STUDIES.findIndex((x) => x.slug === c.slug)
	const next = CASE_STUDIES[(idx + 1) % CASE_STUDIES.length]

	return (
		<PageShell>
			<JsonLd
				data={{
					'@context': 'https://schema.org',
					'@type': 'Article',
					headline: c.title,
					description: c.summary,
					author: { '@type': 'Person', name: RESUME_DATA.name, url: SITE_URL },
					mainEntityOfPage: `${SITE_URL}/work/${c.slug}`
				}}
			/>
			<article>
				<div className='animate-fade-in'>
					<p className='eyebrow mb-5'>
						Case study · {c.client}
					</p>
					<h1 className='font-display text-[clamp(2.6rem,7vw,5.2rem)] leading-[0.98]'>{c.title}</h1>
					<p className='mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground'>{c.summary}</p>
					<p className='eyebrow mt-6'>
						{c.role} · {c.period}
					</p>
				</div>

				<dl className='mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3'>
					{c.stats.map((s) => (
						<div key={s.label} className='glass p-6'>
							<dd className='font-display text-5xl leading-none text-primary'>{s.value}</dd>
							<dt className='eyebrow mt-3 !text-[10px]'>{s.label}</dt>
						</div>
					))}
				</dl>

				<Block label='The problem'>
					<p className='text-[17px] leading-[1.75] text-foreground/85'>{c.problem}</p>
				</Block>

				<Block label='Architecture'>
					<div className='glass p-6 sm:p-8'>
						<div className='grid items-center gap-6 md:grid-cols-[1fr_auto_1fr]'>
							<Column title='Before' nodes={c.diagram.before} />
							<ArrowRight className='mx-auto size-6 rotate-90 text-primary md:rotate-0' aria-hidden />
							<Column title='After' nodes={c.diagram.after} accent />
						</div>
						<p className='mt-6 border-t border-foreground/10 pt-4 text-sm text-muted-foreground'>{c.diagram.caption}</p>
					</div>
				</Block>

				<Block label='What I did'>
					<ol className='space-y-4'>
						{c.approach.map((a, i) => (
							<li key={a.title} className='glass grid gap-2 p-6 sm:grid-cols-[3rem_1fr]'>
								<span className='font-mono text-sm text-primary'>{String(i + 1).padStart(2, '0')}</span>
								<div>
									<h3 className='text-lg font-medium tracking-tight'>{a.title}</h3>
									<p className='mt-1.5 text-[15px] leading-relaxed text-muted-foreground'>{a.body}</p>
								</div>
							</li>
						))}
					</ol>
				</Block>

				<Block label='Result'>
					<ul className='space-y-3'>
						{c.outcome.map((o) => (
							<li key={o} className='relative pl-6 text-[17px] leading-relaxed before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-3.5 before:bg-primary'>
								{o}
							</li>
						))}
					</ul>
				</Block>

				<Block label='Stack'>
					<div className='flex flex-wrap gap-2'>
						{c.stack.map((s) => (
							<Badge key={s} variant='secondary'>{s}</Badge>
						))}
					</div>
					{c.repo && (
						<a href={c.repo.href} target='_blank' rel='noopener noreferrer' className='mt-6 inline-flex items-center gap-1.5 text-sm text-primary hover:underline'>
							{c.repo.label} <ArrowUpRight className='size-4' />
						</a>
					)}
				</Block>

				<Reveal className='mt-20'>
					<Link href={`/work/${next.slug}`} className='glass glass-lift group flex items-center justify-between gap-6 p-7'>
						<div>
							<p className='eyebrow mb-2'>Next case study</p>
							<p className='font-display text-2xl leading-tight transition-colors group-hover:text-primary sm:text-3xl'>{next.title}</p>
						</div>
						<ArrowRight className='size-6 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary' aria-hidden />
					</Link>
				</Reveal>
			</article>
		</PageShell>
	)
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
	return (
		<Reveal className='mt-16'>
			<h2 className='eyebrow mb-5 flex items-center gap-3'>
				<span className='rule h-px w-8 bg-primary/60' />
				{label}
			</h2>
			{children}
		</Reveal>
	)
}

function Column({ title, nodes, accent }: { title: string; nodes: string[]; accent?: boolean }) {
	return (
		<div>
			<p className='eyebrow mb-3'>{title}</p>
			<ul className='space-y-2'>
				{nodes.map((n, i) => (
					<li key={n} className={`glass-inset rounded-2xl px-4 py-3 text-sm ${accent ? 'text-foreground' : 'text-muted-foreground'}`}>
						{i > 0 && <span className='mr-2 text-primary' aria-hidden>↳</span>}
						{n}
					</li>
				))}
			</ul>
		</div>
	)
}
