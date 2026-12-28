---
name: mvp-development
description: 将已选方向和验证卡转成能试用的最小产品，设计交互、实现核心路径、验证行为并交给发布环节。用于原型开发和小步迭代。仅做选品、裁剪需求或生产部署时不启用。
license: MIT
---

# 从验证卡到可试用版本

先读取本轮验证卡、项目约定和已有实现。用一句话复述目标用户、触发场景、旧做法和要观察的行为变化。保留原指标、时间窗、成本上限与不做项。缺口会改变核心路径时先解决该缺口。若人工服务已能完成本轮验证，交付可试用的表单、样例或操作流程，避免搭建无关系统。

## 把假设落到交互

1. 写出一次完整试用的输入、关键操作、可见结果和可以核验的后续动作。为主要失败点设计恢复路径。把每个拟加功能对应到验证动作或必要的安全约束，缺少对应关系的放入待验证清单。
2. 复用项目技术栈和现有组件。先实现一条端到端路径，用合成数据走通，再接入获准的真实来源。明确样例、人工环节和生产能力的边界。用户只要设计时止于设计，要求实现时交付可运行成果和启动方法。
3. 让结果可测。将分母进入条件、成功事件、去重单位、时间点、版本和渠道映射到可查的记录。可以人工登记时提供最小记录表。区分测试与正式数据，不采集无关身份信息。点击与实际完成任务分别记录。
4. 用可复现的样例验证成功、无有效输入、重试或重复操作和最可能的失败情形。核查重试不会重复记数、缺失结果不会计成功。跑相关回归，记录实际结果和未测项。遇到权限或环境限制，保留失败证据，勿声称已通过。

## 交给发布

交付版本或文件清单、试用入口和复现步骤、验收条件与实测对应表、记录方式、已知风险、恢复办法。写清本轮假设和停止条件。无法完成核心动作或指标不可核对时先修复或交还验证环节。只在另有授权时部署、购买资源或接触用户。

## 个人创业流程交接

仅按确认的验证卡交付最小原型，附版本、入口、复现步骤、核心动作与失败记录、已测和未测项。无法观察先修复，假设错误退回 mvp-validation。通过再交给 mvp-release。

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
