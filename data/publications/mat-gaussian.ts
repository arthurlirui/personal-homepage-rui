import type { Publication } from './types'
import { me } from './types'

// MAT-Gaussian: Material-Aware Temporal Gaussian Field for Continuous-Time Tomographic Reconstruction
const pub: Publication = {
  id: 'mat-gaussian',
  title:
    'MAT-Gaussian: Material-Aware Temporal Gaussian Field for Continuous-Time Tomographic Reconstruction',
  authors: ['Yaojian Xu', me + '†', 'Zhiye Tang', 'Longhao Zou', 'Qiudan Zhang', 'Xu Wang'],
  venue: 'AAAI Conference on Artificial Intelligence',
  venueShort: 'AAAI 2027',
  year: 2027,
  type: 'conference',
  featured: true,
  ccf: 'A',
  csrankings: true,
  // teaser: '/uploads/teasers/mat-gaussian.gif',
  // pdf: '/uploads/papers/mat-gaussian.pdf',
  // code: 'https://github.com/arthurlirui/xxx',
}

export default pub
