# dsh-bookmarks（DSH 0.3.0 兼容定制版）

DeepSeek Harness 的收藏插件 `dsh-bookmarks` 的本地兼容构建，基于官方
**0.1.5**（MIT），补上 DSH **0.3.0** 的宿主 API 变化，并保留本地一直在用的
「侧栏收藏入口 + 收藏中心主面板」形态。

- 版本：`0.1.5-local.dsh030.2`
- 上游：<https://github.com/penguin-oo/dsh-bookmarks>（官方 0.1.5，2025-10 之后未再更新）
- 许可：MIT，见 `LICENSE`
- 非官方发布，与上游作者无关；上游支持 0.3 后建议换回官方版本

## 为什么需要这个版本

官方 0.1.5 的 `dsh.compatibility.dshReleases` 只声明到 `0.2.0-rc.2`，在
DSH `0.3.0-rc.1` 上只能靠「精确版本豁免」装上，装好后插件卡显示已启用，
但会话里的收藏按钮、收藏入口和收藏中心都不渲染。

原因是 0.3 改了两处宿主契约：

1. `@deepseek-ai/dsh-session` 的导出路径与持久化接口变了（子路径 `surface`
   取消，改为 `open/read/stat/close` 读句柄）；
2. 覆盖层插槽 `shell.overlay` 不再作为可用的页面容器，页面改由
   `ctx.layout` + `main` 面板插槽承载。

本版本按 0.3 契约改写，功能与数据格式不变，`storages/bookmarks.json` 无需迁移。

## 改动清单

完整 diff 见 `patches/`（直接对官方 0.1.5 的 `lib/` 与 `package.json` 生成）：

| 位置 | 改动 |
| --- | --- |
| `package.json` | `peerDependencies` 增加 `^0.3.0-alpha.1`；版本号改为 `0.1.5-local.dsh030.2` |
| `lib/index.js` | 会话读取改用 0.3 读句柄（`open/read/stat/close`），保留旧 `readFrom` 回退；持久化前缀一致性校验改用 `isDeepStrictEqual` |
| `lib/client.js` | 收藏中心由 `shell.overlay` 覆盖层改为 `main` 面板（`key: bookmarks`），通过 `ctx.layout.selectPanel` 开关 |
| `lib/client.js` | 侧栏 `sidebar.footer.action` 入口增加 `data-dsh-footer-entry="bookmarks"`，并注入四项页脚入口的对齐样式 |
| `lib/client.js` | 收藏中心改为双栏：左栏为扩展插槽 `bookmarks.center.section`，右栏为收藏回复列表 |
| `lib/client.js` | 逐回复按钮图标由归档改为星标，补 `title` 提示 |
| — | 快捷键 `Alt+B` 改为切换 `bookmarks` 面板 |

`lib/` 是构建产物，`patches/` 是它与官方 0.1.5 的逐行差异，两者应始终成对更新；
上游源码 `src/client/index.jsx` 未同步这些改动，因此本仓库不做源码重建。

## 安装

```bash
# 从本仓库的 Release 下载 tgz 后
dsh plugin --profile desktop add --save-exact file:$PWD/dsh-bookmarks-0.1.5-local.dsh030.2.tgz

# 或直接用本仓库目录
dsh plugin --profile desktop add --save-exact file:$PWD
```

### 0.3.0-rc.1 上的版本豁免

本包仍未在 `dsh.compatibility.dshReleases` 里声明 `0.3.0-rc.1`。若安装被拒绝，
在 DSH 的 `compatibility.json` 中为该 profile 加精确豁免：

```json
{ "dsh-bookmarks": { "0.1.5-local.dsh030.2": ["0.3.0-rc.1"] } }
```

具体键位随 DSH 版本略有差异，以本机现有 `compatibility.json` 的既有条目为准。

## 数据与回滚

- 收藏数据仍是 `$DSH_HOME/storages/bookmarks.json`，本版本不改写、不迁移。
- 卸载：`dsh plugin --profile desktop remove dsh-bookmarks`。
- 回退官方版：`dsh plugin --profile desktop add --save-exact dsh-bookmarks@0.1.5`
  （回退后收藏界面在 0.3.0 上不显示，属官方包限制）。

## 配套改动（不在本仓库）

账号菜单里的「收藏中心」菜单项属于另一个本地私有插件 `dsh-local-market-entry`
（未发布到 npm），它只负责入口跳转；本仓库只含收藏插件本身。缺少那一条时，
仍可通过侧栏入口或 `Alt+B` 打开收藏中心。

## 校验

```
a4ce06942bf3b367ab3e4d9edf946e7bde30300aee01e84110159753b2605448  lib/client.js
b33c4cf19a56f67e34745ff1d10fac4945ce0f160c91a63156549d9a1d256320  lib/index.js
426dd1215fb6a8b64a017a782b027322a782e784d709765096a92396e3cf8c49  lib/schemas.js
2907cf0ae62a7246321ab3379167abf35ed170c3bf1953580360dd7df9901f49  lib/typert.host.js
71acd83bf02a3ff16dc8390a92a256219065e7491eeddd2caa6da013c3f21a9f  lib/typert.remote-client.js
```

## 许可

MIT。原始版权归 dsh-bookmarks contributors，见 `LICENSE`；
本仓库的兼容改动同样以 MIT 发布。
