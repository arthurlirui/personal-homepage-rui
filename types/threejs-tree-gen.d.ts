declare module 'threejs-tree-gen' {
  import { Group } from 'three'

  export interface TreeGenRecipe {
    species?: string
    seed?: number
    height?: number
    detail?: 'balanced' | 'closeup'
    resolution?: number
    density?: number
    curveRes?: number
    ringRes?: number
  }

  export class ThreeJSTreeGen extends Group {
    constructor(input?: TreeGenRecipe)
    updateWind(seconds: number, amount?: number): void
    dispose(): void
  }

  export interface TreeLODGroup extends Group {
    dispose(): void
  }

  export function createMeshLOD(tree: ThreeJSTreeGen, factor: number): TreeLODGroup
}
