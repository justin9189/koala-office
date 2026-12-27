# Koala's Office

星空办公室作品集网站。纯静态网页，不需要安装依赖，也不需要构建。

## 部署到 GitHub Pages

1. 在 GitHub 新建一个仓库，例如 `koalas-office`。免费账号要选 Public，Pages 才能用。
2. 点 Add file → Upload files，把这个文件夹**里面**的所有内容拖进去（包括 `vendor` 和 `photos` 文件夹），然后 Commit changes。`index.html` 必须在仓库最外层。
3. 打开 Settings → Pages，Source 选 Deploy from a branch，分支选 `main`，目录选 `/ (root)`，点 Save。
4. 等一两分钟，网址是 `https://你的用户名.github.io/koalas-office/`。

## 更新已经部署的网站

用新文件覆盖仓库里的同名文件，加上新的 `photos` 文件夹，然后提交。如果你已经改过 `content.js` 或 `index.html`，先备份自己的内容，再合并进新版。

## 修改内容

- 项目、个人信息、职业规划、联系方式：改 `content.js`，每一项都有英文 `en` 和中文 `zh`。
- 名字、首页介绍：改 `index.html`，中文写在同一个标签的 `data-zh` 里。
- 图片：放进 `photos/`，在 `content.js` 对应项目的 `shots` 里写文件名和说明。
- 代码链接（可选）：在对应项目里加 `code:"https://github.com/..."`。
- 每个项目的 `id` 对应 `models.js` 里的同名 3D 模型，不要单独改。

## 文件

| 文件 | 作用 |
| --- | --- |
| `index.html` | 页面结构和固定文字 |
| `style.css` | 样式 |
| `content.js` | 项目和个人信息 |
| `main.js` | 语言切换、列表、项目详情 |
| `models.js` | 3D 模型 |
| `scene.js` | 星空、办公室、镜头动画 |
| `photos/` | 图片 |
| `vendor/` | three.js 0.160.0（MIT 许可） |

## 字体

手写字体从 Google Fonts 和 jsDelivr 加载：Nothing You Could Do、Monsieur La Doulaise（英文），Zhi Mang Xing（中文标题），霞鹜文楷 Lite（正文）。加载不到时会用系统楷体代替。字体在 `style.css` 最上面的 `--sign`、`--d`、`--b` 里改。
