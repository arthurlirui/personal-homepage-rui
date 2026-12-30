# 停车场车辆模型

`ToyCar.glb` 来自 **Khronos glTF-Sample-Assets** 的 ToyCar 示例模型（展示
`KHR_materials_clearcoat` / `KHR_materials_transmission` / `KHR_materials_sheen`）：

- 来源：https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/ToyCar
- 下载：`Models/ToyCar/glTF-Binary/ToyCar.glb`（5,422,412 字节，经 jsDelivr 镜像获取；原包副本留在 `_research/car-search/downloads/ToyCar/`）
- 许可：**CC0 1.0 Universal**（公有领域贡献）
- 署名（自愿记录）：Guido Odendahl（初始车体），Eric Chadwick（材质扩展与场景合成）
- 规格：文件内 108,936 三角 / 3 材质（ToyCar 车身 88,837 三角、Fabric 展示布 17,605 三角、Glass 玻璃 2,494 三角）/ 8 张贴图；模型内带 8 个示例相机（运行时隐藏不用）。

运行时移除 Fabric 展示绒布（原始 7.4 cm 见方，不属于车辆），并把 ToyCar 车体删减后等比放大到
真实停车尺度：车长 4.35 m、车宽 2.12 m、车高 1.32 m，每辆 91,331 三角（车体 + 玻璃）；
车身颜色按车位逐辆乘色区分；玻璃的 glTF transmission 在运行时替换为透明材质以稳定渲染。
模型文件逐字节未改动；场景摆放在 `js/site.js` 的停车场部分。
