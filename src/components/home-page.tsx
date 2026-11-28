import { ArrowDown, MapPin } from 'lucide-react'
import { RESUME_DATA } from '@/data/resume-data'
import { CASE_STUDIES } from '@/data/case-studies'
import { DICT, type Locale } from '@/i18n/dict'
import { SITE_URL } from '@/lib/site'
import { ButtonLink } from '@/components/button-link'
import { CommandMenu } from '@/components/command-menu'
import { NavigationMenu } from '@/components/navigation-menu'
import { SkillsCategorized } from '@/components/skills-categorized'
import { DownloadResumeButton } from '@/components/download-resume-button'
import { StatsSection } from '@/components/stats-section'
import { ProjectsSection } from '@/components/projects-section'
import { WorkTimeline } from '@/components/work-timeline'
import VolunteeringAwardsSection from '@/components/volunteering-awards-and-certifications'
import { BlogSection } from '@/components/blog-section'
import { GlassLight } from '@/components/glass-light'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { getRepoStats } from '@/lib/github'
import { AmbientField } from '@/components/ambient-field'
import { LiquidFilter } from '@/components/liquid-filter'
import { TiltCard } from '@/components/tilt-card'
import { ClusterPulse } from '@/components/cluster-pulse'
import { CaseStudyList } from '@/components/case-study-list'
import { ContactForm } from '@/components/contact-form'
import { Testimonials } from '@/components/testimonials'
import { Terminal } from '@/components/terminal'
import { JsonLd } from '@/components/json-ld'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

export async function HomePage({ locale = 'en' }: { locale?: Locale }) {
	const d = RESUME_DATA
	const t = DICT[locale]
	const about = locale === 'en' ? d.about : t.about
	const summary = t.summary ?? d.summary
	const projects = await Promise.all(d.projects.map(async (p) => ({ ...p, ...(await getRepoStats(p.link?.href)) })))
	const [first, ...rest] = d.name.split(' ')
	const initials = d.name
		.split(' ')
		.map((w) => w[0])
		.join('')

	// Section numbering stays continuous even when optional sections are absent.
	let n = 0
	const idx = () => String(++n).padStart(2, '0')
	const hasBlog = d.blogs && d.blogs.length > 0
	const hasTestimonials = d.testimonials.length > 0

	const github = d.contact.social.find((s) => s.name === 'GitHub')?.url ?? ''
	const skills = (d.skills as unknown[]).filter((s): s is string => typeof s === 'string')

	return (
		<div lang={t.htmlLang}>
			<JsonLd
				data={{
					'@context': 'https://schema.org',
					'@type': 'ProfilePage',
					mainEntity: {
						'@type': 'Person',
						name: d.name,
						url: SITE_URL,
						image: `${SITE_URL}${d.avatar}`,
						jobTitle: 'DevOps, MLOps & Cloud Engineer',
						description: d.about,
						email: `mailto:${d.contact.email.at}`,
						address: { '@type': 'PostalAddress', addressLocality: 'Mahendragarh', addressCountry: 'IN' },
						worksFor: { '@type': 'Organization', name: d.work[0].company, url: d.work[0].link },
						alumniOf: d.education.map((e) => ({ '@type': 'CollegeOrUniversity', name: e.school })),
						knowsAbout: skills.slice(0, 30),
						sameAs: [...d.contact.social.map((s) => s.url), d.contact.blog.url]
					}
				}}
			/>
			<a href='#main-content' className='skip-link'>
				{t.hero.skip}
			</a>
			<LiquidFilter />
			<AmbientField />
			<GlassLight />
			<NavigationMenu initials={initials} labels={t.nav} />

			<main id='main-content' tabIndex={-1} className='mx-auto w-full max-w-6xl px-5 pb-40 outline-none sm:px-8'>
				{/* ───────── Hero ───────── */}
				<section className='flex min-h-[100svh] flex-col justify-center py-24'>
					<div className='animate-fade-in'>
						<Avatar className='mb-7 size-[72px] ring-1 ring-foreground/20 lg:hidden'>
							<AvatarImage src={d.avatar} alt={d.name} className='object-cover' />
							<AvatarFallback>{initials}</AvatarFallback>
						</Avatar>
						<div className='glass glass-pill mb-8 inline-flex items-center gap-2.5 py-2 pl-4 pr-5'>
							<span className='pulse-dot' />
							<span className='eyebrow !text-foreground/80'>{t.hero.open}</span>
						</div>

						<div className='grid items-end gap-12 lg:grid-cols-[1fr_auto]'>
							<div>
								<h1 className='font-display text-[clamp(4rem,13vw,10.5rem)] leading-[0.88]'>
									{first}
									<br />
									<em className='text-primary'>{rest.join(' ')}</em>
								</h1>
								<p className='mt-10 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl'>{about}</p>

								<div className='mt-10 flex flex-wrap items-center gap-3'>
									<DownloadResumeButton label={t.hero.resume} />
									<ButtonLink data={d as never} />
								</div>
							</div>

							<TiltCard href={github} label={t.hero.github} className='glass glass-refract hidden w-60 p-3 [--glass-r:2.25rem] lg:block'>
								<Avatar className='aspect-[4/5] h-auto w-full !rounded-[1.65rem]'>
									<AvatarImage src={d.avatar} alt={d.name} className='!rounded-[1.65rem] object-cover' />
									<AvatarFallback className='!rounded-[1.65rem]'>{initials}</AvatarFallback>
								</Avatar>
								<div className='flex items-center gap-2 px-2 pb-1.5 pt-3.5'>
									<MapPin className='size-3.5 text-primary' />
									<span className='font-mono text-xs text-muted-foreground'>{d.location}</span>
								</div>
							</TiltCard>
						</div>
					</div>

					<a href='#about' className='eyebrow mt-20 hidden items-center gap-2 self-start transition-colors hover:text-foreground sm:inline-flex'>
						<ArrowDown className='size-3.5' /> {t.hero.scroll}
					</a>
				</section>

				{/* ───────── About ───────── */}
				<section id='about' className='py-20 md:py-28'>
					<SectionHeading index={idx()} {...t.sections.about} />
					<div className='grid gap-12 lg:grid-cols-[1fr_1.1fr]'>
						<Reveal>
							<div className='space-y-5 text-[17px] leading-[1.75] text-foreground/80'>
								{summary
									.split('\n')
									.map((p) => p.trim())
									.filter(Boolean)
									.map((p, i) => (
										<p key={i}>{p}</p>
									))}
							</div>
						</Reveal>
						<Reveal delay={120} className='space-y-8'>
							<ClusterPulse />
							<StatsSection labels={t.stats} />
						</Reveal>
					</div>
				</section>

				{/* ───────── Work ───────── */}
				<section id='work' className='py-20 md:py-28'>
					<SectionHeading index={idx()} {...t.sections.work} />
					<WorkTimeline work={d.work} />
					<CaseStudyList heading={t.caseStudies.heading} cta={t.caseStudies.cta} />
				</section>

				{/* ───────── Education ───────── */}
				<section id='education' className='py-20 md:py-28'>
					<SectionHeading index={idx()} {...t.sections.education} />
					{d.education.map((e) => (
						<Reveal key={e.school}>
							<article className='glass grid gap-8 p-6 sm:p-9 lg:grid-cols-[220px_1fr]'>
								<div>
									<p className='eyebrow mb-3'>
										{e.start} — {e.end}
									</p>
									<h3 className='font-display text-3xl leading-tight'>{e.school}</h3>
								</div>
								<div>
									<h4 className='mb-4 text-lg font-medium tracking-tight'>{e.degree}</h4>
									<ul className='space-y-2.5 text-[15px] leading-relaxed text-muted-foreground'>
										{e.description.map((item, i) => (
											<li key={i} className='relative pl-5 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-primary'>
												{item}
											</li>
										))}
									</ul>
								</div>
							</article>
						</Reveal>
					))}
				</section>

				{/* ───────── Skills ───────── */}
				<section id='skills' className='py-20 md:py-28'>
					<SectionHeading index={idx()} {...t.sections.skills} />
					<SkillsCategorized skills={d.skills} />
				</section>

				{/* ───────── Projects ───────── */}
				<section id='projects' className='print-force-new-page py-20 md:py-28'>
					<SectionHeading index={idx()} {...t.sections.projects} />
					<ProjectsSection projects={projects as never} />
				</section>

				{/* ───────── Writing ───────── */}
				{hasBlog && (
					<section id='blog' className='py-20 md:py-28'>
						<SectionHeading index={idx()} {...t.sections.blog} />
						<BlogSection blogs={d.blogs as never} rssLabel={t.blogRss} />
					</section>
				)}

				{/* ───────── Testimonials (hidden until real quotes exist) ───────── */}
				{hasTestimonials && (
					<section id='testimonials' className='py-20 md:py-28'>
						<SectionHeading index={idx()} {...t.sections.testimonials} />
						<Testimonials items={d.testimonials} />
					</section>
				)}

				{/* ───────── Impact ───────── */}
				<section id='impact' className='py-20 md:py-28'>
					<SectionHeading index={idx()} {...t.sections.impact} />
					<VolunteeringAwardsSection volunteering={d.volunteering} awards={d.awards} certifications={d.certifications} />
				</section>

				{/* ───────── Contact ───────── */}
				<footer id='contact' className='py-24 text-center'>
					<Reveal>
						<p className='eyebrow mb-6'>{t.sections.contact.eyebrow}</p>
						<a
							href={`mailto:${d.contact.email.at}`}
							className='font-display text-[clamp(2rem,6.5vw,5rem)] leading-none transition-colors hover:text-primary'
						>
							{d.contact.email.at}
						</a>
						<ContactForm email={d.contact.email.at} copy={t.contactForm} />
						<p className='mt-12 font-mono text-xs text-muted-foreground'>
							© {new Date().getFullYear()} {d.name}
						</p>
					</Reveal>
				</footer>

				<Terminal
					data={{
						name: d.name,
						about: d.about,
						email: d.contact.email.at,
						location: d.location,
						skills,
						projects: d.projects.filter((p) => p.link?.href).map((p) => ({ title: p.title.replace(/^[^A-Za-z0-9]+/, ''), href: p.link.href })),
						work: d.work.flatMap((w) => w.jobs.map((j) => ({ company: w.company, title: j.title, period: `${j.start} – ${j.end}` }))),
						cases: CASE_STUDIES.map((c) => ({ slug: c.slug, title: c.title })),
						links: {
							github,
							linkedin: d.contact.social.find((s) => s.name === 'LinkedIn')?.url ?? '',
							blog: d.contact.blog.url
						}
					}}
				/>
				<CommandMenu
					links={[
						{ url: d.personalWebsiteUrl.url, title: d.personalWebsiteUrl.name },
						{ url: `mailto:${d.contact.email.at}`, title: d.contact.email.name },
						{ url: d.contact.blog.url, title: d.contact.blog.name },
						...d.contact.social.map((s) => ({ url: s.url, title: s.name })),
						{ url: d.contact.link.url, title: d.contact.link.name }
					]}
				/>
			</main>
		</div>
	)
}
