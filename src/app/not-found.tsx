import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NotFound() {
	return (
		<main className='grid min-h-screen place-items-center px-6'>
			<div className='glass max-w-lg p-10 text-center sm:p-14'>
				<p className='eyebrow mb-6 text-primary'>404</p>
				<h1 className='font-display text-6xl leading-none'>
					Lost in the <em className='text-primary'>cluster</em>
				</h1>
				<p className='mt-6 text-muted-foreground'>That page doesn’t exist — it may have moved or never been deployed.</p>
				<Button asChild className='mt-10'>
					<Link href='/'>Back home</Link>
				</Button>
			</div>
		</main>
	)
}
