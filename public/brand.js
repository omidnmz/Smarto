// A panel's own look, shared by the panel and the public page: one main colour, from which every
// shade the pages use (--accent, --accent-ink, --accent-soft, light and dark) is built so that
// words stay readable, and a way to read a logo's main colour and shrink the logo before saving.
(() => {
  const hexRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const rgbHex = (r) => '#' + r.map((x) => Math.round(Math.max(0, Math.min(255, x))).toString(16).padStart(2, '0')).join('');
  function rgbHsl([r, g, b]) {
    r /= 255; g /= 255; b /= 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
    if (mx === mn) return [0, 0, l];
    const d = mx - mn, s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    const h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [h * 60, s, l];
  }
  function hslRgb([h, s, l]) {
    const k = (n) => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
    const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1));
    return [f(0) * 255, f(8) * 255, f(4) * 255];
  }
  const lum = (rgb) => {
    const c = rgb.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };
  const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  // Moves the lightness until the colour reads against `bg` at 4.5:1 (darker on light, lighter on dark).
  function readable([h, s, l], bg, up) {
    for (let i = 0; i < 60 && contrast(hslRgb([h, s, l]), bg) < 4.5; i++) l = up ? Math.min(0.95, l + 0.02) : Math.max(0.05, l - 0.02);
    return [h, s, l];
  }

  // The shades of one colour, for light and dark pages.
  function shades(hex) {
    const [h, s0] = rgbHsl(hexRgb(hex));
    const s = Math.min(s0, 0.85);
    const light = readable([h, s, rgbHsl(hexRgb(hex))[2]], [255, 255, 255], false);
    const dark = readable([h, s, Math.max(0.55, rgbHsl(hexRgb(hex))[2])], [22, 32, 28], true);
    const ink = (hsl) => { const c = hslRgb(hsl); return contrast(c, [255, 255, 255]) >= 4.5 ? '#ffffff' : '#0b1210'; };
    return {
      light: { accent: rgbHex(hslRgb(light)), ink: ink(light), soft: rgbHex(hslRgb([h, s * 0.55, 0.91])) },
      dark: { accent: rgbHex(hslRgb(dark)), ink: '#0b1210', soft: rgbHex(hslRgb([h, s * 0.45, 0.17])) },
    };
  }

  function apply(hex) {
    let el = document.getElementById('brandcss');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (!hex || !/^#[0-9a-f]{6}$/i.test(hex)) { if (el) el.remove(); if (meta) meta.content = '#0d7a5f'; return; }
    const t = shades(hex.toLowerCase());
    const v = (x) => `--accent:${x.accent};--accent-ink:${x.ink};--accent-soft:${x.soft}`;
    if (!el) { el = document.createElement('style'); el.id = 'brandcss'; document.head.appendChild(el); }
    el.textContent = `:root{${v(t.light)}}@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){${v(t.dark)}}}:root[data-theme="dark"]{${v(t.dark)}}`;
    if (meta) meta.content = t.light.accent;
  }

  // Read as a data: URL, which the page's security policy allows for images (blob: it does not).
  const loadImg = (file) => new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onerror = () => rej(new Error('bad_image'));
    fr.onload = () => { const img = new Image(); img.onload = () => res(img); img.onerror = () => rej(new Error('bad_image')); img.src = fr.result; };
    fr.readAsDataURL(file);
  });

  // The logo's strongest colour: pixels grouped by hue, weighted by how colourful they are.
  // White, black and grey are left out; a logo with no colour gives ''.
  function mainColor(img) {
    const c = document.createElement('canvas'); c.width = c.height = 48;
    const x = c.getContext('2d'); x.drawImage(img, 0, 0, 48, 48);
    const px = x.getImageData(0, 0, 48, 48).data, bins = {};
    for (let i = 0; i < px.length; i += 4) {
      if (px[i + 3] < 128) continue;
      const rgb = [px[i], px[i + 1], px[i + 2]], [h, s, l] = rgbHsl(rgb);
      if (s < 0.25 || l < 0.1 || l > 0.92) continue;
      const k = Math.floor(h / 30), b = (bins[k] = bins[k] || { w: 0, r: 0, g: 0, b: 0 }), w = s;
      b.w += w; b.r += rgb[0] * w; b.g += rgb[1] * w; b.b += rgb[2] * w;
    }
    const best = Object.values(bins).sort((a, b) => b.w - a.w)[0];
    return best && best.w > 20 ? rgbHex([best.r / best.w, best.g / best.w, best.b / best.w]) : '';
  }

  // Reads an image file the owner picked: a logo of at most 40 KB (256px on its longest side, smaller
  // if needed; the server refuses more), and its colour.
  async function readLogo(file) {
    const img = await loadImg(file);
    let logo = '';
    for (const side of [256, 192, 128, 96]) {
      const k = Math.min(1, side / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(img.naturalWidth * k)); c.height = Math.max(1, Math.round(img.naturalHeight * k));
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      logo = c.toDataURL('image/webp', 0.85);
      if (!logo.startsWith('data:image/webp')) logo = c.toDataURL('image/png');
      if (logo.length <= 40000) break;
    }
    if (logo.length > 40000) throw new Error('too_large');
    return { logo, color: mainColor(img) };
  }

  window.smartoBrand = { apply, readLogo, shades };
})();
