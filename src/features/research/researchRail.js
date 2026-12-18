import { researchAtlas } from '../../content/researchAtlas'

// The rail in the Research chapter header: the overview, then each project.
export const researchRail = [
  { to: '/research', label: 'Overview' },
  ...researchAtlas.chapters.map((c) => ({ to: `/research/${c.slug}`, label: c.theme })),
]
