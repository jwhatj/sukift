---
title: "MiniMind 复试项目路线：从零读懂小型语言模型"
published: 2026-12-28
description: "从基础练习到动态 KV Cache 优化，记录一条以可验证产物为目标的 MiniMind 学习路线。"
image: "/assets/bluearchive/desktop/hoshino-3.webp"
tags: ["MiniMind","复试","学习路线"]
category: "MiniMind复试"
draft: false
pinned: true
---

## 为什么选择 MiniMind

轻量级语言模型项目适合从底层理解大模型。MiniMind 提供了模型结构、训练与推理的开放实现，但直接运行开源代码不等同于独立完成模型。因此，这次复习计划的重点是：理解并复现基础模块、阅读真实调用链、在严格对照实验下探索推理优化。

## 分阶段推进

| 阶段 | 学习主题 | 验收产物 |
| --- | --- | --- |
| 基础 | 张量、矩阵乘法、梯度下降、交叉熵 | 形状推导、自测脚本与损失曲线 |
| 微型 GPT | 因果注意力、位置编码、多头拆分 | 两层模型、标签偏移检查、生成示例 |
| MiniMind 源码 | 模型配置、分词器、预训练与 SFT | 源码流程图、固定输入输出 |
| 推理基线 | 无缓存重算、完整 KV Cache | 逐步 logits 对齐、计时与缓存字节表 |
| 优化探索 | 滑动窗口、保留前缀、重要性筛选 | 边界用例、同预算对照和消融实验 |
| 答辩 | 问题、方法、证据、边界 | 三分钟讲稿及离线演示 |

## 每次学习留下什么

学习安排还需要兼顾算法机试和专业课。算法训练先独立做题，再按读题、思路、实现、边界或超时分类错误。关掉题解后重写，补一个最小失败样例，明确复杂度。

项目学习尽量留下可以复现的证据：源码片段、实际命令、预期断言、测试输出、数据文件或图表。每周尝试不看稿解释一个模块，遇到说不明白的概念就回到代码。

## 当前状态

现阶段准备了张量形状练习、线性回归参考实验，以及 KV Cache 的纯 Python 筛选和绝对位置自测。后者使用构造数据，尚不能代表真实模型推理结果。接下来先验证完整缓存基线，再引入淘汰策略；即使优化没有收益，也保留结果和反例，而不是预设结论。

系列阅读：[张量基础](../minimind-tensor-basics/) · [梯度下降](../minimind-gradient-descent/) · [KV Cache](../minimind-kv-cache/) · [动态缓存实验](../minimind-dynamic-cache/)。

参考：[MiniMind 开源项目](https://github.com/jingyaogong/minimind)、[PyTorch 官方入门](https://pytorch.org/tutorials/beginner/basics/intro.html)、[动手学深度学习](https://zh.d2l.ai/)。
