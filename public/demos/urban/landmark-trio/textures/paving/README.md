# 铺装 PBR 贴图来源与许可

三套贴图均来自 **ambientCG**（https://ambientcg.com），许可 **CC0 1.0 Universal**（公有领域贡献，
无需署名；仍在此记录来源）。每套取 2K-JPG 包的 Color / NormalGL / Roughness 三张，用于
`game/landmark-trio` 场地铺装（`js/site.js`）：

| 目录 | 资产页 | 用途 | 纹理覆盖（米） |
| --- | --- | --- | --- |
| `PavingStones136/` | https://ambientcg.com/view?id=PavingStones136 | 广场 / 入口广场大板砖（现代灰方砖） | 2.2 |
| `PavingStones144/` | https://ambientcg.com/view?id=PavingStones144 | 主步行大道 / 迎宾大道条砖（灰色矩形条石） | 2.4 |
| `Asphalt033/` | https://ambientcg.com/view?id=Asphalt033 | 停车场沥青（深灰颗粒） | 2.5 |

下载包：`https://ambientcg.com/get?file=<AssetId>_2K-JPG.zip`（原始 zip 与解压副本留在
仓库 `_research/paving-search/downloads/`，供核对；demo 现场仅保留上述 9 张 JPG）。
文件命名 `<AssetId>_2K-JPG_{Color,NormalGL,Roughness}.jpg` 未改动。
缺少贴图文件时 `site.js` 自动回退到程序化 canvas 平铺纹理。
