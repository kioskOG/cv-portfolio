import { toJsonResume } from '@/lib/resume-export'

export const dynamic = 'force-static'

export function GET() {
	return Response.json(toJsonResume(), { headers: { 'Content-Disposition': 'inline; filename="resume.json"' } })
}
