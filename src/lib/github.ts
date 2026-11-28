export type RepoStats = { stars: number; language: string | null }

/** Stars/language for a github.com URL. Fails soft (returns null) so a build/offline never breaks the page. */
export async function getRepoStats(url?: string): Promise<RepoStats | null> {
	const m = url?.match(/^https:\/\/github\.com\/([^/]+)\/([^/#?]+)/)
	if (!m) return null
	try {
		const res = await fetch(`https://api.github.com/repos/${m[1]}/${m[2]}`, {
			headers: { Accept: 'application/vnd.github+json' },
			next: { revalidate: 3600 },
			signal: AbortSignal.timeout(4000)
		})
		if (!res.ok) return null
		const j = await res.json()
		return { stars: j.stargazers_count ?? 0, language: j.language ?? null }
	} catch {
		return null
	}
}
