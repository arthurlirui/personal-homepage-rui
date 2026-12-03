import type { Publication } from './types'
import { me } from './types'

// Geometry-Adaptive 3D Convex Polyhedron for Tomographic Reconstruction
const pub: Publication = {
  id: 'geometry-adaptive-polyhedron',
  title: 'Geometry-Adaptive 3D Convex Polyhedron for Tomographic Reconstruction',
  authors: ['Yaojian Xu', me + '†', 'Zhiye Tang', 'Longhao Zou', 'Xu Wang'],
  venue: 'IEEE International Conference on Multimedia and Expo (ICME)',
  venueShort: 'ICME 2026',
  year: 2026,
  type: 'conference',
  featured: true,
  ccf: 'B',
  abstract:
    'Represents the reconstruction volume with geometry-adaptive 3D convex polyhedra whose shapes conform to object structure, improving tomographic reconstruction quality under sparse and degraded measurements. († corresponding author)',
  // teaser: '/uploads/teasers/geometry-adaptive-polyhedron.gif',
  // pdf: '/uploads/papers/geometry-adaptive-polyhedron.pdf',
  // code: 'https://github.com/arthurlirui/xxx',
}

export default pub
