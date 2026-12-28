export interface PlantModelSpec {
  species: string
  name: string
  nameZh: string
  seed: number
  height: number
  rotationSpeed: number
}

// 固定种子让九株植物在刷新后保持同一形态；高度统一便于九宫格比较。
export const plantModels: PlantModelSpec[] = [
  { species: 'English Oak', name: 'English Oak', nameZh: '夏栎', seed: 334, height: 4.4, rotationSpeed: 0.15 },
  { species: 'Japanese Maple', name: 'Japanese Maple', nameZh: '日本枫', seed: 412, height: 4.4, rotationSpeed: 0.13 },
  { species: 'Weeping Willow', name: 'Weeping Willow', nameZh: '垂柳', seed: 529, height: 4.4, rotationSpeed: 0.14 },
  { species: 'African Baobab', name: 'African Baobab', nameZh: '猴面包树', seed: 647, height: 4.4, rotationSpeed: 0.12 },
  { species: 'River Red Gum', name: 'River Red Gum', nameZh: '赤桉', seed: 758, height: 4.4, rotationSpeed: 0.14 },
  { species: 'Coconut Palm', name: 'Coconut Palm', nameZh: '椰子树', seed: 863, height: 4.4, rotationSpeed: 0.16 },
  { species: 'Silver Birch', name: 'Silver Birch', nameZh: '欧洲白桦', seed: 974, height: 4.4, rotationSpeed: 0.15 },
  { species: 'Blue Spruce', name: 'Blue Spruce', nameZh: '蓝云杉', seed: 1085, height: 4.4, rotationSpeed: 0.13 },
  { species: 'Coast Redwood', name: 'Coast Redwood', nameZh: '北美红杉', seed: 1196, height: 4.4, rotationSpeed: 0.12 },
]
