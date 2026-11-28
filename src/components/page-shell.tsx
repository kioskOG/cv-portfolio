import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { AmbientField } from '@/components/ambient-field'
import { GlassLight } from '@/components/glass-light'
import { ThemeToggle } from '@/components/theme-toggle'

/** Chrome for secondary pages: ambient light, top bar, centred column. */
export function PageShell({ children, backHref = '/#work', backLabel = 'Back to site' }: { children: React.ReactNode; backHref?: string; backLabel?: string }) {
	return (
		<>
			<a href='#main-content' className='skip-link'>Skip to content</a>
			<AmbientField />
			<GlassLight />
			<header className='mx-auto flex w-full max-w-4xl items-center justify-between px-5 pt-6 sm:px-8 print:hidden'>
				<Link href={backHref} className='glass glass-pill glass-lift inline-flex items-center gap-2 py-2.5 pl-4 pr-5 text-sm text-muted-foreground hover:text-foreground'>
					<ArrowLeft className='size-4' /> {backLabel}
				</Link>
				<div className='glass glass-pill p-1'>
					<ThemeToggle />
				</div>
			</header>
			<main id='main-content' tabIndex={-1} className='mx-auto w-full max-w-4xl px-5 pb-32 pt-12 outline-none sm:px-8'>
				{children}
			</main>
		</>
	)
}
