# Summer

基于 Mizuki 的中文游戏开发与设计个人站。首版只提供结构；示例内容不发布。

## 本地预览

使用 Node.js 24 LTS 和 pnpm 11.5.3。

```bash
pnpm install --frozen-lockfile
pnpm dev
pnpm check
pnpm test
pnpm build
pnpm preview
```

打开终端输出的地址并加上 `/summer-site/`。Pagefind 搜索需要先构建，再运行 preview。

## 栏目与维护

- 首页：精选项目 → 精选游戏拆解 → 正在进行 → 最近动态。手选精选项、侧栏标签和近况在 `src/data/home.ts`。
- 项目：普通列表（手动排序）→ 详情。项目记录放 `src/content/projects/`。
- 技能（下拉）：技能总览、技术文章、学习记录。总览编辑 `src/data/skills.md`。
- 游戏拆解（下拉）：游戏经历、拆解文章。经历放 `src/content/games/`，可加入多个类型；拆解支持标题/游戏名搜索和标签筛选。
- 时间线：在 `src/data/timeline.ts` 写完整日期，可手工关联项目或文章；按年/月分组。
- 更多（下拉）：随笔、音乐、影音、阅读、实验与创作、留言板。随笔混排长文和短想法；音乐链接直接跳转；留言暂未开放。
- 关于我：正文在 `src/data/about.md`；名称、简介、头像和公开联系链接在 `src/config/site.ts`。

其他内容放 `src/content/posts/`，每条一个 Markdown。先在其他软件写草稿，只把确认公开的内容放进仓库。最小文章字段是 `title`、`date`（实际发布日期，YYYY-MM-DD）和 `type`：

| type | 栏目 |
| --- | --- |
| technical / learning | 技能下的技术文章 / 学习记录 |
| breakdown | 游戏拆解 |
| essay / thought | 随笔长文 / 短想法 |
| media / reading / lab | 影音 / 阅读 / 实验与创作 |

音乐统一维护在 `src/data/music.md`；音乐页的标签筛选按钮（All 之后）在 `src/config/musicTags.ts` 的 `musicFilterTags` 里按顺序填写。在 `tracks` 下追加 `- title:`，同时填写 `date`（YYYY-MM-DD），可选 `tags`、`artist`、`description` 和 `link`。默认按文件顺序，最近添加按日期倒序，同日按文件顺序。

项目字段：`title`、`date`、`cover`（如 `./cover.webp`）、`description`、`role`，及可选 `tags`、`order`（数字越小越靠前）、`videoUrl`、`demoUrl`、`sourceUrl`、`relatedPosts`、`relatedTimeline`。源码链接不必填写。游戏字段：`title`、`date`、`genres`，以及可选 `platform`、`playHours`、`impression`、`relatedPosts`。文章可选 `game`、`relatedProjects`、`cover`、`description`、`artist`、`link`。关联使用条目的英文文件名（不含扩展名；目录内的 index.md 使用目录名）。标签清单在 `src/config/tags.ts`，文章里手动填，构建会提示未知标签。图片与 Markdown 相邻；视频只给外链。

## 发布

GitHub → Settings → Pages → Source 选择 **GitHub Actions**。推送 main 后执行检查、构建并部署。首版不接评论、统计服务、登录或编辑后台，不替换原 VuePress 网站。

保留 [Mizuki](https://github.com/matsuzaka-yuki/Mizuki) 模板的配色变量、壁纸与第三方声明，模板源为 `14da426`。参见 LICENSE、LICENSE.MIT 和 THIRD_PARTY_NOTICES.md。
