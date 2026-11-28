import { MailIcon, AppWindowIcon, NewspaperIcon } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipTrigger } from './ui/tooltip'
import { type ResumeData } from '@/types'

export function ButtonLink({ data }: { data: ResumeData }) {
	const links = [
		{ name: data.personalWebsiteUrl.name, url: data.personalWebsiteUrl.url, icon: AppWindowIcon },
		{ name: data.contact.email.name, url: `mailto:${data.contact.email.at}`, icon: MailIcon },
		{ name: data.contact.blog.name, url: data.contact.blog.url, icon: NewspaperIcon },
		...data.contact.social.map((s) => ({ name: s.name, url: s.url, icon: s.icon }))
	]

	return (
		<div className='flex gap-2'>
			{links.map((link) => (
				<Tooltip key={link.name}>
					<TooltipTrigger asChild>
						<a
							href={link.url}
							target='_blank'
							rel='noreferrer'
							aria-label={link.name}
							className='glass glass-pill glass-lift grid size-11 place-items-center text-muted-foreground hover:text-primary'
						>
							<link.icon className='size-[18px]' />
						</a>
					</TooltipTrigger>
					<TooltipContent>{link.name}</TooltipContent>
				</Tooltip>
			))}
		</div>
	)
}
