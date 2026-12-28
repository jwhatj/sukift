---
title: "06｜MiniMind 推理：KV Cache 与绝对位置"
published: 2026-12-28
description: "从自回归推理解释 KV Cache、持久内存与缓存裁剪后的 RoPE 位置陷阱。"
image: "/assets/bluearchive/course-covers/lesson-06.webp"
tags: ["MiniMind","Transformer","KV Cache","RoPE"]
category: "04 推理与缓存优化"
priority: 6
draft: false
---

## 一次生成的两段过程

自回归模型先把输入转换为 token ID，再进入嵌入层与 Transformer 层。每层计算查询 Q、键 K、值 V，注意力将当前查询与历史键匹配并汇总相应的值，最后输出头给出下一个 token 的 logits。第一次读入提示词叫 prefill，此后逐 token 输入叫 decode。

没有缓存时，每步需要对整个有效历史重新计算；完整 KV Cache 保留以往各层的 K 和 V，每步只为新输入计算相应的 K、V，但当前 query 仍需关注历史键值。因此缓存能减少重复计算，却会随历史长度增长占用内存。

## 缓存有多大

若共有 L 层、批量 B、每层保留 T 个位置、Hkv 个 KV 头、每头宽度 Dh，每个元素占 s 字节，则 K 和 V 的理论持久数据占用约为：

```text
2 × L × B × T × Hkv × Dh × s
```

代码测量可遍历各层 K/V 张量，累加 `numel() * element_size()`。实际长文本峰值内存还受临时张量、分配器及模型权重影响，不能把此公式当作整机峰值内存。

GQA 通过让多个查询头共用 KV 头，降低了 K、V 的存储成本。模型内部可能为计算展开 KV，但应按实际持久缓存张量统计，而非直接把查询头数代入。

## 淘汰后，长度不再等于位置

原始完整缓存场景下，已处理 token 数和缓存长度相等。设模型已读位置 0～255 ，但只保留 64 项缓存；如果仍采用原始绝对位置的 RoPE，那么下一位置应为 256，而非 64。

应给每个请求独立记录累计处理 token 数，所有层共用当前前向的起点，前向结束只增加实际输入长度一次。新请求必须清零。裁剪时 K、V、原始位置、评分应使用同一组索引，避免键值错配。

现有参考脚本 `kv_cache_check.py` 将上述例子写成纯 Python 构造数据自测，核对 256→64 后的计数及连续三步解码的边界关系。这证明的是示例算法逻辑，还需接入实际 MiniMind 前向流程，用逐步 logits 对齐、请求隔离与边界测试验证。

参考：[MiniMind 模型源码](https://github.com/jingyaogong/minimind/blob/master/model/model_minimind.py)、[Attention Is All You Need](https://arxiv.org/abs/1706.03762)。

## 课程导航

[上一课 · 05 微型 GPT 与训练](../minimind-gpt-training/) · [返回学习目录](../minimind-journey/) · [下一课 · 07 动态缓存对照实验](../minimind-dynamic-cache/)
