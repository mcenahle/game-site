/**
 * @see https://theme-plume.vuejs.press/config/navigation/ 查看文档了解配置详情
 *
 * Navbar 配置文件，它在 `.vuepress/plume.config.ts` 中被导入。
 */

import { defineNavbarConfig } from "vuepress-theme-plume";

export default defineNavbarConfig([
  { text: "首页", link: "/" },
  { text: "了解游戏", link: "/docs/get-started/" },
  {
    text: "博客",
    items: [
      { text: "博客", link: "/blog/" },
      { text: "更新日志", link: "/blog/categories/?id=23093b" },
      { text: "开发博客", link: "/blog/categories/?id=496655" },
      {
        text: "博客相关",
        icon: "carbon:link",
        items: [
          { text: "标签", link: "/blog/tags/" },
          { text: "分类", link: "/blog/categories/" },
          { text: "归档", link: "/blog/archives/" },
        ],
      },
    ],
  },
  { text: "下载游戏", link: "https://github.com/mcenahle/game/releases" },
  { text: "Ren'Py", link: "https://renpy.org" },
]);
