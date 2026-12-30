export type HumanModelPackId = 'adventurers' | 'skeletons'

export interface HumanModelSpec {
  id: string
  name: string
  nameZh: string
  model: string
  animationClip: string
  rotationSpeed: number
  pack: HumanModelPackId
}

export const humanModelPacks: Record<
  HumanModelPackId,
  { label: string; url: string }
> = {
  adventurers: {
    label: 'KayKit Adventurers',
    url: 'https://github.com/KayKit-Game-Assets/KayKit-Character-Pack-Adventures-1.0',
  },
  skeletons: {
    label: 'KayKit Skeletons',
    url: 'https://github.com/KayKit-Game-Assets/KayKit-Character-Pack-Skeletons-1.0',
  },
}

// Official KayKit CC0 GLBs. Binary inspection confirmed embedded textures and the Idle clip.
// These external alternatives do not use the restricted Humanoit MetaHuman projects.
export const humanModels: HumanModelSpec[] = [
  { id: 'barbarian', name: 'Barbarian', nameZh: '野蛮人', model: '/demos/human-characters/models/Barbarian.glb', animationClip: 'Idle', rotationSpeed: 0.13, pack: 'adventurers' },
  { id: 'knight', name: 'Knight', nameZh: '骑士', model: '/demos/human-characters/models/Knight.glb', animationClip: 'Idle', rotationSpeed: 0.12, pack: 'adventurers' },
  { id: 'mage', name: 'Mage', nameZh: '法师', model: '/demos/human-characters/models/Mage.glb', animationClip: 'Idle', rotationSpeed: 0.14, pack: 'adventurers' },
  { id: 'rogue', name: 'Rogue', nameZh: '游侠', model: '/demos/human-characters/models/Rogue.glb', animationClip: 'Idle', rotationSpeed: 0.13, pack: 'adventurers' },
  { id: 'hooded-rogue', name: 'Hooded Rogue', nameZh: '兜帽游侠', model: '/demos/human-characters/models/Rogue_Hooded.glb', animationClip: 'Idle', rotationSpeed: 0.12, pack: 'adventurers' },
  { id: 'skeleton-mage', name: 'Skeleton Mage', nameZh: '骷髅法师', model: '/demos/human-characters/models/Skeleton_Mage.glb', animationClip: 'Idle', rotationSpeed: 0.13, pack: 'skeletons' },
  { id: 'skeleton-minion', name: 'Skeleton Minion', nameZh: '骷髅侍从', model: '/demos/human-characters/models/Skeleton_Minion.glb', animationClip: 'Idle', rotationSpeed: 0.14, pack: 'skeletons' },
  { id: 'skeleton-rogue', name: 'Skeleton Rogue', nameZh: '骷髅游侠', model: '/demos/human-characters/models/Skeleton_Rogue.glb', animationClip: 'Idle', rotationSpeed: 0.12, pack: 'skeletons' },
  { id: 'skeleton-warrior', name: 'Skeleton Warrior', nameZh: '骷髅战士', model: '/demos/human-characters/models/Skeleton_Warrior.glb', animationClip: 'Idle', rotationSpeed: 0.13, pack: 'skeletons' },
]
