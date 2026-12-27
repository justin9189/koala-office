# Koala's Office

星空办公室作品集网站。纯静态网页，不需要安装依赖，也不需要构建。

## 部署到 GitHub Pages

1. 在 GitHub 新建一个仓库，例如 `koalas-office`。免费账号要选 Public，Pages 才能用。
2. 点 Add file → Upload files，把这个文件夹**里面**的所有内容拖进去（包括 `vendor` 文件夹），然后 Commit changes。`index.html` 必须在仓库最外层。
3. 打开 Settings → Pages，Source 选 Deploy from a branch，分支选 `main`，目录选 `/ (root)`，点 Save。
4. 等一两分钟，网址是 `https://你的用户名.github.io/koalas-office/`。

## 换成真实内容

- 项目、学历、联系方式：改 `content.js`。
- 名字、首页介绍、关于我：改 `index.html`。中文写在同一个标签的 `data-zh` 里。
- 项目照片：新建 `photos` 文件夹放图片，在 `content.js` 对应项目里加 `photo:"photos/board.jpg"`。
- 代码链接：在对应项目里加 `code:"https://github.com/..."`。
- 换成真实项目后，把该项目的 `sample:true` 改成 `sample:false`，“示例项目”标记就会消失。

现在的项目、代码和介绍都是示例，正式给面试官看之前请先替换。

## 文件

| 文件 | 作用 |
| --- | --- |
| `index.html` | 页面结构和固定文字 |
| `style.css` | 样式 |
| `content.js` | 项目和个人信息 |
| `main.js` | 语言切换、列表、项目详情 |
| `models.js` | 3D 模型 |
| `scene.js` | 星空、办公室、镜头动画 |
| `vendor/` | three.js 0.160.0（MIT 许可） |
