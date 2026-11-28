import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { RESUME_DATA } from '@/data/resume-data'
import { PrintButton } from '@/components/print-button'

export const metadata: Metadata = {
	title: `Résumé | ${RESUME_DATA.name}`,
	description: `Résumé of ${RESUME_DATA.name} — ${RESUME_DATA.about}`,
	alternates: { canonical: '/resume' }
}

/** Single-column, text-first résumé. Generated from the same data as the site, so it never goes stale. */
export default function ResumePage() {
	const d = RESUME_DATA
	const skills = (d.skills as unknown[]).filter((s): s is string => typeof s === 'string')
	const projects = d.projects.filter((p) => p.link?.href)

	return (
		<main className='min-h-screen bg-neutral-200 px-4 py-10 print:bg-white print:p-0 dark:bg-neutral-900'>
			<div className='mx-auto mb-6 flex max-w-[820px] flex-wrap items-center justify-between gap-3 print:hidden'>
				<Link href='/' className='inline-flex items-center gap-2 text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white'>
					<ArrowLeft className='size-4' /> Back to site
				</Link>
				<div className='flex flex-wrap items-center gap-2 text-sm'>
					<a href='/resume.json' className='rounded-full border border-neutral-400/50 px-4 py-2 text-neutral-700 hover:bg-white/60 dark:text-neutral-300 dark:hover:bg-white/10'>JSON Resume</a>
					<a href='/resume.txt' className='rounded-full border border-neutral-400/50 px-4 py-2 text-neutral-700 hover:bg-white/60 dark:text-neutral-300 dark:hover:bg-white/10'>Plain text</a>
					<PrintButton />
				</div>
			</div>

			<article className='mx-auto max-w-[820px] bg-white p-10 text-[13px] leading-relaxed text-neutral-900 shadow-xl print:max-w-none print:p-0 print:shadow-none sm:p-14'>
				<header className='border-b border-neutral-300 pb-5'>
					<h1 className='font-display text-5xl leading-none'>{d.name}</h1>
					<p className='mt-2 text-base text-neutral-700'>DevOps, MLOps &amp; Cloud Engineer</p>
					<p className='mt-3 text-neutral-600'>
						{d.location} · <a href={`mailto:${d.contact.email.at}`}>{d.contact.email.at}</a> ·{' '}
						<a href={d.personalWebsiteUrl.url}>{d.personalWebsiteUrl.url.replace('https://', '')}</a>
						{d.contact.social.map((s) => (
							<span key={s.name}>
								{' · '}
								<a href={s.url}>{s.url.replace('https://', '').replace('www.', '')}</a>
							</span>
						))}
					</p>
				</header>

				<Section title='Summary'>
					{d.summary
						.split('\n')
						.map((p) => p.trim())
						.filter(Boolean)
						.map((p, i) => (
							<p key={i} className='mb-2'>{p}</p>
						))}
				</Section>

				<Section title='Experience'>
					{d.work.map((w) =>
						w.jobs.map((j) => (
							<div key={w.company + j.title} className='mb-5 break-inside-avoid'>
								<div className='flex items-baseline justify-between gap-4'>
									<h3 className='text-sm font-semibold'>
										{j.title} · {w.company}
									</h3>
									<span className='shrink-0 text-neutral-600'>
										{j.start} – {j.end}
									</span>
								</div>
								<ul className='mt-1.5 list-disc space-y-1 pl-5'>
									{j.description.map((b, i) => (
										<li key={i}>{b}</li>
									))}
								</ul>
							</div>
						))
					)}
				</Section>

				<Section title='Selected projects'>
					<ul className='space-y-1.5'>
						{projects.map((p) => (
							<li key={p.title}>
								<strong>{p.title.replace(/^[^A-Za-z0-9]+/, '')}</strong> — {p.description}{' '}
								<a href={p.link.href} className='text-neutral-600 underline'>{p.link.href.replace('https://', '')}</a>
							</li>
						))}
					</ul>
				</Section>

				<Section title='Education'>
					{d.education.map((e) => (
						<div key={e.school} className='flex items-baseline justify-between gap-4'>
							<span><strong>{e.degree}</strong>, {e.school}</span>
							<span className='shrink-0 text-neutral-600'>{e.start} – {e.end}</span>
						</div>
					))}
				</Section>

				<Section title='Skills'>
					<p>{skills.join(' · ')}</p>
				</Section>
			</article>
		</main>
	)
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
	return (
		<section className='mt-6'>
			<h2 className='mb-2 border-b border-neutral-200 pb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-neutral-500'>{title}</h2>
			{children}
		</section>
	)
}
