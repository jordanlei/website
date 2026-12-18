export const artRows = [
  [{ file: '/images/art/triptych-peacocks.jpg', caption: 'Peacocks', subcaption: 'Oil on gold leaf · triptych', width: 1650, height: 2200 }, { file: '/images/art/triptych-tiger.jpg', caption: 'Tiger', subcaption: 'Oil on gold leaf · triptych', width: 1583, height: 2200 }, { file: '/images/art/triptych-cranes.jpg', caption: 'Cranes', subcaption: 'Oil on gold leaf · triptych', width: 1635, height: 2200 }],
  [{ file: '/images/art/rome.jpg', caption: 'Rome', subcaption: 'Oil', width: 2200, height: 1424 }, { file: '/images/art/oregoncoast-acrylic.jpg', caption: 'Oregon Coast', subcaption: 'Acrylic', width: 2200, height: 1752 }],
  [{ file: '/images/art/cascais.jpeg', caption: 'Cascais, Portugal', subcaption: 'Acrylic, 2024', width: 2078, height: 1512 }, { file: '/images/art/johnsoanesmuseum.jpeg', caption: "Sir John Soane's Museum", subcaption: 'Pen, 2023', width: 750, height: 1048 }],
  [{ file: '/images/art/niagarafalls-oil.jpg', caption: 'Niagara Falls', subcaption: 'Oil, 2023', width: 2200, height: 1747 }, { file: '/images/art/oregoncoast-oil.jpg', caption: 'Oregon Coast', subcaption: 'Oil, 2023', width: 1732, height: 2179 }],
  [{ file: '/images/art/spacedout.jpeg', caption: 'Spaced Out', subcaption: 'Digital, 2023', width: 1920, height: 1280 }, { file: '/images/art/peacocks.jpeg', caption: 'Peacocks', subcaption: 'Digital, 2024', width: 1772, height: 1772 }],
  [{ file: '/images/art/axolotlfisherman.jpeg', caption: 'Axolotl Fisherman', subcaption: 'Digital, 2023', width: 1008, height: 779 }, { file: '/images/art/birdsofny.jpeg', caption: 'Birds of NY', subcaption: 'Digital, 2023', width: 2016, height: 1558 }],
  [{ file: '/images/art/cerebellum.JPG', displayFile: '/images/art/purkinje-studio.jpg', caption: 'Purkinje Cell', subcaption: 'Oil, 2022', width: 3024, height: 3830 }, { file: '/images/art/hippocampus.JPG', caption: 'Hippocampus', subcaption: 'Oil, 2022', width: 3023, height: 2225 }],
]

export const mobileArtRows = artRows.flatMap((row) => row.map((item) => [item]))

export const featuredArt = artRows[6][0]

// Web sizes made by scripts/art-sizes.py (weave and glare tamed, so no moire when scaled down).
// The full file stays for the full-screen viewer.
const SIZED = new Set(['axolotlfisherman', 'birdsofny', 'cascais', 'cerebellum', 'hippocampus', 'johnsoanesmuseum', 'niagarafalls-oil', 'oregoncoast-acrylic', 'oregoncoast-oil', 'peacocks', 'purkinje-studio', 'rome', 'spacedout', 'triptych-cranes', 'triptych-peacocks', 'triptych-tiger'])
export const artSrcset = (file) => {
  const stem = file.split('/').pop().replace(/\.[^.]+$/, '')
  if (!file.startsWith('/images/art/') || !SIZED.has(stem)) return undefined
  return `/images/art/sized/${stem}-800.jpg 800w, /images/art/sized/${stem}-1600.jpg 1600w`
}

// Each work's own address on /art (for example /art#cerebellum), so a link can open it directly.
export const artSlug = (item) => item.file.split('/').pop().replace(/\.[^.]+$/, '').toLowerCase()
