---
title: "01｜从张量形状开始理解 MiniMind"
published: 2026-12-28
description: "用可手算的数据追踪矩阵乘法、批次和特征维度，为注意力机制的源码阅读打基础。"
image: "/assets/bluearchive/course-covers/lesson-01.webp"
tags: ["MiniMind","PyTorch","张量"]
category: "01 深度学习基础"
priority: 1
draft: false
---

## 张量里的每一维是什么

语言模型中，词向量通常表示为三维张量 `[B,T,D]`，分别是批量、序列长度和隐层宽度。例如 `[2,4,8]` 表示两条序列，每条有四个位置，每个位置由八个数字组成，共 64 个元素。如果使用 float32，仅这些元素占 256 字节，不包含运行时额外开销。

对形状 `[2,4,8]` 的输入使用 `[8,3]` 的权重矩阵，相当于对每个位置进行共享的线性变换，结果为 `[2,4,3]`。而 `x[:, -1, :]` 只选每条序列的最后一个位置，保留批量和特征维，形状为 `[2,8]`。

## 先手算，再用 Python 核对

```python
a = [[1, 2, 3], [4, 5, 6]]
b = [[1, 0, 2, 0], [0, 1, 0, 2], [1, 1, 1, 1]]
c = [[sum(x*y for x, y in zip(row, col))
      for col in zip(*b)] for row in a]
assert c == [[4, 5, 5, 7], [10, 11, 14, 16]]
print(c)
```

这是逐行、逐列进行乘加，输出为 2×4 的矩阵。逐元素乘法则要求形状可广播，含义与矩阵乘法不同。这个区别在 Q、K 点积和线性投影中经常出现。

## 再对照 PyTorch

```python
import torch
x = torch.arange(64, dtype=torch.float32).reshape(2, 4, 8)
w = torch.ones(8, 3)
y = x @ w
assert y.shape == (2, 4, 3)
assert x[:, -1, :].shape == (2, 8)
print(y[0, 0])  # 前八个数的和为 28
```

同样的形状练习可以在 CPU 上先跑通。如果使用支持 MPS 的设备，再检查 `torch.backends.mps.is_available()`。设备支持与性能都应以实际运行记录为准。

## 复试追问

**问：为什么一个批次里的所有 token 使用同一个投影矩阵？**

线性层学习同一组权重，将每个位置的特征映射到新空间；位置之间的信息交换由随后的注意力完成。理解两者的分工后，读 Transformer 的 Q、K、V 投影就会更容易。

参考：[PyTorch Tensor 官方教程](https://pytorch.org/tutorials/beginner/basics/tensorqs_tutorial.html)。

## 课程导航

[上一课 · 00 学习路线](../minimind-journey/) · [返回学习目录](../minimind-journey/) · [下一课 · 02 梯度下降](../minimind-gradient-descent/)
