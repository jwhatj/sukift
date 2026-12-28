---
title: "03｜Tokenizer、Embedding 与标签对齐"
published: 2026-12-28
description: "从文本编码到下一个 token 的预测，核对输入、标签、词向量和 logits 的维度。"
image: "/assets/bluearchive/course-covers/lesson-03.webp"
tags: ["MiniMind","Tokenizer","Embedding"]
category: "02 文本与注意力"
priority: 3
draft: false
---

本节是复试路线中的学习笔记与待完成练习，示例使用简化的 token ID，不是已经跑出的 MiniMind 模型结果。

## 学习目标

- 理解文本如何变成模型可读的 token；
- 解释 Embedding、词表和输出 logits 的形状；
- 用一个最小例子验证语言模型标签只偏移一次。

## 1. 文本不是直接输入模型的

Tokenizer 将一段文字编码为 token ID 序列。不同分词器可能把同一句话拆成不同的 token；特殊符号也可能影响最终序列。因此，权重、模型配置、Tokenizer 必须配套，不能随意混用。

下一步练习是使用锁定版本的 MiniMind 分词器做编码与解码往返，记录实际的 token ID、词表大小和特殊 token。

## 2. 词向量如何进入模型

假设词表大小为 V，隐层宽度为 D，输入张量形状为 `[B,T]`。Embedding 根据 token ID 从 `[V,D]` 的参数表中取出向量，得到 `[B,T,D]` 的特征，经 Transformer 处理后，输出头将每个位置映射回 V 个分数，得到 `[B,T,V]` 的 logits。

```python
import torch
from torch import nn

ids = torch.tensor([[4, 7, 2, 8]])
embedding = nn.Embedding(10, 6)
head = nn.Linear(6, 10)
x = embedding(ids)
logits = head(x)
assert x.shape == (1, 4, 6)
assert logits.shape == (1, 4, 10)
```

这里只验证接口和形状，随机初始化的网络不具备实际语言能力。

## 3. 自回归训练的标签只偏移一位

假设连续的 9 个 token ID 是：

```text
4  7  2  8  3  6  1  9  5
```

输入和标签为：

| 位置 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 输入 x | 4 | 7 | 2 | 8 | 3 | 6 | 1 | 9 |
| 目标 y | 7 | 2 | 8 | 3 | 6 | 1 | 9 | 5 |

每个位置预测紧随其后的 token。自己写训练循环时可以显式构造 x 和 y；如果所用模型接口会在内部移动 labels，就必须按照该接口约定传参，避免重复偏移。

## 4. 验收及复试追问

验收时打印一组实际 token 序列，逐位置核对输入和标签，保留代码及形状断言。复试问题：为什么词表 ID 本身没有连续的语义距离？为什么输出是 logits，而不是直接输出文字？下一课将研究模型如何通过因果注意力利用历史 token。

参考：[MiniMind 开源项目](https://github.com/jingyaogong/minimind)、[PyTorch Embedding](https://pytorch.org/docs/stable/generated/torch.nn.Embedding.html)。

## 课程导航

[上一课 · 02 梯度下降](../minimind-gradient-descent/) · [返回学习目录](../minimind-journey/) · [下一课 · 04 因果注意力与 Transformer](../minimind-transformer-attention/)
