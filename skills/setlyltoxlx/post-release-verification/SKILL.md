---
name: post-release-verification
description: 发布后只读核对渠道回执、实际可获取版本、新环境首次任务和后续复用，区分已提交、审核中、可获取与已验证。用于上线复查和回退判断。
license: MIT
---

# 从渠道回执核对到用户完成任务

先固定获准的版本、渠道、地区、发布时间和观察窗口。仅使用获准查看的回执、公开页面与脱敏记录。记录核验时间及所在时区。以每个渠道和平台为一行，避免一处上线被误记为全量生效。

## 只报告证据支持的状态

| 已有证据 | 能确认的状态 |
|---|---|
| 提交回执指向目标版本 | 已提交 |
| 渠道明确显示正在审核 | 审核中 |
| 渠道已批准目标版本，尚无实际获取记录 | 审核已通过，分发待核验 |
| 目标地区的新环境可取得匹配的版本 | 可获取 |
| 相同版本在新环境完成约定的首次任务，结果可复核 | 已验证该环境 |

页面显示新版而下载记录仍指向旧版时，分别记录两处事实，标为版本不一致。没有记录的环节保留待核验。不得通过重新提交来推断上一次是否成功。

## 按原定窗口看复用

以匿名、去重且已满观察期的首次成功者为分母，按原定复用事件统计再次完成的人数。单列测试流量、窗口未满、记录中断和错误类型。若项目已有不同口径则沿用并说明。分母为零时报告人数和缺口。

给出继续观察、缩小范围、建议回退或停止的依据，列明受影响版本和下次核验所需证据。只读核验不包含安装、登录、修改渠道、联系用户或执行回退。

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
