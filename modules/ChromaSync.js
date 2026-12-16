class ChromaSync {
  constructor() {
    this.lastSent = 0;
  }

  update(now, hue, bassEnergy, isStaticColor) {
    if (!window.wallpaperSetLEDColor || (now - this.lastSent) < 16) return;
    this.lastSent = now;

    const targetHue = hue % 360;
    const lightness = Math.min(0.65, 0.28 + bassEnergy * 0.42);
    const rgb = this.hslToRgb(targetHue / 360, 1.0, lightness);

    window.wallpaperSetLEDColor(rgb.r, rgb.g, rgb.b);
  }

  hslToRgb(h, s, l) {
    let r, g, b;
    const hue2rgb = (p, q, t) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1/3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1/3);
    return { r: Math.round(r * 255), g: Math.round(g * 255), b: Math.round(b * 255) };
  }
}