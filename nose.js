{
const $ = i => document.getElementById(i);
const view = $('view'), g = view.getContext('2d');
let last = ['hello'];
const say = (k, n) => { last = [k, n]; $('msg').textContent = tr(k).replace('#', n ?? ''); };

/* ---------- 0. 三种语言 ---------- */
const TEXT = {
  zh: { title: '红鼻子相机', other: '拍别人', selfie: '自拍', pick: '选相片', open: '边看边拍', flip: '换镜头', close: '关镜头', plain: '普通', bday: '生日会', school: '学校表演', round: '圆', small: '小', point: '尖', glitter: '闪', size: '鼻子大小', again: '重拍', save: '保存 / 分享', share: '分享相片', back: '返回',
    hello: '拍一张，每张脸都会戴上红鼻子。', opening: '正在打开镜头…', ready: '正在准备红鼻子，第一次要等几秒…', look: '看着镜头，按红色圆钮拍照。', nocam: '这里打不开镜头，请按「拍别人」或「自拍」。', noai: '人脸识别没有启动，请换 Chrome 或 Safari 再试。', cut: '识别中断了，请再打开镜头。',
    finding: '正在找脸… #%', found: '戴好了 # 个。拖动可移位，点空白处加一个，点鼻子可拿掉。', none: '没找到脸。点一下相片里的鼻子，就能自己戴上。', manual: '自动识别没有启动。点一下相片里的鼻子，就能自己戴上。', bad: '这张相片打不开，请换一张 JPG 或 PNG。',
    wplain: '文字', wbday: '孩子名字', wschool: '学校名称', pplain: '可不填', saved: '相片已保存。', send: '要分享：打开相簿，选这张相片，按「分享」发去 WhatsApp、Facebook 或 TikTok。', hold: '长按相片，选「保存图片」。', ask: '想请小丑 Jubi 来你的生日会？', wa: '点这里或扫码 WhatsApp 预约',
    happy: '生日快乐', show: '欢乐表演日', strip: 'WhatsApp 预约', hi: '你好，我想预约小丑 Jubi 的生日会表演。' },
  en: { title: 'Red Nose Camera', other: 'Take photo', selfie: 'Selfie', pick: 'Choose photo', open: 'Live camera', flip: 'Flip', close: 'Close', plain: 'Plain', bday: 'Birthday', school: 'School', round: 'Round', small: 'Small', point: 'Pointy', glitter: 'Glitter', size: 'Nose size', again: 'New photo', save: 'Save / Share', share: 'Share photo', back: 'Back',
    hello: 'Take a photo and every face gets a red nose.', opening: 'Opening the camera…', ready: 'Getting the noses ready. The first time takes a few seconds…', look: 'Look at the camera and press the red button.', nocam: 'The live camera is not available here. Use "Take photo" or "Selfie".', noai: 'Face finding did not start. Please try Chrome or Safari.', cut: 'Face finding stopped. Please open the camera again.',
    finding: 'Finding faces… #%', found: 'Noses on: #. Drag to move, tap a space to add, tap a nose to remove.', none: 'No face found. Tap the nose in the photo to add one.', manual: 'Face finding did not start. Tap the nose in the photo to add one.', bad: 'This photo cannot be opened. Please choose a JPG or PNG.',
    wplain: 'Text', wbday: 'Child’s name', wschool: 'School name', pplain: 'Optional', saved: 'Photo saved.', send: 'To share: open your gallery, pick this photo and tap Share to send it to WhatsApp, Facebook or TikTok.', hold: 'Press and hold the photo, then save the image.', ask: 'Want Clown Jubi at your birthday party?', wa: 'Tap or scan to book on WhatsApp',
    happy: 'Happy Birthday', show: 'Fun Show Day', strip: 'Book on WhatsApp', hi: 'Hi, I would like to book Clown Jubi for a birthday party.' },
  ms: { title: 'Kamera Hidung Merah', other: 'Ambil gambar', selfie: 'Swafoto', pick: 'Pilih gambar', open: 'Kamera langsung', flip: 'Tukar', close: 'Tutup', plain: 'Biasa', bday: 'Hari jadi', school: 'Sekolah', round: 'Bulat', small: 'Kecil', point: 'Tajam', glitter: 'Kilat', size: 'Saiz hidung', again: 'Gambar baru', save: 'Simpan / Kongsi', share: 'Kongsi gambar', back: 'Kembali',
    hello: 'Ambil gambar, setiap muka akan dapat hidung merah.', opening: 'Membuka kamera…', ready: 'Menyediakan hidung merah. Kali pertama ambil masa beberapa saat…', look: 'Pandang kamera dan tekan butang merah.', nocam: 'Kamera langsung tidak boleh dibuka di sini. Guna "Ambil gambar" atau "Swafoto".', noai: 'Pengesanan muka tidak dapat dimulakan. Cuba Chrome atau Safari.', cut: 'Pengesanan muka terhenti. Sila buka kamera semula.',
    finding: 'Mencari muka… #%', found: 'Hidung dipasang: #. Seret untuk alih, tekan ruang kosong untuk tambah, tekan hidung untuk buang.', none: 'Tiada muka dijumpai. Tekan pada hidung dalam gambar untuk tambah.', manual: 'Pengesanan muka tidak dapat dimulakan. Tekan pada hidung dalam gambar untuk tambah.', bad: 'Gambar ini tidak boleh dibuka. Sila pilih JPG atau PNG.',
    wplain: 'Teks', wbday: 'Nama anak', wschool: 'Nama sekolah', pplain: 'Tidak wajib', saved: 'Gambar disimpan.', send: 'Untuk kongsi: buka galeri, pilih gambar ini dan tekan Kongsi untuk hantar ke WhatsApp, Facebook atau TikTok.', hold: 'Tekan lama pada gambar, kemudian simpan.', ask: 'Mahu Clown Jubi ke majlis hari jadi anda?', wa: 'Tekan atau imbas untuk tempah di WhatsApp',
    happy: 'Selamat Hari Jadi', show: 'Hari Persembahan Ceria', strip: 'Tempah di WhatsApp', hi: 'Hai, saya ingin menempah Clown Jubi untuk majlis hari jadi.' }
};
let lang = 'zh', frameName = 'plain';
const tr = k => TEXT[lang][k];
function words() {
  document.documentElement.lang = lang;
  for (const e of document.querySelectorAll('[data-t]')) e.textContent = tr(e.dataset.t);
  for (const [id, v] of [['lang', lang], ['frame', frameName]]) for (const b of $(id).children) b.setAttribute('aria-pressed', b.dataset.v === v);
  $('wl').textContent = tr('w' + frameName); $('words').placeholder = tr('pplain'); $('date').hidden = frameName !== 'bday';
  $('book').href = 'https://wa.me/60163234624?text=' + encodeURIComponent(tr('hi')); say(...last);
}
const newCanvas = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });

/* ---------- 1. 人脸识别 ---------- */
// 模型放在 models.js 里，这里让识别库直接从内存读，不用上网。
const realFetch = window.fetch.bind(window), HOST = 'https://nose.model/';
window.fetch = (url, init) => {
  const u = String(url.url || url);
  if (!u.startsWith(HOST)) return realFetch(url, init);
  const name = u.slice(HOST.length), s = atob(window.NOSE_MODELS[name]);
  const bytes = Uint8Array.from(s, c => c.charCodeAt(0));
  return Promise.resolve(new Response(bytes, { headers: { 'Content-Type': name.endsWith('json') ? 'application/json' : 'application/octet-stream' } }));
};
const off = { enabled: false };
let human, loading;
function load() {
  return loading ||= (async () => {
    human = new Human.Human({
      backend: 'webgl', modelBasePath: HOST, cacheModels: false, debug: false, warmup: 'none', cacheSensitivity: 0,
      filter: off, gesture: off, body: off, hand: off, object: off, segmentation: off,
      face: { enabled: true, detector: { modelPath: 'blazeface.json', maxDetected: 10, minConfidence: 0.3, rotation: true, skipFrames: 0, skipTime: 0 },
        mesh: { enabled: true, modelPath: 'facemesh.json' }, attention: off, iris: off, description: off, emotion: off, antispoof: off, liveness: off, gear: off }
    });
    await human.load();
  })().catch(e => { loading = null; throw e; });
}

// 从 468 个脸部点算出鼻子的位置和大小
function noseOf(m) {
  const d = (a, b) => Math.hypot(m[a][0] - m[b][0], m[a][1] - m[b][1], m[a][2] - m[b][2]);
  const flat = (a, b) => Math.hypot(m[a][0] - m[b][0], m[a][1] - m[b][1]);
  const head = Math.max(flat(33, 263), flat(10, 152) * 0.7, Math.min(d(33, 263), flat(10, 152) * 0.8));
  const tip = m[4], mid = [(m[129][0] + m[358][0]) / 2, (m[129][1] + m[358][1]) / 2];
  const r = head * 0.235;
  const sub = (a, b) => [0, 1, 2].map(i => m[a][i] - m[b][i]), X = Nose3D.unit?.(sub(263, 33)) || [1, 0, 0], Y = Nose3D.unit?.(sub(152, 10)) || [0, 1, 0];
  // 脸朝哪里：左右眼的方向和额头到下巴的方向相乘
  const c = [X[1] * Y[2] - X[2] * Y[1], X[2] * Y[0] - X[0] * Y[2], X[0] * Y[1] - X[1] * Y[0]];
  const f = Nose3D.unit?.([-c[0], c[1], Math.abs(c[2])]), u = [-Y[0], Y[1], Y[2]];
  // 脸转向哪边，鼻子就往哪边凸出一点
  return { f, u, x: tip[0] + (tip[0] - mid[0]) * 0.12, y: tip[1] + (tip[1] - mid[1]) * 0.12, r,
    cheeks: [m[50].slice(0, 2), m[280].slice(0, 2)], up: [(m[10][0] - m[152][0]) / head, (m[10][1] - m[152][1]) / head] };
}
async function find(c) {
  const res = await human.detect(c);
  if (res.error) throw Error(res.error);
  return res.face.filter(f => f.mesh?.length >= 468).map(f => ({ ...noseOf(f.mesh), score: Math.min(f.faceScore || f.score, f.score) })).filter(n => n.score > .5);
}
// 合照里的脸比较小：整张找一次，再分块放大找
async function findAll(c, progress) {
  const all = await find(c), W = c.width, H = c.height;
  const add = n => all.push(n);
  const biggest = Math.max(0, ...all.map(n => n.r));
  if (biggest < Math.min(W, H) * 0.07) {
    const s = Math.round(Math.min(W, H) * 0.6), steps = L => { const k = Math.ceil((L - s) / (s * 0.6)) + 1; return [...Array(k)].map((_, i) => Math.round((L - s) * i / Math.max(1, k - 1))); };
    const ys = steps(H), xs = steps(W); let done = 1;
    for (const y of ys) for (const x of xs) {
      progress(Math.round(100 * done++ / (ys.length * xs.length + 1))); await new Promise(r => setTimeout(r, 0));
      const t = newCanvas(s, s); t.getContext('2d').drawImage(c, x, y, s, s, 0, 0, s, s);
      for (const n of await find(t)) {
        if (Math.min(n.x, n.y, s - n.x, s - n.y) < n.r * 2) continue;   // 被切到一半的脸，留给下一块
        n.x += x; n.y += y; n.cheeks.forEach(p => { p[0] += x; p[1] += y; }); add(n);
      }
    }
  }
  // 同一张脸找到两次时，只留把握最高的
  const good = [];
  for (const n of all.sort((a, b) => b.score - a.score)) if (!good.some(o => Math.hypot(o.x - n.x, o.y - n.y) < Math.max(o.r, n.r) * 2.5)) good.push(n);
  return good;
}

/* ---------- 2. 画立体红鼻子 ---------- */
// 量两边脸颊的亮度，让鼻子的光线跟相片一致
function light(ctx, n) {
  const lum = ([x, y]) => {
    const s = Math.max(2, Math.round(n.r * 0.3)), W = ctx.canvas.width, H = ctx.canvas.height;
    const px = ctx.getImageData(Math.min(W - s, Math.max(0, Math.round(x - s / 2))), Math.min(H - s, Math.max(0, Math.round(y - s / 2))), s, s).data;
    let t = 0; for (let i = 0; i < px.length; i += 4) t += px[i] * .3 + px[i + 1] * .59 + px[i + 2] * .11;
    return t / (px.length / 4) / 255;
  };
  const a = lum(n.cheeks[0]), b = lum(n.cheeks[1]);
  n.side = Math.max(-1, Math.min(1, (b - a) * 3)) * Math.sign(n.cheeks[1][0] - n.cheeks[0][0] || 1);
  n.lum = Math.max(0.45, Math.min(1.05, 0.5 + Math.max(a, b) * 0.85));
}
const shape = 'small';   // 只用小红鼻子
function drawNose(ctx, n, k = 1, kind = shape) {
  if (Nose3D.draw?.(ctx, n, k, kind)) return;
  if (kind === 'small') k *= .64;   // 手机不支持 3D 时，用下面的平面画法
  const { x, y } = n, r = n.r * k, side = n.side ?? -0.4, L = n.lum ?? 1;
  const rgb = (R, G, B, a = 1) => `rgba(${[R, G, B].map(v => Math.min(255, Math.round(v * L))).join()},${a})`;
  const ball = (cx, cy, rad, stops, r0 = 0) => {
    const q = ctx.createRadialGradient(cx, cy, r0, cx, cy, rad); stops.forEach(([p, c]) => q.addColorStop(p, c)); ctx.fillStyle = q;
  };
  const lx = x + side * r * 0.42, ly = y - r * 0.42;
  ctx.save();
  // 落在脸上的影子
  ctx.save(); ctx.translate(x - side * r * 0.2, y + r * 0.3); ctx.scale(1, 0.95);
  ball(0, 0, r * 1.22, [[0, 'rgba(45,8,4,.6)'], [.7, 'rgba(45,8,4,.42)'], [1, 'rgba(45,8,4,0)']]);
  ctx.beginPath(); ctx.arc(0, 0, r * 1.22, 0, 7); ctx.fill(); ctx.restore();
  // 球体
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.clip();
  ball(lx, ly, r * 1.75, [[0, rgb(255, 74, 62)], [.3, rgb(232, 24, 28)], [.62, rgb(186, 8, 18)], [.88, rgb(112, 2, 12)], [1, rgb(74, 0, 8)]]);
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  // 下缘反光
  ball(x, y - r * 0.12, r * 1.13, [[0, 'rgba(255,120,90,0)'], [.86, 'rgba(255,120,90,0)'], [1, rgb(255, 130, 100, .38)]]);
  ctx.fillRect(x - r, y, r * 2, r);
  // 高光
  ctx.save(); ctx.translate(lx, ly); ctx.rotate(side * 0.75); ctx.scale(1, 0.66);
  ball(0, 0, r * 0.4, [[0, rgb(255, 255, 255, .95)], [.35, rgb(255, 240, 235, .7)], [1, 'rgba(255,200,190,0)']]);
  ctx.beginPath(); ctx.arc(0, 0, r * 0.4, 0, 7); ctx.fill(); ctx.restore();
  ctx.restore();
}

/* ---------- 3. 画面状态 ---------- */
let mode = 'home', stream = null, facing = 'user', noses = [], photo = null, busy = false;
const video = Object.assign(document.createElement('video'), { muted: true, playsInline: true });
video.setAttribute('playsinline', '');
function show(m) { mode = m; for (const i of ['home', 'live', 'edit']) $(i).hidden = i !== m;  view.classList.toggle('edit', m === 'edit'); document.body.classList.toggle('editing', m === 'edit'); }

function poster() {   // 开始画面：舞台灯下的一颗红鼻子
  view.width = view.height = 900; g.clearRect(0, 0, 900, 900);
  const pool = (y, rx, ry, c0, c1) => { g.save(); g.translate(450, y); g.scale(1, ry / rx); const q = g.createRadialGradient(0, 0, 0, 0, 0, rx); q.addColorStop(0, c0); q.addColorStop(1, c1); g.fillStyle = q; g.beginPath(); g.arc(0, 0, rx, 0, 7); g.fill(); g.restore(); };
  pool(770, 440, 88, 'rgba(255,232,196,.55)', 'rgba(255,232,196,0)');   // 地上的灯光
  pool(776, 270, 40, 'rgba(2,10,12,.9)', 'rgba(2,10,12,0)');            // 球的影子
  const [r, down] = { round: [270, 1], small: [300, .64], point: [205, .9], glitter: [270, 1] }[shape];
  const n = { x: 450, y: 768 - r * down, r, side: -.7, lum: 1.06, f: [0, 0, 1], u: [0, 1, 0], bare: true };
  drawNose(g, n, 1, shape);
}
/* logo、QR code 和相框 */
const word = new Path2D(BRAND.word), small = new Path2D(BRAND.small);
function drawLogo(ctx, x, y, h, ink = '#2a1210') {
  const k = h / BRAND.H, [bx, by, r] = BRAND.ball;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = ink; ctx.fill(word); ctx.fillStyle = '#d9141c'; ctx.fill(small);
  const q = ctx.createRadialGradient(bx - 14, by - 18, 0, bx - 14, by - 18, r * 1.7); [[0, '#ff5a4c'], [.32, '#e8181c'], [.68, '#ba0812'], [1, '#78020c']].forEach(c => q.addColorStop(...c));
  ctx.fillStyle = q; ctx.beginPath(); ctx.arc(bx, by, r, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.beginPath(); ctx.ellipse(bx - 15, by - 18, 14, 9, -.6, 0, 7); ctx.fill(); ctx.restore();
}
function drawQR(ctx, x, y, size) {
  const n = BRAND.qr.length, m = Math.floor(size / (n + 8)), o = Math.round((size - m * n) / 2);
  x = Math.round(x); y = Math.round(y); ctx.fillStyle = '#fff'; ctx.fillRect(x, y, size, size); ctx.fillStyle = '#000';
  BRAND.qr.forEach((row, j) => [...row].forEach((c, i) => c === '1' && ctx.fillRect(x + o + i * m, y + o + j * m, m, m)));
}
const FACE = '"Fredoka","ZCOOL KuaiLe","PingFang SC","Noto Sans SC",sans-serif';
function fit(ctx, t, x, y, size, max, weight = 600) {
  ctx.font = `${weight} ${size}px ${FACE}`; const w = ctx.measureText(t).width; if (w > max) ctx.font = `${weight} ${size * max / w}px ${FACE}`; ctx.fillText(t, x, y);
}
const layout = () => { const m = Math.min(photo.width, photo.height, photo.width * 1.1); return { top: frameName === 'plain' ? 0 : Math.round(m * .19), foot: Math.round(m * .235) }; };
function drawTop(ctx, W, h) {
  const b = frameName === 'bday', name = $('words').value.trim();
  ctx.fillStyle = b ? '#ffc928' : '#1d6fb8'; ctx.fillRect(0, 0, W, h);
  if (b) {   // 三角彩旗
    const n = Math.round(W / (h * .42)), w = W / n;
    for (let i = 0; i < n; i++) { const sag = y => Math.sin((y / W) * Math.PI) * h * .05; ctx.fillStyle = ['#d9141c', '#1d6fb8', '#ffffff', '#f0702a'][i % 4]; ctx.beginPath(); ctx.moveTo(i * w, sag(i * w)); ctx.lineTo((i + 1) * w, sag((i + 1) * w)); ctx.lineTo((i + .5) * w, h * .3 + sag((i + .5) * w)); ctx.fill(); }
  } else {   // 星星
    [[.05, .3, .13], [.11, .74, .08], [.95, .3, .13], [.89, .74, .08]].forEach(([x, y, r]) => { ctx.fillStyle = '#ffc928'; ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, q = h * r * (i % 2 ? .45 : 1); ctx.lineTo(x * W + Math.cos(a) * q, y * h + Math.sin(a) * q); } ctx.fill(); });
  }
  const d = $('date').value.split('-'), date = b && d.length === 3 ? `${+d[2]}/${+d[1]}/${d[0]}` : '';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = b ? '#2a1210' : '#fff';
  const title = b ? tr('happy') + (name ? (lang === 'zh' ? '，' : ', ') + name : '') : name || tr('show'), sub = b ? date : name ? tr('show') : '';
  const y0 = b ? h * .34 : h * .08, room = h - y0;
  fit(ctx, title, W / 2, y0 + room * (sub ? .36 : .5), h * .34, W * (b ? .92 : .72));
  if (sub) fit(ctx, sub, W / 2, y0 + room * .78, h * .18, W * .7);
}
// Jubi 小丑造型，站在相片左下角
const jubi = new Image(); jubi.onload = () => photo && render(); jubi.src = 'jubi.png';
// 相片上的宣传：没有底色，直接放在相片下缘；会挡到脸就自动缩小
function drawPromo(ctx, W, bottom, h, faces) {
  ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.imageSmoothingQuality = 'high';
  const text = [['Clown Jubi', .23, '#d9141c'], [tr('strip'), .13, '#2a1210'], ['016-323 4624', .25, '#2a1210'], ['@jubileerednose', .12, '#2a1210']];
  const tall = text.reduce((t, l) => t + l[1] * 1.22, 0), ok = jubi.complete && jubi.naturalWidth;
  const width = u => Math.max(...text.map(([t, s]) => { ctx.font = `600 ${u * s}px ${FACE}`; return ctx.measureText(t).width; }));
  const hit = (x0, x1, y0) => faces.some(n => Math.hypot(n.x - Math.max(x0, Math.min(x1, n.x)), n.y - Math.max(y0, n.y)) < n.r * 3);
  let u, p, qr, aw, ah;
  for (const k of [1, .85, .7, .55]) {
    u = h * k; p = u * .1; qr = Math.round(u * .74); aw = ok ? Math.min(W * .4, u * 1.5 * jubi.naturalWidth / jubi.naturalHeight) : 0; ah = ok ? aw * jubi.naturalHeight / jubi.naturalWidth : 0;
    if (!hit(p, p + aw, bottom - p - ah) && !hit(W - p * 2.4 - qr - width(u), W, bottom - p - Math.max(qr, tall * u))) break;
  }
  if (ok) ctx.drawImage(jubi, p, bottom - p * .6 - ah, aw, ah);
  const qx = Math.round(W - p - qr), qy = Math.round(bottom - p - qr), e = p * .2;
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(qx - e, qy - e, qr + e * 2, qr + e * 2, p * .6) : ctx.rect(qx, qy, qr, qr); ctx.fill(); drawQR(ctx, qx, qy, qr);
  const x = qx - p * .9, max = x - aw - p * 2; let y = bottom - p - tall * u; ctx.textAlign = 'right';
  for (const [t, s, c] of text) {   // 字有白边，什么颜色的相片都看得清楚
    const z = u * s; ctx.font = `600 ${z}px ${FACE}`; const w = ctx.measureText(t).width; if (w > max) ctx.font = `600 ${z * max / w}px ${FACE}`;
    ctx.strokeStyle = '#fff'; ctx.lineWidth = z * .26; ctx.strokeText(t, x, y + z * .61); ctx.fillStyle = c; ctx.fillText(t, x, y + z * .61); y += z * 1.22;
  }
}
function render() {
  const W = photo.width, H = photo.height, { top, foot } = layout();
  if (view.width !== W || view.height !== H + top) { view.width = W; view.height = H + top; }
  g.save(); if (top) drawTop(g, W, top); g.translate(0, top); g.beginPath(); g.rect(0, 0, W, H); g.clip();
  g.drawImage(photo, 0, 0);
  const k = $('size').value / 100; for (const n of noses) drawNose(g, n, k);
  const t = frameName === 'plain' ? $('words').value.trim() : '';
  if (t) {
    let s = Math.min(W, H) * .075; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round';
    const font = () => g.font = `600 ${s}px ${FACE}`; font(); const w = g.measureText(t).width; if (w > W * .9) { s *= W * .9 / w; font(); }
    g.lineWidth = s * .22; g.strokeStyle = '#d9141c'; g.fillStyle = '#fff'; g.strokeText(t, W / 2, s * 1.15); g.fillText(t, W / 2, s * 1.15);
  }
  g.restore(); g.save(); drawPromo(g, W, H + top, foot, noses.map(n => ({ x: n.x, y: n.y + top, r: n.r }))); g.restore();
}

/* ---------- 4. 镜头 ---------- */
function stop() { stream?.getTracks().forEach(t => t.stop()); stream = null; video.srcObject = null; }
function home(t) { stop(); photo = null; noses = []; show('home'); poster(); say(t || 'hello'); }
function frame(max) {   // 自拍镜头左右反转，像照镜子
  const k = Math.min(1, max / Math.max(video.videoWidth, video.videoHeight));
  const c = newCanvas(Math.round(video.videoWidth * k), Math.round(video.videoHeight * k)), x = c.getContext('2d', { willReadFrequently: true });
  if (facing === 'user') { x.translate(c.width, 0); x.scale(-1, 1); }
  x.drawImage(video, 0, 0, c.width, c.height); x.setTransform(1, 0, 0, 1, 0, 0);
  return c;
}
async function openCam() {
  if (busy) return; busy = true; $('open').disabled = true; say('opening');
  try {
    stop();
    const got = await navigator.mediaDevices.getUserMedia({ video: { facingMode: facing, width: { ideal: 1920 }, height: { ideal: 1080 } }, audio: false });
    stream = got; video.srcObject = got; await video.play();
    say('ready'); await load();
    show('live'); say('look'); loop(got);
  } catch (e) {
    console.warn(e);
    home(stream ? 'noai' : 'nocam');
  }
  busy = false; $('open').disabled = false;
}
async function loop(mine) {
  let old = [];
  while (mode === 'live' && stream === mine) {
    if (!busy && video.videoWidth) try {
      const c = frame(960), now = await find(c);
      if (mode !== 'live' || stream !== mine) return;
      const x = c.getContext('2d');
      for (const n of now) {   // 跟上一格混合，减少抖动
        light(x, n);
        const o = old.find(o => Math.hypot(o.x - n.x, o.y - n.y) < n.r * .5);
        if (o) for (const p of ['x', 'y', 'r', 'lum', 'side']) n[p] = o[p] * .4 + n[p] * .6;
        if (o?.f && n.f) for (const p of ['f', 'u']) n[p] = Nose3D.unit(n[p].map((v, i) => o[p][i] * .5 + v * .5));
      }
      old = now;
      if (view.width !== c.width || view.height !== c.height) { view.width = c.width; view.height = c.height; }
      g.drawImage(c, 0, 0); for (const n of now) drawNose(g, n, $('size').value / 100);
    } catch (e) { console.warn(e); home('cut'); return; }
    await new Promise(requestAnimationFrame);
  }
}
async function use(c) {   // 处理一张相片
  photo = c; noses = []; show('edit'); render(); $('save').disabled = true; say('ready');
  await new Promise(r => setTimeout(r, 30));
  try {
    await load(); if (photo === c) say('finding', 5); const found = await findAll(c, p => photo === c && say('finding', p)); if (photo !== c) return;
    const x = c.getContext('2d'); found.forEach(n => light(x, n)); noses = found;
    found.length ? say('found', found.length) : say('none');
  } catch (e) { console.warn(e); if (photo !== c) return; say('manual'); }
  $('save').disabled = false; render();
}
$('open').onclick = openCam;
$('flip').onclick = () => { if (busy) return; facing = facing === 'user' ? 'environment' : 'user'; openCam(); };
$('close').onclick = () => { if (!busy) home(); };
$('shot').onclick = async () => {
  if (busy) return; const mine = stream; $('shot').disabled = true;
  for (let i = 3; i && stream === mine; i--) { $('count').hidden = false; $('count').textContent = i; await new Promise(r => setTimeout(r, 800)); }
  $('count').hidden = true; $('shot').disabled = false;
  if (stream !== mine || mode !== 'live') return;
  const c = frame(2048); stop(); use(c);
};
for (const i of ['snap', 'self', 'pick']) $(i).onchange = e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  const url = URL.createObjectURL(f), im = new Image();
  im.onload = () => {
    const k = Math.min(1, 2048 / Math.max(im.naturalWidth, im.naturalHeight));
    const c = newCanvas(Math.round(im.naturalWidth * k), Math.round(im.naturalHeight * k));
    c.getContext('2d', { willReadFrequently: true }).drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(url); use(c);
  };
  im.onerror = () => { URL.revokeObjectURL(url); say('bad'); };
  im.src = url;
};
$('again').onclick = () => home();

/* ---------- 5. 手动调整 ---------- */
let drag = null;
const at = e => { const b = view.getBoundingClientRect(); return [(e.clientX - b.left) * view.width / b.width, (e.clientY - b.top) * view.height / b.height - layout().top]; };
view.onpointerdown = e => {
  if (mode !== 'edit' || $('save').disabled) return;
  const [x, y] = at(e), k = $('size').value / 100, touch = 22 * view.width / view.getBoundingClientRect().width;
  const n = [...noses].reverse().find(n => Math.hypot(n.x - x, n.y - y) < Math.max(n.r * k, touch));
  drag = { n, x, y, dx: n ? n.x - x : 0, dy: n ? n.y - y : 0, slop: touch / 3 }; view.setPointerCapture(e.pointerId);
};
view.onpointermove = e => {
  if (!drag) return; const [x, y] = at(e);
  if (Math.hypot(x - drag.x, y - drag.y) > drag.slop) drag.moved = true;
  if (drag.moved && drag.n) { drag.n.x = x + drag.dx; drag.n.y = y + drag.dy; render(); }
};
view.onpointercancel = () => drag = null;
view.onpointerup = () => {
  if (!drag) return;
  if (!drag.moved) {
    if (drag.n) noses = noses.filter(n => n !== drag.n);
    else if (drag.y >= 0 && drag.y <= photo.height) noses.push({ x: drag.x, y: drag.y, r: noses.length ? noses.reduce((s, n) => s + n.r, 0) / noses.length : Math.min(photo.width, photo.height) * .06, side: -.4, lum: .95 });
    render();
  }
  drag = null;
};

/* ---------- 6. 保存和设定 ---------- */
let dl = null; window.claude?.use?.('downloads').then(d => dl = d).catch(() => {});
let outUrl, outFile;
const own = window.top === window;   // 放在自己的网址时，才能直接保存和分享
$('save').onclick = () => {
  render();
  view.toBlob(async b => {
    let ok = false;
    if (dl) try { await dl.save({ filename: 'jubilee-red-nose.jpg', data: b }); ok = true; } catch (e) { console.warn(e); }
    outFile = new File([b], 'jubilee-red-nose.jpg', { type: 'image/jpeg' });
    URL.revokeObjectURL(outUrl); $('out').src = outUrl = URL.createObjectURL(b);
    if (own) { Object.assign(document.createElement('a'), { href: outUrl, download: outFile.name }).click(); ok = true; }
    const canShare = own && !!navigator.canShare?.({ files: [outFile] });
    $('share').hidden = !canShare; $('send').hidden = canShare; $('how').textContent = tr(ok ? 'saved' : 'hold'); $('sheet').hidden = false; $('sheet').scrollTop = 0;
  }, 'image/jpeg', .92);
};
$('share').onclick = () => navigator.share({ files: [outFile] }).catch(e => { if (e.name !== 'AbortError') { console.warn(e); $('share').hidden = true; $('send').hidden = false; } });
$('back').onclick = () => $('sheet').hidden = true;
const today = new Date(), two = n => String(n).padStart(2, '0');
$('date').value = `${today.getFullYear()}-${two(today.getMonth() + 1)}-${two(today.getDate())}`;
const keep = () => ({ size: $('size').value, words: $('words').value, date: $('date').value, lang, frameName });
const put = d => {
  if (d?.size) $('size').value = d.size; if (d?.words != null) $('words').value = d.words; if (d?.date) $('date').value = d.date;
  if (TEXT[d?.lang]) lang = d.lang; if (['plain', 'bday', 'school'].includes(d?.frameName)) frameName = d.frameName;
  words(); if (photo) render();
};
// 日期不长期记住，下次打开自动用当天
const store = () => { try { localStorage.nose = JSON.stringify({ ...keep(), date: undefined }); } catch {} };
for (const i of ['size', 'words', 'date']) $(i).oninput = () => { if (photo) render(); store(); };
$('lang').onclick = e => { if (e.target.dataset.v) { lang = e.target.dataset.v; words(); store(); } };
$('frame').onclick = e => { if (e.target.dataset.v && photo) { frameName = e.target.dataset.v; words(); render(); store(); } };
let old = {}; try { old = JSON.parse(localStorage.nose || '{}'); } catch {}
if (!old.lang) old.lang = /^ms/i.test(navigator.language) ? 'ms' : /^en/i.test(navigator.language) ? 'en' : 'zh';
put(old);
window.claude?.hot?.snapshot?.(keep); window.claude?.hot?.ready?.(put);

// App 里开不了即时镜头，就不显示那个按钮
const hideLive = () => $('open').hidden = true;
if (!navigator.mediaDevices?.getUserMedia || /; wv\)|Claude/i.test(navigator.userAgent) || (/iPhone|iPad/.test(navigator.userAgent) && !/Safari\//.test(navigator.userAgent))) hideLive();
window.claude?.use?.('permissions').then(async p => { if (await p?.state?.('camera') === 'unavailable') hideLive(); }).catch(() => {});

{ const c = $('logo'); c.width = Math.round(BRAND.W / 2); c.height = BRAND.H / 2; drawLogo(c.getContext('2d'), 0, 0, c.height, '#fbf1e2'); drawQR($('qr').getContext('2d'), 0, 0, 330); }
poster();
document.fonts?.load(`600 20px Fredoka`).then(() => photo && render()).catch(() => {});
addEventListener('pagehide', stop);
}
