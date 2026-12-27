# Koala's Office

薛小璐（Fiona）的个人作品集网站。纯静态网页，不用安装依赖，也不用构建。字体、图片和三维库都在文件夹里，打开时不依赖任何外部网站。

## 部署到 GitHub Pages

1. 把这个文件夹**里面**的所有内容放到仓库最外层，`index.html` 必须在最外层。
2. 提交并推送到 `main` 分支。
3. 第一次部署时，打开仓库的 Settings → Pages，Source 选 Deploy from a branch，分支选 `main`，目录选 `/ (root)`，点 Save。
4. 等一两分钟，网址是 `https://你的用户名.github.io/仓库名/`。

仓库是公开的话，里面的电话、邮箱、照片和工作截图任何人都能看到。

## 从第六版升级

`paint/planet.webp` 不再使用，可以删掉。

## 从第四版升级（第五版以后可以跳过）

这几个文件不再使用，可以删掉：

- `fonts/wkMedium.woff2`、`fonts/wkRegular.woff2`、`fonts/patrick.woff2`
- `fonts/licenses/OFL-lxgwwenkailite.txt`、`fonts/licenses/OFL-patrickhand.txt`

## 补上公众号的转发数和评论数

打开 `content.js`，找到 `ARTICLES`。每篇文章都有 `shares:null`（转发）和 `comments:null`（评论）。把 `null` 换成真实数字，例如 `shares:12`，页面上就会显示。没填的不会显示。

## 改文字和图片

- 项目、文章、个人信息、联系方式：改 `content.js`，`zh` 是中文，`en` 是英文。
- 首页介绍和各部分标题：改 `index.html`，中文写在同一个标签的 `data-zh` 里。
- 看板上的位置、大小、角度和图钉：改 `content.js` 里的 `PINS`、`SCRAPS` 和 `THREADS`。
- “关于我”里转动的照片：改 `content.js` 里的 `RING`，按顺序写文件名。
- 图片放在 `photos/`。

`fonts/` 里的字体只包含现在用到的字。以后加了新字，页面照样能显示，只是那几个字会用电脑自带的字体。

## 本地预览

不要直接双击 `index.html`，看板上的照片会显示不出来。在这个文件夹里运行：

```
python3 -m http.server 8000
```

然后打开 `http://localhost:8000`。

## 文件

| 文件 | 作用 |
| --- | --- |
| `index.html` | 页面结构和固定文字 |
| `style.css` | 样式 |
| `content.js` | 项目、文章、个人信息、看板布置 |
| `main.js` | 语言切换、列表、项目详情 |
| `scene.js` | 星空、办公室、看板和互动 |
| `ring.js` | “关于我”里的月亮、星系和绕着它转的照片 |
| `music.js` | 唱片机的音乐，为这个网站写的原创小曲，由浏览器直接演奏 |
| `paint/` | 手绘图层 |
| `photos/` | 照片和截图 |
| `fonts/` | 字体（均为 SIL OFL 开源许可，见 `fonts/licenses/`） |
| `vendor/` | three.js 0.160.0（MIT 许可） |
