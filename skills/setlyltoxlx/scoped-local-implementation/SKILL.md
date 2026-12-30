---
name: scoped-local-implementation
description: 在指定本地工作区实现已确认的单项需求或修复，保护已有改动，交付可复现的自检结果。适用于只希望拿到本地差异、暂不提交的任务。
license: MIT
---

# 交付一份可复查的本地改动

先把需求写成一对可观察的结果。用户做什么，改动后应看到什么？再找一条相邻行为，说明它应当保持什么结果。若两种合理解释会导致不同的数据写入或不兼容的接口，先澄清这一点。

## 保护现有工作

- 只在获准的工作区内查看必要文件。区分开始时已有的修改、暂存内容和本次要做的改动。没有版本控制时，用相关片段或现有样例作基线。
- 顺着调用入口定位负责该行为的代码，优先沿用现有接口和测试。与别人改在同一处时，先核对语义，无法兼容就保留现场并说明冲突。
- 只改本次需求涉及的文件。不要提交、推送、安装依赖、切换正在运行的应用或更改正式数据。若仓库流程必须执行其中一步，先说明与本次范围的冲突。

## 自检与交接

用隔离样例核对目标行为和相邻行为。修复缺陷时，记录同一输入在修改前后的差别。检查结束后复查文件差异，识别测试生成的文件，只清理确定属于本轮的临时产物。

交付时列出改动文件、复现条件、检查结果和未验证的环境。测试因依赖缺失无法开始时，写明卡在哪一步，保留可供下一位执行者复核的输入和预期结果。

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
