---
name: engineering-change-quality
description: 在功能开发、缺陷修复或重构中定位根因、约束状态转换，并用可观察结果验证重试、中断和并发行为。适合涉及共享状态或副作用的代码改动。
license: MIT
---

# 从可复现的行为开始改代码

先选一个用户能观察到的结果，明确哪些行为必须保持。沿调用链找到真正决定结果的位置，把改动限制在解决问题需要的范围。已有实现能表达规则时优先简化，只有变化原因相同的逻辑才合并。

## 用反例区分原因

在隔离环境用最小输入复现。记录预期、实际结果和支持判断的证据。若连续两次修改都依赖同一假设且没有解决问题，暂停修改，写出一个能区分两种解释的检查。

例如，客户端显示超时，可能是写入从未发生，也可能是写入已完成但应答丢失。先对照同一次请求的服务端结果和客户端记录，再决定修复位置。日志中去掉用户标识和敏感载荷。

## 在执行处维护规则

- 列出允许的前后状态与必需证据。界面可以显示可用动作，实际写入时仍须核实当前权限、版本和状态。恢复中断任务时重新核对可能过期的条件。
- 为共享数据明确写入责任。按现有机制选用事务、版本检查或互斥。任务独有的数据保持隔离。
- 找出副作用已经生效而结果尚未记录的时段。能按请求标识查明结果时先查再决定是否重试。无法判定且可能重复生效时保留待核状态。

## 从调用方验证

用原始样例复测，再选一个相邻场景。对上面的超时例子，可以模拟应答丢失后恢复同一请求，核对实际只产生一份结果且调用方取得正确回执。确认测试能识别重复生效或错误状态，避免只检查内部调用次数。

按项目约定选择回归范围，交付根因、变更、验证结果和剩余风险。遵守已有的权限和发布规则，本技能不授予额外操作权限。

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
