// 指导博士生数据 — 首页「指导博士生」板块。
// firstAuthorPubIds 引用 data/publications 中的论文 id，
// 组件按年份降序渲染其第一作者中稿论文。

export interface Student {
  id: string
  name: string
  university: string
  universityZh: string
  since: number // 开始指导 / 入学年
  firstAuthorPubIds: string[]
}

export const students: Student[] = [
  {
    id: 'yaojian-xu',
    name: 'Yaojian Xu',
    university: 'Shenzhen University',
    universityZh: '深圳大学',
    since: 2023,
    firstAuthorPubIds: ['mat-gaussian', 'geometry-adaptive-polyhedron', 'cwc-dnerf'],
  },
  {
    id: 'junlin-chang',
    name: 'Junlin Chang',
    university: 'Beihang University',
    universityZh: '北京航空航天大学',
    since: 2024,
    firstAuthorPubIds: ['point-ladder-tuning'],
  },
]
