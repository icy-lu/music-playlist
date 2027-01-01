# Melody · 个人音乐歌单管理系统

Vue 3 + Vite + Pinia 实现的个人音乐歌单管理期末项目。

## 功能

| 需求 | 实现位置 |
| --- | --- |
| 卡片 / 列表两种形式展示歌曲（歌名、歌手、专辑、时长、收藏状态、评分） | `src/components/SongCard.vue`、`src/components/SongRow.vue`、`src/components/PlaylistToolbar.vue` |
| 修改歌曲各项信息 | `src/components/SongFormModal.vue` + `store.saveSong()` |
| 单个删除与批量删除 | `store.askDelete()` / `store.askDeleteSelected()` / `store.confirmDelete()` |
| 收藏状态切换 | `store.toggleFavorite()`、卡片右上角 ♥ |
| Pinia + 浏览器缓存持久化 | `src/stores/playlist.js` + `src/main.js` 中的 `$subscribe` 写入 localStorage |
| 界面设计 | `src/styles.css`（深色玻璃拟态 + 渐变封面，响应式） |

额外功能：关键词搜索、按收藏 / 评分过滤、多种排序、添加歌曲、评分星级点击修改、统计栏（总数 / 收藏数 / 总时长 / 平均分）、空状态、操作 toast 提示、Esc 关闭弹层。

## 本地运行

```bash
npm install
npm run dev      # 开发预览 http://localhost:5173
npm run build    # 打包到 dist
npm run preview  # 预览打包结果
```

## 数据存储

歌单数据保存在浏览器 `localStorage` 的 `music-playlist:v1` 键中，刷新或重开浏览器后数据仍然存在；页面底部提供「恢复示例歌单」按钮可回到初始 10 首示例数据。

## 目录结构

```
src/
├── App.vue                     # 页面布局：顶部统计、工具栏、卡片/列表、页脚
├── main.js                     # 应用入口 + Pinia 持久化插件
├── styles.css                  # 全局样式（深色主题、响应式）
├── stores/playlist.js          # Pinia store：歌曲数据、筛选、选择、增删改、localStorage
├── data/seed.js                # 初始示例歌单
└── components/
    ├── AppHeader.vue           # 顶部品牌 + 搜索框
    ├── PlaylistToolbar.vue     # 过滤标签、视图切换、排序、添加、批量操作条
    ├── SongCard.vue            # 卡片视图单曲
    ├── SongRow.vue             # 列表视图单曲
    ├── SongFormModal.vue       # 新增 / 编辑歌曲弹窗
    ├── RatingStars.vue         # 星级评分组件
    ├── ConfirmDialog.vue       # 删除确认弹层
    └── ToastMessage.vue        # 操作提示
```

## 在线地址

部署在 Netlify（GitHub 仓库自动构建）：见提交说明中的部署链接。
