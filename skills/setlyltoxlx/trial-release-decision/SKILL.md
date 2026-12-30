---
name: trial-release-decision
description: 只读复算试用结果并核对候选版本、允许范围、分发包与回退条件，给出发布、缩小范围、暂停或补测建议。用于发布前决策。
license: MIT
---

# 这次试用能支持发布哪个版本

收集试用前确定的指标与门槛、候选标识、匿名试用记录、待分发包清单和回退方案。将试用版本与拟发布版本逐项对齐。版本号相同但构建内容不同的，先列差异与受影响的验证项。

## 复算，不遗漏失败者

按事先约定的单位去重，分开测试样本、合格样本、失败、失访、观察期未满和版本不符。列出分子、分母、缺失处理和质量指标。不同平台或版本分别列出。不存在事前门槛时只描述结果，不事后挑选一个能通过的数字。

例如，约定十个合格任务中至少九个成功，已知八个成功、一个失败、一个结果未知。成功率可能为八成或九成。最后一条会改变结论，应优先核实这一条。若质量底线已经被突破，先处理该问题。

逐条检查质量底线是否有正面证据。例如，要确认文件没有丢失，应核对处理前后的文件清单和内容完整性。无人报告丢失时，若没有核对记录，完整性仍待验证。

## 把建议限制在证据范围内

核对发布地区、渠道、目标平台、权限说明和实际产物。核实首批范围、观察时长、停止条件、回退版本及旧版能否读取新版写入的数据。未测平台单列，不能用其他平台的成功替代。

交付一项建议及其依据。证据不足时写出最小补测、判断标准和复核对象。仅使用获准的脱敏记录，不操作生产系统，不改变审批状态，不上传或发布。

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
