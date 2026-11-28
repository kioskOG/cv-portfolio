'use client'

import { Printer } from 'lucide-react'

export function PrintButton() {
	return (
		<button
			onClick={() => window.print()}
			className='inline-flex h-10 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-primary hover:text-primary-foreground'
		>
			<Printer className='size-4' /> Save as PDF
		</button>
	)
}
