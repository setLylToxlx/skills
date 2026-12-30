---
name: microtool-baseline-experiment
description: 为已选的小工具设计一次与原流程对照的低成本实验，预先确定样本、时间预算、质量底线和判定规则。用于验证单一高风险假设。
license: MIT
---

# 让一次小实验能改变开发决定

从现有做法中选一个最可能让投入失去意义的假设。写清谁在什么条件下用新办法，会出现哪种可观察的变化。若多个假设同时存在，优先选择失败后会直接停止开发的那一个。

## 先冻结对照方法

1. 选定同类输入、合格结果和可比较的起止点。计入导入、等待、校对、修正与失败后的人工补救。重复操作有学习效应时，交替安排新旧顺序或用难度相近的不同样本。
2. 先试人工代办、现成组件或纸面流程。标出本轮必需、可人工替代、推迟三类工作。人工代办时间单列，不能当作已经自动化的收益。
3. 预先确定样本来源和数量、去重单位、主指标算法、失败与缺失处理、费用上限和期限。保留一条不可牺牲的质量底线。涉及实际用户材料时先确认使用范围，优先用脱敏样例。

## 在看到结果前写下决定

| 观察结果 | 下一步 |
|---|---|
| 主指标达标且质量合格 | 仅继续到下一项最小验证 |
| 只有预先指定的子场景达标 | 缩小范围后复测 |
| 触发停止条件或突破硬性底线 | 暂停并说明原因 |
| 样本不足、记录缺失或对照条件不同 | 保留未知，指出最少需要补什么 |

交付实验卡，分栏写目标值和实测值。没有执行就留空实测栏。只做实验设计，不代为收集数据、开发或上线。

MIT License

Copyright (c) 2026 setLylToxlx

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
