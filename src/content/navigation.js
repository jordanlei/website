// Anchors stay on the home page; destinations open their own chapter.
export const navigationItems = [
  { to: '/#about', label: 'About' },
  { to: '/#background', label: 'Background' },
  { to: '/#contact', label: 'Contact' },
  { to: '/research', label: 'Research', destination: true },
  { to: '/art', label: 'Art', destination: true },
]
