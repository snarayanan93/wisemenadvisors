// One-off / repeatable build utility.
//
// The original SOR file (wisemen-advisors.html) embeds every logo/favicon
// as a base64 data URI directly inside a <script> tag. That's convenient
// for a single-file page, but it bloats the HTML and prevents the browser
// from caching images separately from the page markup.
//
// This script decodes those base64 strings back into real .png files
// under public/assets/. Run it again any time the SOR file's embedded
// images change:
//
//   node scripts/extract-assets.js
//
const fs = require('fs');
const path = require('path');

const SOR_FILE = path.join(__dirname, '..', 'wisemen-advisors.html');
const OUT_DIR = path.join(__dirname, '..', 'public', 'assets');

const THEMES = ['brand', 'pearl'];
const ASSET_KEYS = ['logo', 'favicon', 'apple'];

const OUTPUT_NAMES = {
  'brand-logo': 'brand-logo.png',
  'brand-favicon': 'brand-favicon.png',
  'brand-apple': 'brand-apple-touch-icon.png',
  'pearl-logo': 'pearl-logo.png',
  'pearl-favicon': 'pearl-favicon.png',
  'pearl-apple': 'pearl-apple-touch-icon.png',
};

const html = fs.readFileSync(SOR_FILE, 'utf8');

const assetsBlockMatch = html.match(/window\.WMA_ASSETS\s*=\s*\{([\s\S]*?)\n\};/);
if (!assetsBlockMatch) {
  throw new Error('Could not find window.WMA_ASSETS block in ' + SOR_FILE);
}
const assetsBlock = assetsBlockMatch[1];

fs.mkdirSync(OUT_DIR, { recursive: true });

THEMES.forEach((theme) => {
  const themeBlockMatch = assetsBlock.match(new RegExp(theme + '\\s*:\\s*\\{([\\s\\S]*?)\\n\\s*\\}'));
  if (!themeBlockMatch) throw new Error('Could not find theme block: ' + theme);
  const themeBlock = themeBlockMatch[1];

  ASSET_KEYS.forEach((key) => {
    const re = new RegExp(key + "\\s*:\\s*'data:image/png;base64,([A-Za-z0-9+/=]+)'");
    const match = themeBlock.match(re);
    if (!match) throw new Error(`Could not find "${key}" for theme "${theme}"`);

    const buffer = Buffer.from(match[1], 'base64');
    const outName = OUTPUT_NAMES[`${theme}-${key}`];
    fs.writeFileSync(path.join(OUT_DIR, outName), buffer);
    console.log(`Wrote public/assets/${outName} (${buffer.length} bytes)`);
  });
});
