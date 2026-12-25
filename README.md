# Keafmd

中文 Hexo 主题，使用 EJS、CSS 和原生 JavaScript，包含自定义封面、文章归档、项目列表、深色模式和本地搜索。

## 安装

在 Hexo 根目录执行 `git clone https://github.com/Keafmd/hexo-theme-keafmd.git themes/keafmd`，安装 hexo-renderer-ejs 和 hexo-generator-search。在站点 _config.yml 中设置：

```yaml
theme: keafmd
search:
  path: search.json
  field: post
  content: true
```

在站点 _config.keafmd.yml 配置 name、intro、avatar、github 和 projects。每个项目提供 name、text、url、tech。导航使用 archives、projects、photo、link、author，另支持 tags、categories、photo、reading、reprinted。除归档外需在 source 下建立对应页面。使用站点的 Hexo 命令构建预览。

在站点 `_config.keafmd.yml` 设置 `icp` 可在全站页脚左侧显示备案号并链接到工信部备案系统。

站点配置 `cover` 指定首页全宽封面图路径，标题与副标题来自 Hexo 的 title 和 subtitle。

在站点主题配置中填写 wechat.name 和 wechat.image，可在导航和关于页显示公众号。相册正文使用每段一张图片的 Markdown 写法。

## 文章页

`scripts/reading.js` 在构建时整理旧文章标题和高亮，按每分钟 300 个汉字或 160 个英文单词估算阅读时间（含代码），按共同标签和分类推荐最多 3 篇文章。无匹配时保留上下篇导航。

`source/reading.js` 提供进度条、目录定位、图片预览和复制操作。剪贴板写入需要 HTTPS 或本地开发环境，失败时会选中内容供手动复制。

## 工具箱

在站点配置 tools 列表后，顶部导航显示「工具」。创建 `source/tools/index.md`，指定 `layout: toolbox` 和页面标题。每项配置 name、title、category、description、note 和 path。使用独立网页时可在站点配置中将 `tools/*/**` 加入 skip_render。
