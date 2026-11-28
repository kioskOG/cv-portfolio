'use client'

import { useState } from 'react'
import { Send, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'

export interface ContactCopy {
	name: string
	email: string
	message: string
	send: string
	sending: string
	sent: string
	errorInvalid: string
	errorGeneric: string
	errorRate: string
	orEmail: string
}

type State = 'idle' | 'sending' | 'sent' | 'error'

const fieldCls =
	'glass-inset !rounded-2xl w-full bg-transparent px-4 py-3 text-[15px] text-foreground placeholder:text-muted-foreground/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

export function ContactForm({ email, copy }: { email: string; copy: ContactCopy }) {
	const [state, setState] = useState<State>('idle')
	const [error, setError] = useState('')
	const [opened] = useState(() => Date.now())

	async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault()
		const form = e.currentTarget
		const data = Object.fromEntries(new FormData(form))
		setState('sending')
		setError('')
		try {
			const res = await fetch('/api/contact', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ ...data, elapsed: Date.now() - opened })
			})
			if (res.ok) {
				setState('sent')
				form.reset()
				return
			}
			const j = await res.json().catch(() => ({}))
			setError(j.error === 'invalid' ? copy.errorInvalid : j.error === 'rate_limited' ? copy.errorRate : copy.errorGeneric)
		} catch {
			setError(copy.errorGeneric)
		}
		setState('error')
	}

	return (
		<form onSubmit={onSubmit} className='glass mx-auto mt-12 grid max-w-xl gap-4 p-6 text-left sm:p-8' noValidate={false}>
			<div className='grid gap-4 sm:grid-cols-2'>
				<label className='grid gap-1.5'>
					<span className='eyebrow'>{copy.name}</span>
					<input name='name' required minLength={2} maxLength={100} autoComplete='name' className={fieldCls} />
				</label>
				<label className='grid gap-1.5'>
					<span className='eyebrow'>{copy.email}</span>
					<input name='email' type='email' required maxLength={200} autoComplete='email' className={fieldCls} />
				</label>
			</div>
			<label className='grid gap-1.5'>
				<span className='eyebrow'>{copy.message}</span>
				<textarea name='message' required minLength={10} maxLength={4000} rows={5} className={`${fieldCls} resize-y`} />
			</label>
			{/* honeypot */}
			<div aria-hidden className='absolute -left-[9999px] h-0 w-0 overflow-hidden'>
				<label>
					Website
					<input name='website' tabIndex={-1} autoComplete='off' />
				</label>
			</div>

			<div className='flex flex-wrap items-center justify-between gap-3'>
				<Button type='submit' size='lg' disabled={state === 'sending'} className='h-11 gap-2 px-6'>
					{state === 'sent' ? <Check className='size-4' /> : <Send className='size-4' />}
					{state === 'sending' ? copy.sending : state === 'sent' ? copy.sent : copy.send}
				</Button>
				<a href={`mailto:${email}`} className='text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline'>
					{copy.orEmail}
				</a>
			</div>
			<p role='status' aria-live='polite' className={`min-h-5 text-sm ${state === 'error' ? 'text-destructive' : 'text-muted-foreground'}`}>
				{state === 'error' ? error : state === 'sent' ? copy.sent : ''}
			</p>
		</form>
	)
}
