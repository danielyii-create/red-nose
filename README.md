# 红鼻子相机 Jubilee Red Nose

拍一张相片，每张脸都会戴上小丑红鼻子。相片只在手机里处理，不会上传。

**游戏大厅**：`games/` 文件夹把 27 个游戏放在一页（百人派对一张卡里有 8 个）。要加游戏，打开 `games/index.html` 找「想加游戏，就改这里」。

**三种语言**：大厅和里面的游戏都有华文、马来文、英文，首页右上角可以换（全场大屏幕游戏和木头人在设定里换）。选一次，大厅和每个游戏都会记住。链接后面加 `?lang=ms` 直接开马来文，`?lang=en` 直接开英文。

- 网页上的字：华文旁边的 `data-ms` 是马来文，`data-en` 是英文。
- 程式里的字：`TR('华文','马来文','英文')`，三个一起改。
- 共用的工具是 `kit/lang.js`，不要删掉。

**过年版**：`cny/` 文件夹是「过年变装相机」，用 MediaPipe Face Mesh 找脸（Apache-2.0，见 `cny/face/LICENSE.txt`）。

**木头人抓到你**：`mutouren/` 文件夹是镜头游戏，音乐一停就不准动，谁动了就抓谁。只有一个 `index.html`，画面和歌都不会上传。要改喊的话，打开它找「想改字，就改这里」。

**大嘴吃榴莲**：`dazui/` 文件夹是镜头游戏，张嘴吃好的，闭嘴躲坏的。找脸的工具用 `cny/face/` 里那一份，所以不要删掉 `cny/face`。要改字和难度，打开 `dazui/index.html` 找「想改，就改这里」。

**猜词举额头**：`etou/` 文件夹是全家玩的猜词游戏。手机贴额头，往下点头是猜对，往上抬头是跳过。只有一个 `index.html`，用到 `kit/lang.js`（换语言），要加词，打开它找「词库」，每个词写「华语|马来语|英语」。

**表情模仿王**：`biaoqing/` 文件夹是镜头游戏，一到四个人模仿小丑的表情，看谁最像。照片不会上传。找脸的工具也用 `cny/face/` 里那一份。要改回合、时间和表情，打开 `biaoqing/index.html` 找「想改，就改这里」。

**新的 5 个镜头游戏**：`biexiao/` 憋笑大挑战、`zhayan/` 眨眼对决、`dingqiu/` 鼻子顶气球、`caiquan/` 剪刀石头布、`qieguo/` 空中切水果。后来再加 `paopao/` 吹泡泡。它们共用 `kit/`（开镜头、声音、拍照），`dazui` 和 `biaoqing` 也用到 `kit/zone.js`（站远也找得到脸），所以不要删掉 `kit` 和 `cny/face`。找手的工具在 `kit/hands/`（MediaPipe Hands，Apache-2.0）。要改难度和台词，打开每个游戏的 `index.html` 找「想改，就改这里」。

**三语泡泡**：`sanyu/` 文件夹是教育游戏，听华文、马来文、英文单词，对着镜头挥手（或用手指点）戳破对的泡泡。只有一个 `index.html`，只用到 `kit/lang.js`（换语言）。要加单词和改难度，打开它找「想改，就改这里」。

**声音和全身游戏**：`jianjiao/` 百人尖叫大比拼（麦克风，两队比大声，只有一个 `index.html`，只用到 `kit/lang.js`）、`penhuo/` 喷火小丑 Jubi（镜头加麦克风）、`duoshan/` 全身闪躲（镜头）。后面两个用 `kit/`。找身体的工具在 `kit/pose/`（MediaPipe Pose，Apache-2.0），不要删掉。要改难度，打开每个游戏的 `index.html` 找「想改，就改这里」。

**声控布偶**：`buou/` 文件夹是表演用的布偶。你说话，布偶就张嘴；也可以用手指在屏幕上控制。有 Jubi、小丑、小怪兽、兔子和 9 种表情。只有一个 `index.html`，只用到 `kit/lang.js`（换语言），声音不会录音也不会上传。

**甩蛋糕砸 Jubi**：`dangao/` 文件夹。电脑当大屏幕，手机扫 QR code 加入，挥手机就丢蛋糕；也可以一个人玩。用到 `kit/lang.js`（换语言）和根目录的 `jubi.png`。要改时间、分数和手感，打开 `dangao/index.html` 找「想调手感，就改这里」。手机和大屏幕的连线在 `dangao/net.js`，用 [PeerJS](https://peerjs.com)（MIT，见 `dangao/LICENSE-peerjs.txt`）和它的免费公共服务器，只传名字、瞄准和丢的力度；QR code 用 qrcode-generator（MIT）。

**端蛋糕大战**：`duandangao/` 文件夹（试玩版，还没放进游戏大厅）。只用手机玩，不用大屏幕：一架手机开房间，其他人扫 QR code 加入，手机平放在手掌上当蛋糕，最后还端着的人赢。用到 `kit/lang.js`、根目录的 `jubi.png`，还有 `dangao/` 里的 `peerjs.min.js` 和 `qrcode.js`，所以不要删掉 `dangao`。要改难度和口令，打开 `duandangao/index.html` 找「想调手感，就改这里」和「Jubi 的口令」。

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
