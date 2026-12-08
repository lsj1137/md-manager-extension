// 스토어 이미지 생성: Windows node 로 실행 (node scripts/store-assets.cjs [언어...]) → store/images/<언어>/
// 언어마다 store/showcase/<언어>.md 를 그 언어 UI 로 촬영. 스토어 아이콘은 store/images/store-icon-128.png
// 일부 환경에서는 자동화 Chrome 에 확장을 로드할 수 없어, 같은 스크립트를 페이지에 직접 주입해 촬영
const puppeteer = require('puppeteer-core');
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const root = path.resolve(__dirname, '..');
const out = path.join(root, 'store', 'images');
const TYPES = { '.md': 'text/plain; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.html': 'text/html; charset=utf-8', '.png': 'image/png', '.woff2': 'font/woff2', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  const f = path.join(root, decodeURIComponent(req.url.split('?')[0]));
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' });
  res.end(fs.readFileSync(f));
});
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const LANGS = ['ko', 'en', 'ja', 'zh-CN', 'zh-TW', 'es', 'de', 'fr'];
// 홍보 타일 부제 (스토어 요약과 같은 톤)
const TAGLINE = {
  ko: '.md 파일을 예쁘게 읽는 뷰어',
  en: 'A beautiful reader for .md files',
  ja: '.md ファイルを美しく読むビューア',
  'zh-CN': '优雅阅读 .md 文件',
  'zh-TW': '優雅閱讀 .md 檔案',
  es: 'Lee tus archivos .md con estilo',
  de: '.md-Dateien schön lesen',
  fr: 'Lisez vos fichiers .md avec élégance',
};
// 쇼케이스 문서의 h2·h3 순서 (번역본도 같은 구조)
const H = { mermaid: 0, sequence: 2, gantt: 3, code: 4, table: 5 };

// chrome.* API 스텁 (설정값을 주입해 테마 등을 고정)
const stub = (settings, lang) => {
  window.chrome = window.chrome || {};
  chrome.i18n = { getUILanguage: () => lang };
  const store = { mdvSettings: settings };
  chrome.runtime = { getURL: (p) => '/dist/' + p, id: 'x' };
  chrome.storage = { local: { get: async () => store, set: async () => {} }, onChanged: { addListener() {} } };
  chrome.extension = { isAllowedFileSchemeAccess: (cb) => cb(true) };
  chrome.tabs = { create() {} };
};

async function openDoc(browser, settings, lang) {
  const file = `store/showcase/${lang}.md`;
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });
  await page.evaluateOnNewDocument(stub, settings, lang);
  await page.goto(`http://localhost:5180/${file}`, { waitUntil: 'load' });
  await page.addScriptTag({ url: '/dist/vendor/mermaid.min.js' });
  await page.addScriptTag({ url: '/dist/content.js' });
  // 모든 다이어그램이 다 그려질 때까지 (첫 실행은 mermaid 초기화가 느림)
  await page.waitForFunction(() => {
    const boxes = [...document.querySelectorAll('.mdv-mermaid')];
    return boxes.length && boxes.every((b) => b.querySelector('.mdv-diagram svg, .mdv-diagram-error'));
  }, { timeout: 30000 });
  await sleep(1200);
  return page;
}
const scrollToHeading = (page, index, offset = 70) =>
  page.evaluate((i, o) => {
    const h = document.querySelectorAll('.mdv-doc h2, .mdv-doc h3')[i];
    scrollTo(0, h.getBoundingClientRect().top + scrollY - o);
  }, index, offset);

(async () => {
  fs.mkdirSync(out, { recursive: true });
  await new Promise((r) => server.listen(5180, r));
  const browser = await puppeteer.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true,
    userDataDir: fs.mkdtempSync(path.join(os.tmpdir(), 'mdv-store-')),
  });
  const base = { fontSize: 16, width: 'normal', font: 'sans', toc: true };
  const icon = fs.readFileSync(path.join(root, 'dist/icons/icon128.png')).toString('base64');
  const langs = process.argv.slice(2).length ? process.argv.slice(2) : LANGS;

  for (const lang of langs) {
    const dir = path.join(out, lang);
    fs.mkdirSync(dir, { recursive: true });
    const { default: t } = await import(`../src/locales/${lang}.js`);
    let p;

    // 1. 라이트 — 첫 화면 + 흐름도
    p = await openDoc(browser, { ...base, theme: 'light' }, lang);
    await scrollToHeading(p, H.mermaid, 76);
    await p.screenshot({ path: path.join(dir, '1-light-mermaid.png') });
    // 2. 확대 모달
    await scrollToHeading(p, H.sequence);
    await p.evaluate(() => document.querySelectorAll('.mdv-diagram')[1].click());
    await sleep(400);
    await p.screenshot({ path: path.join(dir, '4-zoom.png') });
    await p.close();

    // 3. 다크 — 코드
    p = await openDoc(browser, { ...base, theme: 'dark' }, lang);
    await scrollToHeading(p, H.code);
    await p.screenshot({ path: path.join(dir, '2-dark-code.png') });
    await p.close();

    // 4. 아이보리 명조 — 표·수식
    p = await openDoc(browser, { ...base, theme: 'ivory', font: 'serif', fontSize: 17 }, lang);
    await scrollToHeading(p, H.table);
    await p.screenshot({ path: path.join(dir, '3-ivory-reading.png') });
    await p.close();

    // 5. 문서 + 설정 팝업 합성
    p = await openDoc(browser, { ...base, theme: 'light' }, lang);
    await scrollToHeading(p, H.gantt);
    const bg = (await p.screenshot({ encoding: 'base64' }));
    await p.close();
    p = await browser.newPage();
    await p.setViewport({ width: 1280, height: 800 });
    await p.evaluateOnNewDocument(stub, { ...base, theme: 'light' }, lang);
    await p.goto('http://localhost:5180/dist/popup.html', { waitUntil: 'load' });
    await sleep(300);
    const popupH = await p.evaluate(() => document.body.scrollHeight);
    const popup = await p.screenshot({ encoding: 'base64', clip: { x: 0, y: 0, width: 300, height: popupH } });
    await p.setContent(`<body style="margin:0;position:relative;width:1280px;height:800px;overflow:hidden">
      <img src="data:image/png;base64,${bg}" style="position:absolute;inset:0;filter:saturate(.9)">
      <div style="position:absolute;inset:0;background:#0f111522"></div>
      <img src="data:image/png;base64,${popup}" style="position:absolute;right:28px;top:58px;border-radius:14px;box-shadow:0 24px 60px -12px #0006,0 0 0 1px #0001">
    </body>`);
    await sleep(300);
    await p.screenshot({ path: path.join(dir, '5-settings.png') });

    await p.close();

    // 홍보 타일 (440x280 필수, 1400x560 선택)
    const sub = `Mermaid · KaTeX · ${t.toc} · ${t.themeName.dark} / ${t.themeName.ivory}`;
    p = await browser.newPage();
    const tile = (w, h, scale) => `<body style="margin:0;width:${w}px;height:${h}px;overflow:hidden;display:flex;align-items:center;justify-content:center;gap:${28 * scale}px;
        font-family:'Pretendard Variable',Pretendard,'Segoe UI','Malgun Gothic',sans-serif;color:#fff;
        background:radial-gradient(${w}px ${h}px at 0% 0%,#7c7cf8,transparent 70%),radial-gradient(${w}px ${h}px at 100% 100%,#ec4899,transparent 70%),#6d4fe8">
      <img src="data:image/png;base64,${icon}" style="width:${96 * scale}px;height:${96 * scale}px;border-radius:${22 * scale}px;box-shadow:0 ${12 * scale}px ${30 * scale}px -8px #0005;outline:${3 * scale}px solid #ffffff55">
      <div>
        <div style="font-size:${34 * scale}px;font-weight:800;letter-spacing:-.03em;line-height:1.1">Markdown Viewer</div>
        <div style="font-size:${15 * scale}px;opacity:.92;margin-top:${8 * scale}px;font-weight:600">${sub}</div>
        <div style="font-size:${13 * scale}px;opacity:.8;margin-top:${4 * scale}px">${TAGLINE[lang]}</div>
      </div>
    </body>`;
    await p.setViewport({ width: 440, height: 280 });
    await p.setContent(tile(440, 280, 0.82));
    await p.screenshot({ path: path.join(dir, 'promo-small-440x280.png') });
    await p.setViewport({ width: 1400, height: 560 });
    await p.setContent(tile(1400, 560, 1.9));
    await p.screenshot({ path: path.join(dir, 'promo-marquee-1400x560.png') });

    await p.close();
    console.log(lang, '→', dir);
  }

  // 스토어 아이콘: 128×128 중 실제 그림은 96×96, 사방 16px 투명 여백 (스토어 권장 규격)
  const ip = await browser.newPage();
  await ip.setViewport({ width: 128, height: 128 });
  await ip.setContent(`<body style="margin:0;background:transparent"><img src="data:image/png;base64,${icon}" style="position:absolute;left:16px;top:16px;width:96px;height:96px"></body>`);
  await ip.screenshot({ path: path.join(out, 'store-icon-128.png'), omitBackground: true });

  await browser.close();
  server.close();
  console.log('done →', out);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
