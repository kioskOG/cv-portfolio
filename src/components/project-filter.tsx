'use client'

import React, { useState, useMemo } from 'react'
import { Input } from '@/components/ui/input'
import { SearchIcon, XIcon } from 'lucide-react'

interface Project {
	title: string
	description: string
	techStack: readonly string[]
	isNew?: boolean
}

interface ProjectFilterProps {
	projects: Project[]
	onFilterChange: (filteredProjects: Project[]) => void
}

export function ProjectFilter({ projects, onFilterChange }: ProjectFilterProps) {
	const [searchQuery, setSearchQuery] = useState('')
	const [selectedTag, setSelectedTag] = useState<string | null>(null)

	// Ensure projects is always an array
	const safeProjects = useMemo(() => projects || [], [projects])

	const allTags = useMemo(() => {
		const tags = new Set<string>()
		safeProjects.forEach((project) => {
			if (project?.techStack) {
				project.techStack.forEach((tag) => tags.add(tag))
			}
		})
		return Array.from(tags).sort()
	}, [safeProjects])

	const filteredProjects = useMemo(() => {
		return safeProjects.filter((project) => {
			const matchesSearch =
				searchQuery === '' ||
				project.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
				project.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
				project.techStack?.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))

			const matchesTag = selectedTag === null || project.techStack?.includes(selectedTag)

			return matchesSearch && matchesTag
		})
	}, [safeProjects, searchQuery, selectedTag])

	React.useEffect(() => {
		if (filteredProjects && Array.isArray(filteredProjects)) {
			onFilterChange(filteredProjects)
		}
	}, [filteredProjects, onFilterChange])

	return (
		<div className='mb-8 space-y-5'>
			<div className='relative'>
				<SearchIcon className='pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground' />
				<Input
					type='text'
					placeholder='Search projects, tools, tags…'
					value={searchQuery}
					onChange={(e) => setSearchQuery(e.target.value)}
					className='pl-11 pr-11'
				/>
				{searchQuery && (
					<button
						className='absolute right-3 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-full text-muted-foreground hover:bg-foreground/10 hover:text-foreground'
						onClick={() => setSearchQuery('')}
						aria-label='Clear search'
					>
						<XIcon className='size-4' />
					</button>
				)}
			</div>
			<div className='no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1'>
				{[null, ...allTags].map((tag) => {
					const on = selectedTag === tag
					return (
						<button
							key={tag ?? 'all'}
							onClick={() => setSelectedTag(tag === selectedTag ? null : tag)}
							className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium ring-1 ring-inset transition-all ${
								on
									? 'bg-foreground text-background ring-foreground'
									: 'text-muted-foreground ring-foreground/15 hover:text-foreground hover:ring-foreground/40'
							}`}
						>
							{tag ?? 'All'}
						</button>
					)
				})}
			</div>
			{filteredProjects.length !== safeProjects.length && (
				<p className='eyebrow'>
					{filteredProjects.length} / {safeProjects.length} projects
				</p>
			)}
		</div>
	)
}
