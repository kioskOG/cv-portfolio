'use client'

import { useTheme } from 'next-themes'
import { useSyncExternalStore } from 'react'
import { Sun, Moon } from 'lucide-react'

const emptySubscribe = () => () => {}

export function ThemeToggle() {
	const { theme, setTheme } = useTheme()
	const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false)

	const isDark = theme === 'dark'
	return (
		<button
			onClick={() => setTheme(isDark ? 'light' : 'dark')}
			aria-label='Toggle theme'
			className='grid size-10 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/[0.07] hover:text-foreground'
		>
			{mounted ? isDark ? <Sun className='size-[18px]' /> : <Moon className='size-[18px]' /> : <span className='size-[18px]' />}
		</button>
	)
}
