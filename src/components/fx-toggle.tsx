'use client'

import { useSyncExternalStore } from 'react'
import { Sparkles, SparklesIcon } from 'lucide-react'
import { isFxOff, setFxOff, subscribeFx } from '@/lib/fx'

export function useFxOff() {
	return useSyncExternalStore(subscribeFx, isFxOff, () => false)
}

/** Dock button: switches the heavy visual effects off for older or battery-bound machines. */
export function FxToggle({ labelOn, labelOff }: { labelOn: string; labelOff: string }) {
	const off = useFxOff()
	return (
		<button
			onClick={() => setFxOff(!off)}
			aria-pressed={off}
			aria-label={off ? labelOn : labelOff}
			title={off ? labelOn : labelOff}
			className='hidden size-10 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/[0.07] hover:text-foreground sm:grid'
		>
			{off ? <SparklesIcon className='size-[18px] opacity-40' /> : <Sparkles className='size-[18px]' />}
		</button>
	)
}
