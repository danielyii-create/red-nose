# 红鼻子相机 Jubilee Red Nose

拍一张相片，每张脸都会戴上小丑红鼻子。相片只在手机里处理，不会上传。

**游戏大厅**：`games/` 文件夹把 26 个游戏放在一页（百人派对一张卡里有 8 个）。要加游戏，打开 `games/index.html` 找「想加游戏，就改这里」。

**过年版**：`cny/` 文件夹是「过年变装相机」，用 MediaPipe Face Mesh 找脸（Apache-2.0，见 `cny/face/LICENSE.txt`）。

**木头人抓到你**：`mutouren/` 文件夹是镜头游戏，音乐一停就不准动，谁动了就抓谁。只有一个 `index.html`，画面和歌都不会上传。要改喊的话，打开它找「想改字，就改这里」。

**大嘴吃榴莲**：`dazui/` 文件夹是镜头游戏，张嘴吃好的，闭嘴躲坏的。找脸的工具用 `cny/face/` 里那一份，所以不要删掉 `cny/face`。要改字和难度，打开 `dazui/index.html` 找「想改，就改这里」。

**猜词举额头**：`etou/` 文件夹是全家玩的猜词游戏。手机贴额头，往下点头是猜对，往上抬头是跳过。只有一个 `index.html`，要加词，打开它找「词库」。

**表情模仿王**：`biaoqing/` 文件夹是镜头游戏，一到四个人模仿小丑的表情，看谁最像。照片不会上传。找脸的工具也用 `cny/face/` 里那一份。要改回合、时间和表情，打开 `biaoqing/index.html` 找「想改，就改这里」。

**新的 5 个镜头游戏**：`biexiao/` 憋笑大挑战、`zhayan/` 眨眼对决、`dingqiu/` 鼻子顶气球、`caiquan/` 剪刀石头布、`qieguo/` 空中切水果。后来再加 `paopao/` 吹泡泡。它们共用 `kit/`（开镜头、声音、拍照），`dazui` 和 `biaoqing` 也用到 `kit/zone.js`（站远也找得到脸），所以不要删掉 `kit` 和 `cny/face`。找手的工具在 `kit/hands/`（MediaPipe Hands，Apache-2.0）。要改难度和台词，打开每个游戏的 `index.html` 找「想改，就改这里」。

**三语泡泡**：`sanyu/` 文件夹是教育游戏，听华文、马来文、英文单词，对着镜头挥手（或用手指点）戳破对的泡泡。只有一个 `index.html`，不需要 `kit`。要加单词和改难度，打开它找「想改，就改这里」。

**声音和全身游戏**：`jianjiao/` 百人尖叫大比拼（麦克风，两队比大声，只有一个 `index.html`，不需要 `kit`）、`penhuo/` 喷火小丑 Jubi（镜头加麦克风）、`duoshan/` 全身闪躲（镜头）。后面两个用 `kit/`。找身体的工具在 `kit/pose/`（MediaPipe Pose，Apache-2.0），不要删掉。要改难度，打开每个游戏的 `index.html` 找「想改，就改这里」。

**声控布偶**：`buou/` 文件夹是表演用的布偶。你说话，布偶就张嘴；也可以用手指在屏幕上控制。有 Jubi、小丑、小怪兽、兔子和 9 种表情。只有一个 `index.html`，不需要 `kit`，声音不会录音也不会上传。

**幼儿园合作提案**：`tadika/` 文件夹是给园长看的介绍网页，华文和马来文可以切换（链接后面加 `#ms` 直接开马来文）。要改字，打开 `tadika/index.html`，两种语言都要改。

**全场大屏幕游戏**：电脑接投影，镜头对着大家玩，最多大约 100 人。不认人，只看哪里在动，画面不会上传。每个文件夹只有一个 `index.html`，不需要 `kit`。要改字和手感，打开它找「想改字，就改这里」和「想调手感，就改这里」。

- `paidui/` 百人派对：8 个游戏（推红鼻子、人浪、擦大图、蛋糕大战、赛跑、颜料占地盘、走位问答、镜头抽奖）
- `bahe/` 左右大拔河
- `bairen/` 百人木头人

**相机的文件**：

- `index.html`：页面和外观
- `nose.js`：拍照、找脸、相框、三种语言的文字
- `shapes.js`：立体红鼻子
- `brand.js`：logo 和 WhatsApp QR code
- `human.js`、`models.js`：人脸识别（[Human](https://github.com/vladmandic/human)，MIT 授权，见 `LICENSE-human.txt`）
