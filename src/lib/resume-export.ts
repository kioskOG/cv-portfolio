import { RESUME_DATA } from '@/data/resume-data'
import { SITE_URL } from '@/lib/site'

const d = RESUME_DATA
const skillNames = (d.skills as unknown[]).filter((s): s is string => typeof s === 'string')

/** JSON Resume (https://jsonresume.org/schema) */
export function toJsonResume() {
	return {
		$schema: 'https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json',
		basics: {
			name: d.name,
			label: 'DevOps, MLOps & Cloud Engineer',
			email: d.contact.email.at,
			url: SITE_URL,
			summary: d.about,
			location: { city: 'Mahendragarh', countryCode: 'IN' },
			profiles: d.contact.social.map((s) => ({ network: s.name, url: s.url }))
		},
		work: d.work.flatMap((w) =>
			w.jobs.map((j) => ({
				name: w.company,
				position: j.title,
				url: w.link,
				startDate: j.start,
				endDate: j.end === 'Present' ? undefined : j.end,
				highlights: j.description
			}))
		),
		education: d.education.map((e) => ({
			institution: e.school,
			studyType: e.degree,
			startDate: e.start,
			endDate: e.end
		})),
		skills: [{ name: 'Tools & platforms', keywords: skillNames }],
		projects: d.projects
			.filter((p) => p.link?.href)
			.map((p) => ({ name: p.title.replace(/^[^A-Za-z0-9]+/, ''), description: p.description, url: p.link.href, keywords: p.techStack }))
	}
}

/** Plain-text résumé for ATS parsers and terminals. */
export function toPlainText() {
	const out: string[] = []
	out.push(d.name.toUpperCase(), 'DevOps, MLOps & Cloud Engineer', `${d.location} | ${d.contact.email.at} | ${SITE_URL}`, '')
	out.push('SUMMARY', d.summary.split('\n').map((l) => l.trim()).filter(Boolean).join('\n'), '')
	out.push('EXPERIENCE')
	for (const w of d.work) for (const j of w.jobs) {
		out.push(`${j.title}, ${w.company} (${j.start} - ${j.end})`)
		j.description.forEach((b) => out.push(`  - ${b}`))
		out.push('')
	}
	out.push('EDUCATION')
	d.education.forEach((e) => out.push(`${e.degree}, ${e.school} (${e.start} - ${e.end})`))
	out.push('', 'SKILLS', skillNames.join(', '), '', 'PROJECTS')
	d.projects.filter((p) => p.link?.href).forEach((p) => out.push(`${p.title.replace(/^[^A-Za-z0-9]+/, '')}: ${p.description} ${p.link.href}`))
	out.push('', 'LINKS', ...d.contact.social.map((s) => `${s.name}: ${s.url}`), `Blog: ${d.contact.blog.url}`)
	return out.join('\n') + '\n'
}
