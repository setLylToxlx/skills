---
name: mvp-release
description: 为已确定功能边界的 Web MVP 做首次上线、增量发布、故障回退与验收，固化项目可复用的发布流程。适用于从本地验证到公开试用。产品取舍或验证假设用 mvp-validation。
license: MIT
---

# 发布一个能验证的 MVP

先读项目的发布说明、现行脚本、验证卡和在线状态。分清本地预览、候选包、已运行的版本与外网验收。仅做规划或预览时止于对应阶段。产品入口、指标定义、付费方式、数据源和筛选口径保持在已确认范围内。

## 先确定目标

- 优先复用已确认的环境。新项目有多种可行路径时，说明成本、访问范围和需要改变的资源，与用户确定后再发布。不要将预览地址、Sites、Docker、云厂商或已有域名当成新项目的默认去向。
- 已有主机先记录 CPU、内存、磁盘余量，监听端口、反代默认站点、已有域名和证书。已有域名先对照管理后台的完整记录和公网解析。只绑定获准的主机名，新增子域通常无需迁移主域。标明是否暴露源站地址。
- 将首次配置与日常更新分开。常规版本发布复用现有证书、服务身份和路由。新增付费、切换整个域名、变更其他服务或扩大管理权限时，先核对是否在授权范围内。

## 交付和回退

1. 确认最小可用路径与一个可核验动作。静态内容可独立发布。动态服务优先复用现有运行环境，给出资源预算、持久化位置与故障恢复方式。采集类产品单独记录采集时间、失败入口、回退样本及有效期。
2. 只打包运行必需文件。测试实际发布包，记录文件清单与哈希。避免拷贝本机数据库、凭据、私有原始数据或带站主权限的预览服务。站主入口与公网分权，反向测试伪造身份头、越权读写和私有文件。
3. 在项目中固化检查、打包、发布、验收、回退命令。默认只检查，变更时指定目标与版本。切换前核对当前版本、防止并发覆盖，保留旧版本与独立持久数据。数据结构不向后兼容时先确定备份和恢复方案。候选服务先在隔离环境验收，按能力原子切换或使用平台版本功能。
4. 从外网检查 HTTPS、核心路径、权限拒绝和旧站点。从服务侧检查进程、依赖、定时任务、实际数据新鲜度和资源余量。记录验收流量对统计的影响。失败先区分新版本、原有故障和外部依赖，只回退本次有问题的变更。回退后重复检查，仍失败则停止重复切换，报告现状。
5. 交付公开地址、管理入口、发布记录、回退版本、已实测结果和未验证项。明确哪些检查是一次实测，哪些仍需观察。把访问与有效行为分开，沿用验证卡的时间窗和决策门槛。

## 个人创业流程交接

把发布准备与实际交付分开。另记版本、入口、核验时间、可见范围、参与者环境实测、限制、恢复办法和回执出处。按需核对证书续期、备份恢复及复查日。入口失效先修交付，本地演示只约演示。凭可用回执交给 mvp-growth，任何部署另行授权。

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
