import { NextResponse } from 'next/server'
import { RESUME_DATA } from '@/data/resume-data'

export const runtime = 'nodejs'

// Best-effort limiter (per server instance). Use a shared store if you scale out.
const hits = new Map<string, number[]>()
const WINDOW_MS = 10 * 60 * 1000
const MAX_HITS = 3

function limited(ip: string) {
	const now = Date.now()
	const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
	recent.push(now)
	hits.set(ip, recent)
	return recent.length > MAX_HITS
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

export async function POST(req: Request) {
	let body: Record<string, unknown>
	try {
		body = await req.json()
	} catch {
		return NextResponse.json({ error: 'invalid' }, { status: 400 })
	}

	const name = String(body.name ?? '').trim()
	const email = String(body.email ?? '').trim()
	const message = String(body.message ?? '').trim()
	const website = String(body.website ?? '') // honeypot: humans never fill this
	const elapsed = Number(body.elapsed ?? 0) // ms the form was open

	// Pretend success to bots so they don't retry.
	if (website || elapsed < 2500) return NextResponse.json({ ok: true })

	if (name.length < 2 || name.length > 100 || message.length < 10 || message.length > 4000 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) {
		return NextResponse.json({ error: 'invalid' }, { status: 400 })
	}

	const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
	if (limited(ip)) return NextResponse.json({ error: 'rate_limited' }, { status: 429 })

	const key = process.env.RESEND_API_KEY
	if (!key) return NextResponse.json({ error: 'not_configured' }, { status: 503 })

	const DEFAULT_FROM = 'Portfolio <onboarding@resend.dev>'
	let from = process.env.CONTACT_FROM?.trim() || DEFAULT_FROM
	if (!/^(.+<)?[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+>?$/.test(from)) {
		console.warn(`[contact] CONTACT_FROM must look like "Name <you@domain.com>"; got "${from}". Using the default sender.`)
		from = DEFAULT_FROM
	}

	const res = await fetch('https://api.resend.com/emails', {
		method: 'POST',
		headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
		body: JSON.stringify({
			from,
			to: [process.env.CONTACT_TO || RESUME_DATA.contact.email.at],
			reply_to: email,
			subject: `Portfolio message from ${name.replace(/[\r\n]/g, ' ')}`,
			html: `<p><strong>${esc(name)}</strong> &lt;${esc(email)}&gt;</p><p style="white-space:pre-wrap">${esc(message)}</p>`,
			text: `${name} <${email}>\n\n${message}`
		}),
		signal: AbortSignal.timeout(8000)
	}).catch((e: unknown) => {
		console.error('[contact] Resend request failed:', e instanceof Error ? e.message : e)
		return null
	})

	if (!res?.ok) {
		// Visible in Vercel → Logs only; never returned to the visitor.
		if (res) console.error('[contact] Resend rejected the email:', res.status, await res.text().catch(() => ''))
		return NextResponse.json({ error: 'send_failed' }, { status: 502 })
	}
	return NextResponse.json({ ok: true })
}
