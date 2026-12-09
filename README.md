# FZY 的个人主页

使用原生 HTML + CSS + JavaScript 制作的响应式个人主页，可直接部署到 Gitee Pages。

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
│   └── style.css   # 样式
├── js/
│   └── main.js     # 交互脚本（第二次提交新增）
└── README.md
```

## 部署

推送到 Gitee 后，在仓库「服务 → Gitee Pages」中选择 `main` 分支、部署目录留空，点击「启动」即可发布（首次使用需先完成 Gitee 实名认证）。
