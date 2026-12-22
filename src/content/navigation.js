// Anchors stay on the home page; destinations open their own chapter.
export const navigationItems = [
  { to: '/#about', label: 'About' },
  { to: '/#experience', label: 'Experience' },
  { to: '/#education', label: 'Education' },
  { to: '/#contact', label: 'Contact' },
  { to: '/research', label: 'Research', destination: true },
  { to: '/art', label: 'Art', destination: true },
  // a separate site (Firebase hosting site jordanlei-cabinet): small data pieces made out of curiosity
  { to: 'https://jordanlei-cabinet.web.app', label: 'Curiosities', destination: true, external: true },
]
