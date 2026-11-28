import { ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function DownloadResumeButton({ label = 'Résumé' }: { label?: string }) {
	return (
		<Button asChild size='lg' className='group h-11 pl-6 pr-5'>
			<a href='/resume'>
				{label}
				<ArrowUpRight className='size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5' />
			</a>
		</Button>
	)
}
