---
name: acceptance-scope-design
description: 在开发前把已确认的需求逐条转为实现边界、成功与失败样例、验收证据和回退办法。适用于明确小工具首版范围或跨团队交付标准。
license: MIT
---

# 把需求写成可以判定的验收条件

从本轮必须完成的任务开始。给每项需求一个稳定编号，记录输入、前置状态、动作、期望结果以及哪些已有数据必须保持不变。只有「更快」「易用」这类目标时，先给出可观察的判据，并标注哪些仍需确认。

## 为每项需求准备一对样例

例如，小工具要把表格导出为新文件，并保护原件。

| 场景 | 操作与预期 | 复核证据 |
|---|---|---|
| 正常数据 | 用两行包含中文和空值的样例导出，重新打开后列序、行数与内容保持一致 | 脱敏输入、读回结果、原件比较 |
| 目标已存在且未允许覆盖 | 用相同名称再次导出，明确提示冲突，保留两份已有文件 | 提示内容、操作前后文件比较 |

根据任务补充取消、中断、重复提交或权限不足中最可能导致损失的一项。明确谁可执行、何时算完成、失败后如何恢复。

## 划定可改范围

列出允许修改的模块和文件、可用依赖、数据去向、权限、支持环境与成本限制。比较复用已有能力和增加依赖的代价，优先选择用户能以最少步骤完成任务的方式。

交付需求与用例对照表。逐项附所需环境、已有验证入口、验收产物和回退条件。把必须在真实环境验证的动作单列。对未决风险给出待确认的角色和阻塞范围。这里产出验收设计，不执行安装、修改或分发。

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
