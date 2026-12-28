---
title: "02｜手写梯度下降：训练模型究竟发生了什么"
published: 2026-12-28
description: "使用纯 Python 线性回归参考实验观察合适学习率收敛、过大学习率发散的过程。"
image: "/assets/bluearchive/course-covers/lesson-02.webp"
tags: ["MiniMind","深度学习","梯度下降","实验"]
category: "01 深度学习基础"
priority: 2
draft: false
---

## 从一条直线开始

先选择一个能完全手算的模型：预测值为 y_hat = wx+b。构造 100 个带噪声的数据点，其中 x 均匀分布在 -1 到 1，真实关系 y=2x+3 加上高斯噪声。训练目标是估计 w 与 b，而不是直接把真实答案塞给模型。

均方误差（MSE）是各个预测误差平方的平均值。对 w 与 b 求偏导后，用学习率 lr 沿梯度反方向更新。

```python
def update(data, w, b, lr):
    n = len(data)
    dw = sum(2*(w*x+b-y)*x for x,y in data) / n
    db = sum(2*(w*x+b-y) for x,y in data) / n
    return w-lr*dw, b-lr*db
```

两个参数必须基于同一轮旧参数计算误差。单点 `(1,5)`、初始 w=b=0、lr=0.1 时，第一步应得到 `(1,1)`，可作为最简单的单元测试。

## 学习率对照结果

Codex 辅助生成并运行的纯 Python 参考脚本使用固定随机种子 42，两个实验的样本和初始参数相同。以下数值提取自实际生成的 loss.csv，属于参考实现的实验记录，而非未经执行的预估。

| 学习率 | 更新次数 | 初始 MSE | 末次 MSE | 末次 w | 末次 b |
| --- | ---: | ---: | ---: | ---: | ---: |
| 0.1 | 100 | 10.427291 | 0.007586 | 2.01614 | 3.00582 |
| 1.2 | 15 | 10.427291 | 218659.272735 | 2.01791 | 470.61599 |

![参考实现：两种学习率的实际损失曲线（对数坐标）](/sukift/assets/bluearchive/minimind-loss.svg)

学习率 0.1 的参考实现逐渐接近数据的真实系数，而 1.2 的实验中偏置急剧偏离目标，损失快速增长。这不是任何模型通用的学习率阈值：稳定范围取决于目标函数的曲率、数据尺度和算法。

## 从回归到分类

回归模型输出连续值，分类模型输出每一类的 logits。分类问题通常使用 softmax 将 logits 转为概率，再用交叉熵衡量正确类别的预测概率。

如果目标类别为 c，交叉熵可以写成 −log(p_c)。实际实现常直接把 logits 交给交叉熵函数，内部使用更稳定的 log-softmax，不需要提前手动计算 softmax。

词表中的每个 token 都可以视作一个候选类别，这就把下一 token 预测连接到了之前的分类和梯度下降。

## 从这个例子走向语言模型

语言模型参数规模远大于两个标量，但基本训练闭环依旧是前向预测、计算损失、反向传播、优化器更新。实际语言模型通常使用 token 分类的交叉熵，而不是这里的 MSE。

下一阶段用 PyTorch 自动求导核查手写梯度，再学习分类器、训练集和验证集的区别。复试时应能回答：学习率为什么影响收敛？训练损失下降是否意味着泛化更好？为什么训练与评估数据需要分离？

参考：[动手学深度学习：线性回归的从零开始实现](https://zh.d2l.ai/chapter_linear-regression/linear-regression-scratch.html)。

## 课程导航

[上一课 · 01 张量形状](../minimind-tensor-basics/) · [返回学习目录](../minimind-journey/) · [下一课 · 03 Tokenizer 与 Embedding](../minimind-tokenizer/)
