'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Command, User, Briefcase, Layers, FolderGit2, PenLine, Sparkles, Mail, Terminal as TerminalIcon } from 'lucide-react'
import { FxToggle } from '@/components/fx-toggle'
import { type DICT } from '@/i18n/dict'
import { ThemeToggle } from '@/components/theme-toggle'
import { cn } from '@/lib/utils'

const sections = [
	{ id: 'about', icon: User },
	{ id: 'work', icon: Briefcase },
	{ id: 'skills', icon: Layers },
	{ id: 'projects', icon: FolderGit2 },
	{ id: 'blog', icon: PenLine },
	{ id: 'impact', icon: Sparkles },
	{ id: 'contact', icon: Mail }
] as const

/** Floating liquid-glass dock. Active pill glides between items via a shared layout id. */
export function NavigationMenu({ initials, labels }: { initials: string; labels: (typeof DICT)['en']['nav'] }) {
	const [active, setActive] = useState('')

	useEffect(() => {
		const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[]
		const io = new IntersectionObserver(
			(entries) => {
				entries.forEach((e) => e.isIntersecting && setActive(e.target.id))
			},
			{ rootMargin: '-40% 0px -55% 0px' }
		)
		els.forEach((el) => io.observe(el))
		const onScroll = () => window.scrollY < 200 && setActive('')
		window.addEventListener('scroll', onScroll, { passive: true })
		return () => {
			io.disconnect()
			window.removeEventListener('scroll', onScroll)
		}
	}, [])

	const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

	return (
		<nav
			aria-label={labels.primary}
			className='fixed inset-x-0 bottom-4 z-50 flex justify-center px-3 sm:bottom-5 print:hidden'
		>
			<div className='glass glass-pill no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto p-1.5'>
				<button
					onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
					aria-label={labels.top}
					className='grid size-10 shrink-0 place-items-center rounded-full bg-foreground font-display text-lg italic text-background transition-colors hover:bg-primary hover:text-primary-foreground'
				>
					{initials}
				</button>
				<span className='mx-0.5 h-5 w-px shrink-0 bg-foreground/15 sm:mx-1' />
				{sections.map((s) => (
					<button
						key={s.id}
						onClick={() => go(s.id)}
						aria-current={active === s.id ? 'true' : undefined}
						aria-label={labels[s.id]}
						className={cn(
							'relative grid shrink-0 place-items-center rounded-full px-2.5 py-2.5 text-[13px] sm:px-3.5 font-medium transition-colors',
							active === s.id ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
						)}
					>
						{active === s.id && (
							<motion.span
								layoutId='dock-pill'
								transition={{ type: 'spring', stiffness: 380, damping: 32 }}
								className='absolute inset-0 -z-0 rounded-full bg-foreground/[0.09] shadow-[inset_0_1px_0_hsl(var(--glass-hi)/0.35),inset_0_0_0_1px_hsl(var(--glass-edge)/0.08)]'
							/>
						)}
						<s.icon className='relative size-[18px] sm:hidden' />
						<span className='relative hidden sm:inline'>{labels[s.id]}</span>
					</button>
				))}
				<span className='mx-0.5 h-5 w-px shrink-0 bg-foreground/15 sm:mx-1' />
				<button
					onClick={() => window.dispatchEvent(new Event('open-command-menu'))}
					aria-label={labels.cmd}
					className='hidden h-10 shrink-0 items-center gap-1.5 rounded-full px-3 font-mono text-xs text-muted-foreground transition-colors hover:bg-foreground/[0.07] hover:text-foreground sm:flex'
				>
					<Command className='size-3.5' />K
				</button>
				<button
					onClick={() => window.dispatchEvent(new Event('open-terminal'))}
					aria-label={labels.terminal}
					title={labels.terminal}
					className='hidden size-10 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/[0.07] hover:text-foreground sm:grid'
				>
					<TerminalIcon className='size-[18px]' />
				</button>
				<FxToggle labelOn={labels.fxOn} labelOff={labels.fxOff} />
				<Link
					href={labels.switchHref}
					hrefLang={labels.switchHref === '/' ? 'en' : 'hi'}
					lang={labels.switchHref === '/' ? 'en' : 'hi'}
					className='hidden h-10 shrink-0 items-center rounded-full px-3 text-xs text-muted-foreground transition-colors hover:bg-foreground/[0.07] hover:text-foreground sm:flex'
				>
					{labels.switchLang}
				</Link>
				<ThemeToggle />
			</div>
		</nav>
	)
}
