---
title: "04｜从 Q、K、V 到 Transformer 因果注意力"
published: 2026-12-28
description: "手算缩放点积注意力，验证因果掩码和多头形状，为完整 KV Cache 建立基础。"
image: "/assets/bluearchive/course-covers/lesson-04.webp"
tags: ["MiniMind","Transformer","Attention","RoPE"]
category: "02 文本与注意力"
priority: 4
draft: false
---

本节根据 MiniMind 复试学习计划整理。下面用小张量说明注意力的数学过程，作为待独立复现的练习，而不是将完整模型的训练结果提前写成已完成。

## 1. Q、K、V 的作用

设输入为 X，形状是 `[B,T,D]`。三个线性投影分别将 X 映射成 Q、K、V。查询 Q 决定当前 token 想匹配什么，键 K 负责被匹配，值 V 提供加权汇总的内容。

缩放点积注意力：

```text
Attention(Q,K,V) = softmax(QKᵀ / sqrt(d_head) + mask) V
```

缩放系数用于控制点积分数的尺度，使 softmax 不容易在较大维度下过度饱和。

## 2. 手算一个最小例子

设当前查询 q=(1,0)，历史键 k0=(1,0)、k1=(0,1)，未来键 k2=(1,1)。当前处在位置 1，因此第三个键必须被屏蔽。缩放后分数约为：

```text
[0.7071, 0, -∞]
```

softmax 后两个有效权重约为 0.6698 和 0.3302，未来权重为 0。如果对应的值是 (1,2) 和 (3,0)，加权和约为 (1.6604,1.3396)。

## 3. 用张量验证因果约束

```python
import math
import torch

q = torch.tensor([[1.,0.], [1.,0.], [0.,1.]])
k = torch.tensor([[1.,0.], [0.,1.], [1.,1.]])
v = torch.tensor([[1.,2.], [3.,0.], [0.,4.]])
scores = q @ k.T / math.sqrt(q.shape[-1])
mask = torch.triu(torch.ones(3,3,dtype=torch.bool), diagonal=1)
weights = scores.masked_fill(mask, float("-inf")).softmax(dim=-1)
out = weights @ v
assert torch.allclose(weights.sum(dim=-1), torch.ones(3))
assert torch.all(weights[mask] == 0)
print(weights)
print(out)
```

这里应重点检查两条性质：每行的权重和为 1；未来位置的权重为 0。在完整语言模型中，还要正确处理 padding mask、批量以及不同输入长度。

## 4. 多头、RoPE 与 GQA

多头注意力把隐层特征拆成多组，每组独立计算注意力。常见张量形状是 `[B,H,T,Dh]`，其中 H 为头数，Dh 为每头维度，合并后返回隐层宽度 D。RoPE 在 Q/K 中引入与原始位置相关的旋转，使模型能够结合位置信息。

GQA 让多个查询头共享一组 KV 头，降低持久 KV Cache 的大小。需要根据实际 MiniMind 版本和模型配置核对头数，不能把任何示例形状当作固定实现。

## 5. 本课验收

画出输入、Q/K/V 投影、注意力、输出的形状变化，并独立写出单头因果注意力及多头拆分还原过程。准备一段口述：如何证明模型没有偷看未来？什么张量在解码时可以复用？

参考：[Attention Is All You Need，§3.2](https://arxiv.org/abs/1706.03762)、[MiniMind 模型源码](https://github.com/jingyaogong/minimind/blob/master/model/model_minimind.py)。

## 课程导航

[上一课 · 03 Tokenizer 与 Embedding](../minimind-tokenizer/) · [返回学习目录](../minimind-journey/) · [下一课 · 05 微型 GPT 与训练](../minimind-gpt-training/)
