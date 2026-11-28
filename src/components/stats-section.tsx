import { RESUME_DATA } from '@/data/resume-data'

/** Compact figures — typographic, not tiles. */
export function StatsSection({ labels = { years: 'Years shipping', companies: 'Companies', projects: 'Public projects', mentored: 'Engineers mentored' } }: { labels?: { years: string; companies: string; projects: string; mentored: string } }) {
	const stats = [
		{ label: labels.years, value: new Date().getFullYear() - 2018, plus: true },
		{ label: labels.companies, value: RESUME_DATA.work.length },
		{ label: labels.projects, value: RESUME_DATA.projects.length },
		{ label: labels.mentored, value: 50, plus: true }
	]
	return (
		<dl className='grid grid-cols-4 gap-4 border-t border-foreground/10 pt-6'>
			{stats.map((s) => (
				<div key={s.label}>
					<dd className='font-display text-4xl leading-none sm:text-5xl'>
						{s.value}
						{s.plus && <span className='text-primary'>+</span>}
					</dd>
					<dt className='eyebrow mt-3 !text-[10px]'>{s.label}</dt>
				</div>
			))}
		</dl>
	)
}
