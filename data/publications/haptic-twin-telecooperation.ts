import type { Publication } from './types'
import { me } from './types'

// Enhancing telecooperation through haptic twin for internet of robotic things
const pub: Publication = {
  id: 'haptic-twin-telecooperation',
  title: 'Enhancing telecooperation through haptic twin for internet of robotic things: Implementation and challenges',
  authors: ['M. Huang', 'R. Feng', 'L. Zou', me, 'J. Xie'],
  venue: 'IEEE Internet of Things Journal',
  venueShort: 'IOTJ 2024',
  year: 2024,
  showcaseSlug: 'haptic-twin-telecooperation',
  type: 'journal',
  featured: true,
  ccf: 'C',
  doi: 'https://doi.org/10.1109/JIOT.2024.3424936',
  blogId: 'haptic-twin-telecooperation', // 博文：/blog/haptic-twin-telecooperation
  abstract:
    'Presents the implementation and open challenges of haptic twins for the Internet of Robotic Things (IoRT) — maintaining a synchronized digital counterpart of a remote robot’s force and motion state to support immersive telecooperation, with discussion of latency, fidelity, and system integration.',
  // teaser: '/uploads/teasers/haptic-twin-telecooperation.gif',
  // pdf: '/uploads/papers/haptic-twin-telecooperation.pdf',
  // code: 'https://github.com/arthurlirui/xxx',
}

export default pub
