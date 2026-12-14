import type { Publication } from './types'
import { me } from './types'

// Reflection Separation via Multi-bounce Polarization State Tracing
const pub: Publication = {
  id: 'reflection-separation',
  title: 'Reflection Separation via Multi-bounce Polarization State Tracing',
  authors: [me + '*', 'Simeng Qiu*', 'Guangming Zang', 'Wolfgang Heidrich'],
  venue: 'European Conference on Computer Vision (ECCV)',
  venueShort: 'ECCV 2020',
  year: 2020,
  type: 'conference',
  featured: true,
  ccf: 'B',
  csrankings: true,
  doi: 'https://doi.org/10.1007/978-3-030-58601-0_46',
  abstract:
    'Reflection removal from photographs is an important task in computational photography, but also for computer vision tasks that involve imaging through windows and similar settings. Traditionally, the problem is approached as a single reflection removal problem under very controlled scenarios. In this paper we aim to generalize the reflection removal to real-world scenarios with more complicated light interactions. To this end, we propose a simple yet efficient learning framework for supervised image reflection separation with a polarization-guided ray-tracing model and loss function design. Instead of a conventional image sensor, we use a polarization sensor that instantaneously captures four linearly polarized photos of the scene in the same image. Through a combination of a new polarization-guided image formation model and a novel supervised learning framework for the interpretation of a ray-tracing image formation model, a general method is obtained to tackle general image reflection removal problems. We demonstrate our method with extensive experiments on both real and synthetic data and demonstrate the unprecedented quality of image reconstructions. (* equal contribution)',
  abstractZh:
    '去除照片中的反射既是计算摄影的重要任务，也关系到透过车窗、玻璃等成像的计算机视觉应用。传统方法把问题局限于受控场景下的单次反射去除。本文将反射去除推广到具有复杂光交互的真实场景：提出一个简单高效的有监督反射分离学习框架，配以偏振引导的光线追迹模型与损失函数设计。我们以偏振传感器取代传统图像传感器——单次拍摄即可同时获得四张不同线偏振态的图像。新的偏振引导成像模型与可解释光线追迹成像模型的有监督学习框架相结合，得到处理一般性反射去除问题的通用方法。在真实与合成数据上的大量实验展示了前所未有的重建质量。（* 共同第一作者）',
  highlights: [
    'Full multi-bounce reflection model: Fresnel-based polarization state tracing at every surface bounce, also explaining weak ghost images from glass thickness',
    'Differentiable polarization simulation engine combined with a deep network for end-to-end training',
    'Mixed architecture: learnable forward inference to separate reflection/transmission, plus physically-based backward simulation loss to verify and refine the output',
    'Polarization sensor captures four linearly polarized photos simultaneously; a real-world polarized reflection dataset is released',
  ],
  highlightsZh: [
    '完整的多反弹反射模型：每次表面反弹按菲涅尔方程追踪偏振态，并能解释玻璃厚度造成的弱重影',
    '可微偏振仿真引擎与深度网络结合，实现端到端训练',
    '混合架构：可学习的前向推断网络分离反射/透射分量，物理后向仿真损失进一步校验并精炼输出',
    '偏振传感器单次拍摄同时获取四张线偏振图像；并发布了真实场景偏振反射数据集',
  ],
  pdf: '/uploads/papers/reflection-separation.pdf',
  bibtex: `@inproceedings{Li2020ReflectionSeparation,
  author    = {Li, Rui and Qiu, Simeng and Zang, Guangming and Heidrich, Wolfgang},
  title     = {Reflection Separation via Multi-bounce Polarization State Tracing},
  booktitle = {European Conference on Computer Vision (ECCV)},
  pages     = {781--796},
  year      = {2020},
  doi       = {10.1007/978-3-030-58601-0_46}
}`,
}

export default pub
