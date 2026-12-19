# 中国民族民间音乐概论 · 沉浸式 3D 展厅

> Provincial First-Class Course · Immersive 3D Exhibition Hall

省一流课程《中国民族民间音乐概论》的线上展厅：用 Three.js 搭一个可以在浏览器里"走进去"的弧形展厅，五个板块各占一面展板，配虚拟讲解员与音频讲解，用于课程验收演示与课堂导入。

![桌面端预览](docs/preview-desktop.png)

## 它现在能做什么

- **五个展区**：民歌 / 民间歌舞音乐 / 戏曲音乐 / 说唱音乐 / 民间器乐，沿 92° 弧线排布，全部正对展厅中心。
- **预设机位漫游**：点底部单元按钮，镜头沿缓动曲线飞到对应展区，不做自由行走（这是为了 5 天工期做的取舍，观感接近成品展厅）。
- **虚拟讲解员**：每个展区站一个低多边形人物，带待机呼吸、轻微转头动作，不依赖任何外部模型文件。
- **讲解卡与音频**：点展板打开右下角讲解卡，含四条知识点与讲解词；音频按 `public/audio/<unitId>.mp3` 约定加载，缺文件时自动回落到字幕，不报错、不卡死。
- **移动端竖屏适配**：底部单排单元条，卡片改为底部抽屉，打开时镜头自动上移，让展板让出下半屏。
- **零外部资源**：展板、地板、墙面、印章全部用 Canvas 程序化生成，首屏不需要等任何图片下载。
- **深链**：`?unit=3` 直接进入戏曲音乐单元，方便按单元发链接给老师或评审。

![移动端预览](docs/preview-mobile.png)


## 站点结构（2026-12 增补）

展厅之外，仓库现在是一个四页的课程站点，内容全部来自陈华丽老师两门课的课件与公开资料，不是自撰：

| 页面 | 路径 | 内容 |
| --- | --- | --- |
| 3D 展厅 | `index.html` | 五个板块漫游、讲解卡（原展厅） |
| 课程讲义 | `learn.html` | 《中国民族民间音乐概论》8 讲 +《中国音乐史》32 讲，课件逐页正文，可搜、可深链 `#/lishi/9` |
| 听辨训练 | `listen.html` | 课程自带的 A/B 两组 20 段音响，盲听后揭晓体裁、乐种与听辨要点 |
| 资料库 | `library.html` | 1182 个音乐类非遗项目正文（约 91 万字）+ 58 篇调研/访谈/学术长文，全文检索 |

### 数据从哪来

`public/data/` 是构建期生成的静态数据，源头是两门课的原始材料：

```
课件 PPT（40 个 .ppt）
  → PowerPoint 逐页抽出文字 .txt
  → build_data.py 归并成 courses/*.json（按讲次排序、去掉封面页）
听辨音频（20 段 mp3/wav）
  → ffmpeg 转 96k 单声道 → audio/A01..B10.mp3
公开资料（中国非物质文化遗产网、中国艺术研究院）
  → 项目正文 md → library.json / articles.json
```

教材 PDF（周青青、伍国栋、马工程《中国音乐史》等）是扫描件、无文字层，只作为阅读资料留在本地，不参与站点构建。

## 本地运行

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # 产物在 dist/
npm run preview    # 本地预览打包结果
```

环境要求：Node 18+。打包产物是纯静态文件，不需要任何后端。

## 部署（1 核 1G 静态服务器够用）

```bash
# 在本地构建，把 dist/ 传上去即可
npm run build
rsync -avz --delete dist/ user@your-server:/var/www/music-hall/
```

nginx 参考配置见 [`deploy/nginx.conf.example`](deploy/nginx.conf.example)，要点：

- 静态资源带 hash，`Cache-Control: immutable` 一年
- 开启 brotli / gzip 与 HTTP/2
- 首屏关键文件短缓存，其余长缓存

一键部署脚本见 [`deploy/deploy.sh`](deploy/deploy.sh)。

> 注意：服务器在境外时不需要 ICP 备案；若学校硬性要求备案域名，需要用学校已有备案域名开二级域名挂过来。

## 目录结构

```
src/
  main.js                 渲染器、交互拾取、深链
  data/units.js           五大板块内容（知识点 + 讲解词）
  scene/hall.js           展厅几何、展区布局、灯光
  scene/avatar.js         低多边形虚拟讲解员
  scene/cameraRig.js      机位、缓动飞行、拖动环视
  scene/textures.js       Canvas 程序化贴图（展板 / 地板 / 墙面 / 印章）
  ui/ui.js                导航、讲解卡、提示、加载
  ui/audio.js             讲解音频控制器
public/audio/             讲解 MP3（按单元 id 命名）
deploy/                   nginx 配置与部署脚本
```

## 讲解音频怎么接

1. 用自有音色（GPT-SoVITS 等）预生成五段 60–90 秒讲解，导出 64 kbps 单声道 MP3。
2. 命名与 `src/data/units.js` 的 `id` 一致：

```
public/audio/folk-song.mp3
public/audio/dance-music.mp3
public/audio/xiqu-music.mp3
public/audio/shuochang-music.mp3
public/audio/instrumental-music.mp3
```

3. 服务器上不要跑实时 TTS 或本地大模型，1 核 1G 扛不住；预生成静态文件反而更稳。

## 后续可加（不阻塞交付）

- 换 glTF 虚拟人（ReadyPlayerMe / Mixamo）替换程序化人物
- 单元内二级热点：点展板某条知识点，切到更细的分镜
- 自由行走模式（WASD + 碰撞），需要额外的调参时间
- 播放量 / 停留时长埋点，用于课程验收材料

## 内容说明

展板文案与讲解词按《中国民族民间音乐概论》五大板块整理，用于教学演示；正式上线前建议由任课教师审定一遍表述。
