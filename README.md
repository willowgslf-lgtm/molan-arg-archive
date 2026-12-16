# 末栏档案

《末栏》的情报、剧情、时间线和人物资料站。纯静态页面，部署在 GitHub Pages，不依赖豆包或自己的服务器。

## 本地运行

```bash
npm install
npm run dev
```

构建：

```bash
npm run build
```

## 已导入正文

第一批按天、按篇整理：

- 欧洲线第零天到第七天，第六、七天使用扩写定稿。
- 中国卷《望海》《开刃》《长夜》《地火》《断线》。
- 前传重编版。
- 《灯芯》《十八层的两个租客》《石墙上的残字》三篇番外。
- 鲍达人与萧老师人物小传。

正文只做拆分和 frontmatter 整理，不替原稿补写。东归、数名和 ARG 现实层文档仍待整理。

## 加一篇档案

在 `src/content/archives/` 里新建 Markdown 文件，例如 `ml-075.md`。

```markdown
---
title: 档案标题
code: ML-075
type: intel
category: 规则异常
status: public
date: 2026-12-16
era: arg
tags: [标签]
summary: 列表页显示的一句话。
source: 来源文件名
---

正文。
```

可用类型：

- `intel`：情报
- `story`：剧情
- `update`：更新记录
- `character`：人物
- `location`：地点
- `faction`：组织
- `object`：物品
- `rule`：规则

状态：`public`、`limited`、`sealed`。年代：`prehistory`、`europe`、`china`、`arg`。

## 人物字段

人物页可以额外填写：

```yaml
aliases: [别名]
faction: 阵营或位置
role: 身份
firstAppearance: 第一次出现的章节
abilities: [能力, 资源]
goals: 当前目标
fears: 恐惧或弱点
speechStyle: 说话方式
taskFit: [可承担的任务类型]
relationships:
  - name: 另一个角色
    relation: 关系
    note: 补充说明
```

这些字段先用于查询。后面做任务塑造时，再从目标、弱点、关系和能力里生成任务。

## 时间线

时间线事件在 `src/data/timeline.ts`。`confidence` 可以是：

- `confirmed`：已整理
- `fragment`：残篇或待校
- `unverified`：待验证
- `sealed`：未公开

## GitHub Pages

推送 `main` 后，Actions 会自动构建。第一次使用时，在仓库 Settings → Pages 里把 Source 设为 **GitHub Actions**。

站点地址通常是：

```text
https://willowgslf-lgtm.github.io/仓库名/
```

## 保密边界

GitHub Pages 上的前端代码和静态文件都能被访问者读取。这里适合放已经公开的资料、防剧透提示和本地阅读状态，不能保存真正的答案、密钥、账号系统或服务端判定。
