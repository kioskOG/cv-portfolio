'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
	useEffect(() => {
		console.error(error)
	}, [error])

	return (
		<main className='grid min-h-screen place-items-center px-6'>
			<div className='glass max-w-lg p-10 text-center sm:p-14'>
				<p className='eyebrow mb-6 text-primary'>Error</p>
				<h1 className='font-display text-6xl leading-none'>
					Something <em className='text-primary'>broke</em>
				</h1>
				<p className='mt-6 text-sm text-muted-foreground'>{error.message || 'An unexpected error occurred.'}</p>
				<Button onClick={reset} className='mt-10'>
					Try again
				</Button>
			</div>
		</main>
	)
}
