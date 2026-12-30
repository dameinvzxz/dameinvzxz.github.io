# 发布到 GitHub Pages

这是纯静态网站，发布时请将本目录内的全部文件上传到仓库根目录，而不是只上传 `index.html`。

## 推荐仓库名

- 仓库名必须写成：`你的GitHub用户名.github.io`
- 例如用户名为 `zhuxz`，仓库名就是 `zhuxz.github.io`
- 网站发布后地址将是：`https://zhuxz.github.io/`

这样能让仓库直接对应个人主页，避免额外部署设置。

## 创建仓库

1. 登录 GitHub，选择 **New repository**。
2. 输入上述仓库名，Public 必须为公开。
3. 不勾选自动添加 README、.gitignore 或 License（本网站自带说明文件）。也可选择自动创建 README，之后用网页上传替换。
4. 创建后在仓库主页选择 **Add file → Upload files**。
5. 将本目录中的全部文件和文件夹上传。必须包含 `assets` 文件夹、`index.html`、`styles.css`、`script.js`。
6. 点击 **Commit changes**。
7. 使用 `你的GitHub用户名.github.io` 仓库时，主页通常自动由 main 分支根目录发布。如地址未生效，进入 **Settings → Pages**，Source 选择 **Deploy from a branch**，Branch 选择 `main` 与 `/ (root)` 并保存。

## 发布后检查

- 等 1～5 分钟，再访问 `https://你的GitHub用户名.github.io/`。
- 用手机流量和无痕窗口打开，确认无需登录。
- 检查摄影图、小程序截图、筛选和放大浏览功能。
- 如果样式未显示，通常是文件放在了多余的一层目录中；应保证上传之后直接可在仓库根目录看到 `index.html`。

## 公开内容

发布后，姓名、QQ 邮箱、作品图片和小程序功能截图可被公众访问。不要上传任何密码、密钥、真实面试隐私数据或客户保密内容。

未来更新时，可下载当前仓库，将最新网站中的同名文件覆盖后重新上传。
