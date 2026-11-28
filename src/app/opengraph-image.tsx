import { ImageResponse } from 'next/og'
import { RESUME_DATA } from '@/data/resume-data'

export const alt = `${RESUME_DATA.name} — DevOps, MLOps & Cloud Engineer`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
	const [first, ...rest] = RESUME_DATA.name.split(' ')
	return new ImageResponse(
		(
			<div
				style={{
					width: '100%',
					height: '100%',
					display: 'flex',
					flexDirection: 'column',
					justifyContent: 'space-between',
					padding: 72,
					background: '#0c0b0a',
					color: '#efe9df',
					position: 'relative'
				}}
			>
				<div style={{ position: 'absolute', left: -180, top: -220, width: 720, height: 720, borderRadius: 720, background: '#ff5a2e', opacity: 0.38, filter: 'blur(120px)' }} />
				<div style={{ position: 'absolute', right: -200, bottom: -260, width: 640, height: 640, borderRadius: 640, background: '#2a6670', opacity: 0.35, filter: 'blur(120px)' }} />
				<div
					style={{
						display: 'flex',
						alignItems: 'center',
						gap: 14,
						fontSize: 24,
						letterSpacing: 4,
						textTransform: 'uppercase',
						color: '#b9ae9f',
						border: '1px solid rgba(255,255,255,0.16)',
						borderRadius: 999,
						padding: '12px 26px',
						alignSelf: 'flex-start',
						background: 'rgba(255,255,255,0.06)'
					}}
				>
					<div style={{ width: 12, height: 12, borderRadius: 12, background: '#ff5a2e' }} />
					Open to opportunities
				</div>
				<div style={{ display: 'flex', flexDirection: 'column' }}>
					<div style={{ fontSize: 190, lineHeight: 0.92, fontFamily: 'serif', letterSpacing: -6 }}>{first}</div>
					<div style={{ fontSize: 190, lineHeight: 0.92, fontFamily: 'serif', fontStyle: 'italic', color: '#ff6a3d', letterSpacing: -6 }}>{rest.join(' ')}</div>
				</div>
				<div style={{ fontSize: 32, color: '#b9ae9f' }}>DevOps · MLOps · Cloud — reliable systems, quietly built.</div>
			</div>
		),
		size
	)
}
