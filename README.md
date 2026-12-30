# 《人物开荒》互动人物志 Vol. 01 — Asen 艾志恒

> **从咸丰小镇到雨后醒来** —— 艾志恒 Asen（1996-08-03 生于湖北恩施咸丰高乐山镇，DIGI GHETTO 核心成员）非商用互动人物档案。
>
> **内容来源与特别致敬**：人物编年脉络与作品目录源自抖音 / B 站博主 **「阿菲是Afee」**《人物开荒》系列（[抖音图文原帖](https://v.douyin.com/FmQHwDioipg/)，原稿主笔 `@此方`，副笔 `@坨了的牛肉面` `@Suxiaoyuovo` `@Daisy.`）。

## 核心亮点

- **数据驱动架构（面向《人物开荒》全系列可扩展）**：人物生平、唱片、影像、个人符号与来源全部抽象为 `ArtistArchive` 结构（[src/types/archive.ts](./src/types/archive.ts) / [src/data/asen.ts](./src/data/asen.ts)），未来可扩展至更多说唱歌手合集。
- **3D 立体黑胶唱片书架**：接入 **LeiBox** 实时组件库 `deadwax-vinyl-shelf`（参考 Filatov Design Deadwax），收录 9 张核心专辑与 Mixtape，支持真实高清专辑封面、3D 抽片与黑胶滑出、书架/堆叠切换，并与下方曲目详情及时间线双向联动。
- **A 森个人视觉符号体系**：内置 5 枚定制矢量符号（咸丰坐标 `29°40'N · 109°09'E`、破茧蝴蝶 `Butterflies`、地基街头 `DIGI GHETTO`、镜像自省 `ASEN ⇄ NESA`、雨后天光 `Wake After Rain`）。
- **1996–2026 完整生平与全部核实直达链接**：
  - **阿菲是Afee《人物开荒》六集全直达**（第一集至第六集均为 B 站真实 BV 直达链接）
  - **北京大学演讲完整版（28:44）**（《Celebrate》“以前辍学现在我在北大演讲”出处）
  - **《NESA》官方 26 分钟纪录片**、官方 MV（《根》《看不到你》《Celebrate》《黑色星期五》《23》）及早期/小众宝藏作品（《Butterflies》《Ohh Ayy Ohh》《主角》《给奶奶的信》等）。

## 本地开发与构建

本项目使用 **React 19 + TypeScript + Vite 6 + Tailwind CSS v4 + GSAP**，推荐使用 [Bun](https://bun.sh)：

```bash
bun install
bun run dev      # 本地预览 http://127.0.0.1:5173
bun run build    # 类型检查并构建 dist/
```

## GitHub Pages 自动部署

仓库已内置 [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml)，推送至 `main` 分支后由 GitHub Actions 自动构建并部署至 GitHub Pages。

## 声明

- 本站点为**非商用说唱文化粉丝互动档案**。
- 资料整理来源：抖音 / B 站博主「阿菲是Afee」《人物开荒》系列及公开媒体报道。
- 音乐作品、专辑封面、演讲与影像版权均归艾志恒 Asen 及原权利人所有，如有侵权请联系删除。
