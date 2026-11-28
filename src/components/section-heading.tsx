import { cn } from '@/lib/utils'
import { Reveal } from '@/components/reveal'

export function SectionHeading({
	index,
	eyebrow,
	title,
	accent,
	aside,
	className
}: {
	index: string
	eyebrow: string
	title: string
	/** word(s) rendered in italic ember */
	accent?: string
	aside?: React.ReactNode
	className?: string
}) {
	return (
		<Reveal className={cn('mb-10 md:mb-14', className)}>
		<header className='flex items-end justify-between gap-6'>
			<div>
				<p className='eyebrow mb-4 flex items-center gap-3'>
					<span className='text-primary'>{index}</span>
					<span className='rule h-px w-10 bg-primary/60' />
					<span>{eyebrow}</span>
				</p>
				<h2 className='font-display text-[2.6rem] leading-[1.02] sm:text-6xl'>
					{title}
					{accent && <> <em className='text-primary'>{accent}</em></>}
				</h2>
			</div>
			{aside}
		</header>
		</Reveal>
	)
}
