'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import { useTheme } from 'next-themes'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { setFxOff } from '@/lib/fx'

export interface TerminalData {
	name: string
	about: string
	email: string
	location: string
	skills: string[]
	projects: { title: string; href: string }[]
	work: { company: string; title: string; period: string }[]
	cases: { slug: string; title: string }[]
	links: Record<string, string>
}

type Line = { kind: 'in' | 'out' | 'err'; text: string }

const SECTIONS = ['about', 'work', 'education', 'skills', 'projects', 'blog', 'impact', 'contact']
const COMMANDS = ['help', 'whoami', 'ls', 'open', 'work', 'skills', 'projects', 'cases', 'contact', 'resume', 'theme', 'fx', 'clear', 'exit']
const URL_RE = /(https?:\/\/[^\s]+|\/[a-z][\w./-]+)/g

function Linkify({ text }: { text: string }) {
	const parts = text.split(URL_RE)
	return (
		<>
			{parts.map((p, i) =>
				i % 2 === 1 ? (
					<a key={i} href={p} target={p.startsWith('http') ? '_blank' : undefined} rel='noopener noreferrer' className='text-primary underline underline-offset-2'>
						{p}
					</a>
				) : (
					<React.Fragment key={i}>{p}</React.Fragment>
				)
			)}
		</>
	)
}

/** Mini shell. Open with ` (backtick), the command menu, or the dock. Text only — no render cost. */
export function Terminal({ data }: { data: TerminalData }) {
	const [open, setOpen] = React.useState(false)
	const [lines, setLines] = React.useState<Line[]>([])
	const [value, setValue] = React.useState('')
	const history = React.useRef<string[]>([])
	const cursor = React.useRef(-1)
	const inputRef = React.useRef<HTMLInputElement>(null)
	const scrollRef = React.useRef<HTMLDivElement>(null)
	const router = useRouter()
	const { setTheme, resolvedTheme } = useTheme()

	React.useEffect(() => {
		const onKey = (e: KeyboardEvent) => {
			const t = e.target as HTMLElement
			const typing = t.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName)
			if (e.key === '`' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
				e.preventDefault()
				setOpen((o) => !o)
			}
		}
		const openIt = () => setOpen(true)
		document.addEventListener('keydown', onKey)
		window.addEventListener('open-terminal', openIt)
		return () => {
			document.removeEventListener('keydown', onKey)
			window.removeEventListener('open-terminal', openIt)
		}
	}, [])

	React.useEffect(() => {
		scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight })
	}, [lines])

	const go = (id: string) => {
		setOpen(false)
		requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
	}

	function run(raw: string): Line[] {
		const [cmd, ...args] = raw.trim().split(/\s+/)
		const arg = args.join(' ').toLowerCase()
		const out = (...t: string[]): Line[] => t.map((text) => ({ kind: 'out', text }))
		const err = (text: string): Line[] => [{ kind: 'err', text }]

		switch (cmd?.toLowerCase()) {
			case '':
			case undefined:
				return []
			case 'help':
				return out(
					'whoami            who is this',
					'ls                list sections',
					'open <section>    jump to a section, case study, or link',
					'work              roles and dates',
					'skills [filter]   tools, e.g. skills aws',
					'projects          public projects',
					'cases             case studies',
					'contact           how to reach me',
					'resume            résumé formats',
					'theme [dark|light]',
					'fx [on|off]       visual effects',
					'clear · exit'
				)
			case 'whoami':
				return out(data.name, data.about, data.location)
			case 'ls':
				return out(SECTIONS.join('  '))
			case 'work':
				return data.work.map((w) => ({ kind: 'out', text: `${w.period.padEnd(24)}${w.title} @ ${w.company}` }))
			case 'skills': {
				const list = arg ? data.skills.filter((s) => s.toLowerCase().includes(arg)) : data.skills
				return list.length ? out(`${list.length} found`, list.slice(0, 60).join(', ') + (list.length > 60 ? ', …' : '')) : err(`no skills match '${arg}'`)
			}
			case 'projects':
				return data.projects.flatMap((p) => out(p.title, `  ${p.href}`))
			case 'cases':
				return data.cases.map((c) => ({ kind: 'out', text: `${c.slug.padEnd(28)}${c.title}` }))
			case 'contact':
				return out(`email   ${data.email}`, ...Object.entries(data.links).map(([k, v]) => `${k.padEnd(7)} ${v}`))
			case 'resume':
				return out('/resume       web + print to PDF', '/resume.json  JSON Resume', '/resume.txt   plain text (ATS)')
			case 'theme': {
				const next = arg === 'dark' || arg === 'light' ? arg : resolvedTheme === 'dark' ? 'light' : 'dark'
				setTheme(next)
				return out(`theme → ${next}`)
			}
			case 'fx':
				if (arg !== 'on' && arg !== 'off') return err('usage: fx on|off')
				setFxOff(arg === 'off')
				return out(`effects ${arg}`)
			case 'clear':
				setLines([])
				return []
			case 'exit':
				setOpen(false)
				return []
			case 'sudo':
				if (/hire/.test(arg)) {
					go('contact')
					return out('permission granted. opening contact…')
				}
				return err('nice try.')
			case 'open': {
				if (!arg) return err('usage: open <section|case-slug|github|linkedin|blog>')
				if (SECTIONS.includes(arg)) {
					go(arg)
					return out(`→ #${arg}`)
				}
				const cs = data.cases.find((c) => c.slug.startsWith(arg))
				if (cs) {
					setOpen(false)
					router.push(`/work/${cs.slug}`)
					return out(`→ /work/${cs.slug}`)
				}
				const link = data.links[arg]
				if (link) {
					window.open(link, '_blank', 'noopener,noreferrer')
					return out(`→ ${link}`)
				}
				return err(`open: '${arg}' not found`)
			}
			default:
				return err(`${cmd}: command not found — try 'help'`)
		}
	}

	function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
		if (e.key === 'Enter') {
			const text = value
			history.current = [text, ...history.current].filter(Boolean).slice(0, 30)
			cursor.current = -1
			setValue('')
			const result = run(text)
			if (text.trim().toLowerCase() !== 'clear') setLines((l) => [...l, { kind: 'in', text }, ...result])
		} else if (e.key === 'ArrowUp') {
			e.preventDefault()
			cursor.current = Math.min(cursor.current + 1, history.current.length - 1)
			setValue(history.current[cursor.current] ?? '')
		} else if (e.key === 'ArrowDown') {
			e.preventDefault()
			cursor.current = Math.max(cursor.current - 1, -1)
			setValue(history.current[cursor.current] ?? '')
		} else if (e.key === 'Tab') {
			e.preventDefault()
			const m = COMMANDS.filter((c) => c.startsWith(value.toLowerCase()))
			if (m.length === 1) setValue(m[0] + ' ')
		}
	}

	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogContent
				className='max-w-2xl gap-0 p-0 [--glass-r:1.5rem]'
				onOpenAutoFocus={(e) => {
					e.preventDefault()
					inputRef.current?.focus()
				}}
			>
				<DialogTitle className='sr-only'>Terminal</DialogTitle>
				<DialogDescription className='sr-only'>An interactive command line for exploring this résumé. Type help for commands.</DialogDescription>
				<div className='flex items-center gap-2 border-b border-foreground/10 px-5 py-3.5'>
					<span className='size-2.5 rounded-full bg-primary/80' aria-hidden />
					<span className='eyebrow'>guest@{data.name.split(' ')[0].toLowerCase()} — ~</span>
				</div>
				<div
					ref={scrollRef}
					onClick={() => inputRef.current?.focus()}
					className='h-[min(60vh,26rem)] overflow-y-auto px-5 py-4 font-mono text-[13px] leading-relaxed'
					role='log'
					aria-live='polite'
				>
					<div className='text-muted-foreground'>{data.name} — interactive résumé</div>
					<div className='mb-2 text-muted-foreground'>Type &apos;help&apos; to see what you can do.</div>
					{lines.map((l, i) => (
						<div key={i} className={`whitespace-pre-wrap break-words ${l.kind === 'err' ? 'text-destructive' : l.kind === 'in' ? 'text-foreground' : 'text-muted-foreground'}`}>
							{l.kind === 'in' && <span className='mr-2 text-primary'>$</span>}
							<Linkify text={l.text} />
						</div>
					))}
					<div className='flex items-center'>
						<span className='mr-2 text-primary'>$</span>
						<input
							ref={inputRef}
							value={value}
							onChange={(e) => setValue(e.target.value)}
							onKeyDown={onKeyDown}
							aria-label='Terminal input'
							spellCheck={false}
							autoCapitalize='off'
							autoComplete='off'
							autoCorrect='off'
							className='min-w-0 flex-1 bg-transparent text-foreground caret-primary outline-none'
						/>
					</div>
				</div>
			</DialogContent>
		</Dialog>
	)
}
