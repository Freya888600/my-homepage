# FZY 的个人主页

使用原生 HTML + CSS + JavaScript 制作的响应式个人主页，包含首屏、关于我、技能、项目、猜数字小游戏与联系方式等板块，支持深色模式、打字机效果与滚动动画，可直接部署到 GitHub Pages。

## 在线访问

- 个人主页（GitHub Pages）：https://freya888600.github.io/my-homepage/
- GitHub 仓库：https://github.com/Freya888600/my-homepage
- Gitee 仓库（代码备份）：https://gitee.com/fzy-cs/my-homepage

## 本地预览

直接用浏览器打开 `index.html` 即可，或在本目录启动一个静态服务器：

```bash
python -m http.server 8000
```

然后访问 http://localhost:8000

## 目录结构

```
my-homepage/
├── index.html      # 页面结构
├── css/
│   └── style.css   # 样式（含响应式与深色模式）
├── js/
│   └── main.js     # 交互脚本（打字机、深色模式、猜数字、滚动动画）
├── .nojekyll       # 让 GitHub Pages 原样发布静态文件
└── README.md
```

## 部署（GitHub Pages）

1. 在 GitHub 新建公开仓库 `my-homepage`（已创建：`Freya888600/my-homepage`）；
2. 关联远程并推送：

```bash
git remote add github https://github.com/Freya888600/my-homepage.git
git push -u github main
```

3. 进入仓库 **Settings → Pages**，Source 选择 **Deploy from a branch**，Branch 选择 `main`、目录 `/ (root)`，保存；
4. 等待约 1 分钟，即可通过 https://freya888600.github.io/my-homepage/ 访问。

> 说明：Gitee Pages 免费版已于 2024 年停止服务，本仓库在 Gitee 上仅用于代码备份与版本管理（https://gitee.com/fzy-cs/my-homepage）。
