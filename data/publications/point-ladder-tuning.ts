import type { Publication } from './types'
import { me } from './types'

// Point Ladder Tuning: Parameter-Efficient Hierarchical Adaptation for 3D Point Cloud Understanding
const pub: Publication = {
  id: 'point-ladder-tuning',
  title: 'Point Ladder Tuning: Parameter-Efficient Hierarchical Adaptation for 3D Point Cloud Understanding',
  authors: ['Junlin Chang', 'Longhao Zou', me + '†'],
  venue: 'European Conference on Computer Vision (ECCV)',
  venueShort: 'ECCV 2026',
  year: 2026,
  type: 'conference',
  featured: true,
  ccf: 'B',
  csrankings: true,
  abstract:
    'A parameter-efficient hierarchical adaptation method for 3D point cloud understanding. Introduces a ladder-style tuning architecture that adapts large point-cloud models to downstream tasks by updating only a small fraction of parameters, achieving competitive performance with substantially reduced trainable cost. († corresponding author)',
  // teaser: '/uploads/teasers/point-ladder-tuning.gif',
  pdf: '/uploads/papers/point-ladder-tuning.pdf',
  code: 'https://github.com/JunLinChang/ECCV2026-PLT',
}

export default pub
