# 90年代复古圣诞客厅 · 全球在线版

## 发布前提
需要一个免费的 GitHub 账号。此项目使用 GitHub Pages 托管，发布后会获得 HTTPS 网页地址。
场景运行时不再从 jsDelivr 下载 Three.js；构建时会把 Three.js 一并打包进网站文件。

## 发布步骤
1. 登录 https://github.com 并创建一个 **Public** repository，例如 `christmas-room`。
2. 解压本项目 ZIP，把里面的全部文件和 `.github` 文件夹上传到仓库根目录并提交到 `main` 分支。
   - 如果网页上传界面不显示 `.github`，请用 GitHub Desktop 上传整个解压文件夹。
3. 打开仓库 Settings → Pages。
4. 在 Build and deployment 的 Source 选择 **GitHub Actions**。
5. 打开 Actions 页面，等待 `Deploy 3D Christmas Room` 工作流完成。
6. 在 Settings → Pages 页面查看生成的网址，通常形如：
   `https://你的GitHub用户名.github.io/christmas-room/`

## 说明
- 访客通过网页链接打开，无需安装 App。
- 运行时的 3D 引擎文件与网页同源托管，不依赖 jsDelivr。
- 发布构建时 GitHub Actions 需要联网下载 npm 依赖。
- “全球可访问”仍受当地网络、运营商、设备 WebGL 支持及 GitHub 服务可用性影响，不能承诺任何网络环境 100% 可达。
- GitHub Pages 是公开静态托管：任何获得网址的人都可以访问页面。
