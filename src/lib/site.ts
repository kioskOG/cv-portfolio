import { RESUME_DATA } from '@/data/resume-data'

/** Canonical origin. Override per-deploy with NEXT_PUBLIC_SITE_URL. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || RESUME_DATA.personalWebsiteUrl.url).replace(/\/$/, '')
