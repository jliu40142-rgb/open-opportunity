# OpenOpportunity | 机会雷达

A mobile-first student opportunity tracker. Inspect the rule behind a recommendation, plan a submission and export upcoming dates. Local search and classification work without an API key. No framework or runtime package installation is required.

## 快速体验

在线版点「扫描新机会」可主动查询 Devpost 和 Codeforces。评审包中的 OpenOpportunity.html 可独立运行，只含首批目录与本地功能。手机文件预览器可能禁用脚本，建议在支持 JavaScript 的浏览器中使用。离线版不访问接口，点击外部来源仍需网络。

1. 搜索「线上 AI 黑客松」。输入识别会尝试提取线上、单人、AI 与方向，也支持直接搜 Grok 等项目名。
2. 打开 Grok Campus Lead。点击「我的偏好」把每周可用时间改成 3 小时，查看时间冲突。地区资格仍需官方确认。
3. 点书签，勾选准备事项，在「申请清单」里更新进度。已提交只代表自己作出的记录。
4. 详情底部可分享或下载 .ics。导入后请检查手机日历里的提醒时间。也可复制复核提示词给自己选择的 AI。
5. 导入通知时把标题放在首行。保留 HTTPS 链接，确认推断的方向与截止日。可用示例测试，详情底部可删除导入记录。

## 开发与验证

Node.js 22 以上。无 npm 运行依赖，不需要 npm install。

```sh
node --test
node scripts/bundle.mjs OpenOpportunity.html
npm run dev
```

本地默认监听 127.0.0.1:3000。修改前端源码后重启开发预览。打包器将 src 目录组装成独立 HTML 和 worker/index.js。部署时可将生成的 ES module 作为私有 Worker 入口。源代码不含密钥、私人站点标识、访问令牌和用户历史。

| 文件 | 用途 |
| --- | --- |
| src/catalog.js | 20 条编辑整理的机会、申请建议、来源链接和时间依据 |
| src/engine.js | 本地分类、匹配、搜索、通知解析、截止时间和 iCalendar 导出 |
| src/app.js | 浏览器交互、收藏和申请清单 |
| src/index.html / style.css / icons.js | 页面结构、自适应视觉与图标 |
| src/server.js | 两路外部源、可选 Grok 搜索、固定接口和响应处理 |
| test/radar.test.js | 无需网络的回归测试 |

## 数据边界

- 首批核对日为 2026 年 12 月 25 日，包含准备期和等待下一轮的项目。资格、时区与报名状态可能变动，以链接内当期原文为准。准备清单是建议，非官方完整要求。
- 时间带偏移量时换算为北京时间。日期缺少时刻的条目标记为来源日期，按北京时间自然日切换展示状态，日历导出全天事件。开赛字段不会计入申请截止数量。提醒由日历客户端执行，无后台推送。
- 数据源为 [Devpost 公开赛事列表](https://devpost.com/api/hackathons?status%5B%5D=open) 的首批记录及 [Codeforces 赛事列表](https://codeforces.com/api/contest.list?gym=false) 中近期未开始的比赛。仅手动刷新。无完整性承诺。Devpost 列表只给日期，须复核 Rules 中的时刻与资格。按来源去重，优先保留已整理条目。自动抓取不能覆盖全部校园项目。
- 搜索与导入使用小型多项式朴素贝叶斯分类器，中文双字组、英文单词，等先验、平滑参数 0.2。少量手写训练样本只用于话题识别，缺少证据时可不分类。日期与网址按规则提取。推荐权重写在 match 中，来自产品假设，没有据此估计录取率。
- 偏好、收藏、导入和查询结果保存在 localStorage，只对当前设备和来源有效。公开查询不会上传这些内容。手动复制的 AI 提示词含有项目资料与偏好，请检查后再分享。
- 可选 Grok 检索使用服务端环境变量 XAI_API_KEY 和可选 XAI_MODEL。未配置时不显示付费按钮。只在本人控制的私有服务启用，切勿把带密钥的接口直接开放给公众。点击后会把兴趣标签发给 Grok，可能收费。未使用付费密钥进行实测。返回链接未经独立确认。
- 页面中品牌标记仅用于识别项目，与主办方没有合作或背书关系。
