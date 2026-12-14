import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const wwwDir = path.join(root, 'www');
fs.rmSync(wwwDir, { recursive: true, force: true });
fs.mkdirSync(path.join(wwwDir, 'icons'), { recursive: true });

// Copy core web assets into Capacitor's www/ bundle
for (const file of ['index.html', 'manifest.webmanifest', 'sw.js']) {
  if (fs.existsSync(path.join(root, file))) {
    fs.copyFileSync(path.join(root, file), path.join(wwwDir, file));
  }
}
if (fs.existsSync(path.join(root, 'icons'))) {
  for (const ic of fs.readdirSync(path.join(root, 'icons'))) {
    fs.copyFileSync(path.join(root, 'icons', ic), path.join(wwwDir, 'icons', ic));
  }
}

// If the user customized their App Icon inside index.html ("下載連圖示 index.html"), extract it automatically!
try {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const mTitle = html.match(/<meta[^>]+id="meta-apple-title"[^>]+content="([^"]+)"/i);
  if (mTitle && mTitle[1]) {
    const capPath = path.join(root, 'capacitor.config.json');
    const cap = JSON.parse(fs.readFileSync(capPath, 'utf8'));
    cap.appName = mTitle[1].trim();
    fs.writeFileSync(capPath, JSON.stringify(cap, null, 2));
  }
  const mIcon = html.match(/id="link-apple-icon"[^>]+href="data:image\/png;base64,([^"]+)"/i);
  if (mIcon && mIcon[1]) {
    const buf = Buffer.from(mIcon[1], 'base64');
    if (buf.length > 500) {
      fs.writeFileSync(path.join(wwwDir, 'icons', 'icon-192.png'), buf);
    }
  }
} catch (err) {
  console.warn('Custom icon check skipped:', err.message);
}

console.log('Synced root web files into www/ for Capacitor APK packaging.');
