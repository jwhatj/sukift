---
title: "05｜微型 GPT 和 MiniMind 训练链路"
published: 2026-12-28
description: "从两层 GPT 的最小实验出发，理解前向、交叉熵、梯度更新、预训练与 SFT。"
image: "/assets/bluearchive/course-covers/lesson-05.webp"
tags: ["MiniMind","GPT","训练","SFT"]
category: "03 模型结构与训练"
priority: 5
draft: false
---

本节是面向复试的学习任务与验证方案。目标是先跑通一个微型模型训练闭环，再读懂 MiniMind 真实源码，尚不把这些计划算作已完成的项目成果。

## 1. 从 token 到 logits

一个简化的自回归 GPT 可以用下面的路径理解：

```text
token ID → Embedding → 多层 Transformer Block
         → Normalization → 输出头 → logits
```

每个 Block 中注意力负责不同位置之间的信息交互，前馈网络负责各位置特征变换，残差连接和归一化帮助训练稳定。阅读 MiniMind 时再对照当前版本中的 RMSNorm、SwiGLU、RoPE 和 GQA，而不是机械复制某一版的参数。

## 2. 训练循环的四个步骤

交叉熵衡量模型预测下一个 token 的分布与正确标签之间的差距。若 logits 为 `[B,T,V]`、labels 为 `[B,T]`，下面展示显式标签对齐时的计算方式：

```python
import torch
import torch.nn.functional as F

# logits 来自模型前向，targets 已与预测位置对齐
logits = torch.randn(2, 4, 10)
targets = torch.randint(0, 10, (2, 4))
loss = F.cross_entropy(logits.reshape(-1, 10), targets.reshape(-1))
print(loss.item())
```

实际训练应将随机 logits 换成模型输出，并按顺序执行：

```python
optimizer.zero_grad()
loss = compute_loss(model, x, y)
loss.backward()
optimizer.step()
```

这里的 `compute_loss` 表示需要根据所用模型接口实现的损失计算。若模型内部已经移动标签，不要再手工移动一次。

## 3. 预训练和 SFT 的区别

| 环节 | 数据形式 | 学习目标 |
| --- | --- | --- |
| 预训练 | 连续文本 | 学习语言序列的下一个 token |
| SFT | 按聊天模板构造的指令与回答 | 学习在特定上下文生成合适回答 |

SFT 的监督范围取决于数据集、聊天模板及实现：应检查哪些 token 参与损失、哪些位置被忽略，以及 EOS 是否准确处理。不能仅凭「有问答数据」就断言全部 user token 或 assistant token 的监督策略。

训练集和验证集应先按连续文本或原始样本划分，再构建滑动窗口，避免高度重叠的窗口泄漏到验证集。记录固定随机种子、模型配置、损失和样本输出。小数据训练仅用于理解机制，不代表实际语言能力。

## 4. 读 MiniMind 源码的顺序

1. 确认本地仓库 commit、配置、权重和分词器匹配；
2. 在已支持的设备上跑通固定短输入，保存命令和输出；
3. 从模型入口沿前向查找 Embedding、注意力、位置编码、前馈层和输出头；
4. 对比一条预训练样本和一条 SFT 样本，标明标签位移与忽略区域；
5. 先做短训练或 CPU 小循环，确认可复现，再转向完整缓存基线。

复试时先讲自己的实现与验证，不把上游已有模块等同于个人贡献。

参考：[MiniMind 开源仓库与训练代码](https://github.com/jingyaogong/minimind)、[手写 GPT 教学项目](https://github.com/karpathy/ng-video-lecture)。

## 课程导航

[上一课 · 04 因果注意力与 Transformer](../minimind-transformer-attention/) · [返回学习目录](../minimind-journey/) · [下一课 · 06 KV Cache 与绝对位置](../minimind-kv-cache/)
