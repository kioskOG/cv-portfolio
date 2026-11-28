'use client'

import React from 'react'
import Image from 'next/image'
import { Reveal } from '@/components/reveal'

function Sub({ title, children }: { title: string; children: React.ReactNode }) {
	return (
		<Reveal>
			<h3 className='eyebrow mb-5 flex items-center gap-3'>
				<span>{title}</span>
				<span className='h-px flex-1 bg-foreground/10' />
			</h3>
			{children}
		</Reveal>
	)
}

export function VolunteeringSection({ volunteering }: { volunteering: any[] }) {
	if (!volunteering?.length) return null
	return (
		<Sub title='Volunteering & mentorship'>
			<div className='grid gap-3 md:grid-cols-2'>
				{volunteering.map((item, i) => (
					<div key={i} className='glass glass-lift p-6 [--glass-r:1.5rem]'>
						<div className='mb-1 flex items-start justify-between gap-3'>
							<h4 className='font-display text-2xl leading-tight'>{item.role}</h4>
							<span className='eyebrow shrink-0 pt-2'>{item.start?.includes(' ') ? item.start.split(' ')[1] : item.start}</span>
						</div>
						<p className='mb-3 font-mono text-xs text-primary'>{item.organization}</p>
						<p className='text-sm leading-relaxed text-muted-foreground'>{item.description}</p>
					</div>
				))}
			</div>
		</Sub>
	)
}

export function AwardsSection({ awards }: { awards: any[] }) {
	if (!awards?.length) return null
	return (
		<Sub title='Awards & recognition'>
			<div className='grid gap-3 md:grid-cols-2'>
				{awards.map((a, i) => (
					<div key={i} className='glass glass-lift p-6 [--glass-r:1.5rem]'>
						{a.date && <p className='eyebrow mb-3'>{a.date}</p>}
						<h4 className='mb-2 font-display text-2xl leading-tight'>{a.title}</h4>
						<p className='text-sm leading-relaxed text-muted-foreground'>{a.description}</p>
					</div>
				))}
			</div>
		</Sub>
	)
}

export function CertificationsSection({ certifications }: { certifications: any[] }) {
	if (!certifications?.length) return null
	return (
		<Sub title='Certifications'>
			<div className='grid grid-cols-2 gap-3 md:grid-cols-3'>
				{certifications.map((c, i) => (
					<div key={i} className='glass glass-lift flex flex-col items-center p-6 text-center [--glass-r:1.5rem]'>
						{c.image && <Image src={c.image} alt={c.name} width={96} height={96} className='mb-4 size-24 object-contain drop-shadow-lg' />}
						<h4 className='text-sm font-medium leading-snug'>{c.name}</h4>
						<p className='mt-1.5 font-mono text-[11px] text-muted-foreground'>{c.issuer}</p>
					</div>
				))}
			</div>
		</Sub>
	)
}

export default function VolunteeringAwardsSection({
	volunteering,
	awards,
	certifications
}: {
	volunteering: any[]
	awards: any[]
	certifications: any[]
}) {
	return (
		<div className='space-y-16'>
			<VolunteeringSection volunteering={volunteering} />
			<AwardsSection awards={awards} />
			<CertificationsSection certifications={certifications} />
		</div>
	)
}
