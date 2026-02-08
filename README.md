# 陈旭 · 个人网站

基于简历构建的个人展示站，突出「构建者」与「分享者」身份，支持手机自适应，可部署至 Vercel 等平台。

## 本地预览

用浏览器直接打开 `index.html`，或使用本地服务器：

```bash
# 若已安装 Node.js，可用 npx 起一个简单服务器
npx serve .
# 然后访问 http://localhost:3000
```

## 部署到 Vercel

1. 将本目录推送到 GitHub（或 GitLab、Bitbucket）。
2. 打开 [vercel.com](https://vercel.com)，用 GitHub 登录。
3. 点击 **Add New Project**，选择该仓库。
4. **Framework Preset** 选 **Other** 或留空；**Root Directory** 保持为 `.`。
5. 点击 **Deploy**。Vercel 会把当前目录当作静态站点发布。

部署完成后，可绑定自己的域名（在项目 Settings → Domains 中设置）。

## 修改内容

- **个人信息与联系方式**：编辑 `index.html` 里侧边栏和「欢迎留言」区块。
- **头像**：在侧边栏的 `.avatar` 中可改为 `<img src="你的头像地址" alt="陈旭" />`，或保留当前首字样式。
- **社交链接**：把侧边栏中 `mailto:`、`https://github.com` 等替换为你的真实链接。
- **项目与分享**：在「我的项目」和「分享与总结」的卡片中修改标题、描述和链接（`href`）。

## 文件说明

| 文件 | 说明 |
|------|------|
| `index.html` | 页面结构及文案 |
| `styles.css` | 样式与响应式布局 |
| `script.js` | 移动端菜单开关等交互 |
| `vercel.json` | Vercel 静态站点配置（可选） |

## 浏览器支持

现代浏览器（Chrome、Firefox、Safari、Edge）及常见手机浏览器。
