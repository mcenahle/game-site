import { defaultTheme } from "@vuepress/theme-default";
import { defineUserConfig } from "vuepress";
import { viteBundler } from "@vuepress/bundler-vite";

export default defineUserConfig({
  lang: "zh-CN",

  title: "Mcenahle Game",
  description: "我的视觉小说游戏网站",

  theme: defaultTheme({
    logo: "/favicon.ico",

    sidebar: "heading",
    sidebarDepth: 6,

    navbar: [
      "/README.md",
      {
        text: "ren'py",
        link: "https://renpy.org",
      },
      {
        text: "游戏相关",
        children: [
          "support-os.md",
          "license.md",
          "open-source.md",
          "upcoming-and-won-t-add-features.md",
        ],
      },
    ],
  }),

  bundler: viteBundler(),
});
