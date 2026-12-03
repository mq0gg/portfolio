// Sky + sea, drawn on one fixed canvas behind the page.
// Cheap by design: the sky is re-rendered only when the hour moves; each frame
// composites the cached sky and draws a few wave lines and the glitter path.

import { sky, celestial, nightness, mix, plateFor, wrap, hexToRgb, type RGB } from './time';

const DEEP: RGB = [10, 20, 40];
const rgb = (c: RGB, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;

interface Ripple { x: number; y: number; t0: number }

export class SkyEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private cache: HTMLCanvasElement;
  private cctx: CanvasRenderingContext2D;
  private w = 0;
  private h = 0;
  private dpr = 1;
  private hour: number;
  private target: number;
  private cachedHour = -1;
  private raf = 0;
  private last = 0;
  private t = 0;
  private stars: [number, number, number, number][] = [];
  private ripples: Ripple[] = [];
  private reduce: boolean;
  private coarse: boolean;
  private skip = false;
  private themeKey = '';
  private onTheme?: (hour: number) => void;

  constructor(canvas: HTMLCanvasElement, hour: number, onTheme?: (hour: number) => void) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false })!;
    this.cache = document.createElement('canvas');
    this.cctx = this.cache.getContext('2d', { alpha: false })!;
    this.hour = this.target = hour;
    this.onTheme = onTheme;
    this.reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.coarse = matchMedia('(pointer: coarse)').matches;
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 90; i++) this.stars.push([rnd(), rnd() * 0.62, rnd() * 1.1 + 0.35, rnd() * 6.28]);
    this.resize();
    addEventListener('resize', () => this.resize(), { passive: true });
    document.addEventListener('visibilitychange', () => (document.hidden ? this.stop() : this.start()));
    if (!this.reduce && !this.coarse) {
      addEventListener('pointermove', (e) => this.ripple(e.clientX, e.clientY), { passive: true });
    }
    this.applyTheme(true);
    this.start();
  }

  get horizon() {
    return this.h * (this.w < 720 ? 0.84 : 0.76);
  }

  setHour(h: number) {
    this.target = h;
    if (this.reduce) {
      this.hour = h;
      this.drawFrame();
    }
  }

  private resize() {
    this.dpr = Math.min(window.devicePixelRatio || 1, this.coarse ? 1.25 : 1.5);
    this.w = window.innerWidth;
    this.h = window.innerHeight;
    for (const c of [this.canvas, this.cache]) {
      c.width = Math.round(this.w * this.dpr);
      c.height = Math.round(this.h * this.dpr);
    }
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.cctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.cachedHour = -1;
    this.drawFrame();
  }

  private ripple(x: number, y: number) {
    if (y < this.horizon + 6) return;
    const r = this.ripples[this.ripples.length - 1];
    if (r && this.t - r.t0 < 0.45) return;
    this.ripples.push({ x, y, t0: this.t });
    if (this.ripples.length > 4) this.ripples.shift();
  }

  start() {
    if (this.raf || document.hidden) return;
    if (this.reduce) {
      this.drawFrame();
      return;
    }
    this.last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.1, (now - this.last) / 1000);
      this.last = now;
      this.t += dt;
      // Ease the visible hour toward the scroll-driven target.
      const d = this.target - this.hour;
      this.hour = Math.abs(d) < 0.0005 ? this.target : this.hour + d * Math.min(1, dt * 7);
      // Phones: 30fps for the ambient sea.
      this.skip = this.coarse ? !this.skip : false;
      if (!this.skip) this.drawFrame();
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }

  stop() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  private applyTheme(force = false) {
    const p = plateFor(this.hour);
    const key = `${p.ink}|${p.alpha}`;
    if (!force && key === this.themeKey) return;
    this.themeKey = key;
    const root = document.documentElement.style;
    const plate = hexToRgb(p.plate);
    root.setProperty('--ink', p.ink);
    root.setProperty('--ink-contrast', p.plate);
    root.setProperty('--plate-bg', rgb(plate, p.alpha));
    root.setProperty('--on-sky-shadow', p.ink === '#F3F2EE' ? 'rgba(5,8,28,0.75)' : 'rgba(255,255,255,0.35)');
    this.onTheme?.(this.hour);
  }

  private renderSky() {
    const c = this.cctx;
    const { w } = this;
    const hz = this.horizon;
    const s = sky(this.hour);
    const n = 14;
    for (let i = 0; i < n; i++) {
      c.fillStyle = rgb(mix(s.top, s.horizon, Math.pow(i / (n - 1), 1.35)));
      c.fillRect(0, (hz * i) / n, w, hz / n + 1);
    }
    const night = nightness(this.hour);
    if (night > 0) {
      for (const st of this.stars) {
        c.fillStyle = `rgba(255,255,255,${night * 0.75})`;
        c.beginPath();
        c.arc(st[0] * w, st[1] * hz, st[2], 0, 6.283);
        c.fill();
      }
    }
    const body = celestial(this.hour);
    if (body) {
      const x = w * (0.1 + 0.8 * body.s);
      const y = hz - Math.sin(Math.PI * body.s) * hz * 0.74;
      const r = Math.min(w, this.h) * (body.kind === 'sun' ? 0.042 : 0.026);
      if (body.kind === 'sun') {
        const lowness = 1 - Math.sin(Math.PI * body.s);
        c.fillStyle = rgb(mix([255, 246, 222], [255, 190, 120], lowness));
        c.beginPath();
        c.arc(x, y, r, 0, 6.283);
        c.fill();
      } else {
        const full = isRealMidnight();
        c.fillStyle = '#F4F1E6';
        c.beginPath();
        c.arc(x, y, r, 0, 6.283);
        c.fill();
        if (!full) {
          c.fillStyle = rgb(mix(s.top, s.horizon, Math.min(1, y / hz)));
          c.beginPath();
          c.arc(x + r * 0.45, y - r * 0.2, r * 0.86, 0, 6.283);
          c.fill();
        }
      }
    }
    // Sea base: the sky reflected, darker with depth.
    const m = 8;
    const sh = this.h - hz;
    for (let i = 0; i < m; i++) {
      const k = i / (m - 1);
      const refl = mix(s.horizon, s.top, Math.min(1, k * 1.2));
      c.fillStyle = rgb(mix(refl, DEEP, 0.38 + k * 0.3));
      c.fillRect(0, hz + (sh * i) / m, w, sh / m + 1);
    }
    c.fillStyle = 'rgba(255,255,255,0.22)';
    c.fillRect(0, hz, w, 1);
    this.cachedHour = this.hour;
    this.body = body ? { kind: body.kind, x: w * (0.1 + 0.8 * body.s), r: Math.min(w, this.h) * 0.04 } : null;
  }

  private body: { kind: 'sun' | 'moon'; x: number; r: number } | null = null;

  private drawFrame() {
    if (Math.abs(this.hour - this.cachedHour) > 0.004 || this.cachedHour < 0) {
      this.renderSky();
      this.applyTheme();
    }
    const c = this.ctx;
    const { w, h, t } = this;
    const hz = this.horizon;
    const still = this.reduce ? 0 : 1;
    c.drawImage(this.cache, 0, 0, w, h);
    const sh = h - hz;
    // Wave lines, denser toward the horizon.
    c.lineWidth = 1;
    for (let i = 0; i < 11; i++) {
      const f = Math.pow((i + 1) / 11, 1.5);
      const y0 = hz + sh * f;
      const amp = (0.6 + f * 3) * still;
      c.strokeStyle = `rgba(255,255,255,${0.04 + f * 0.08})`;
      c.beginPath();
      for (let x = 0; x <= w; x += 10) {
        const y = y0 + Math.sin(x * (0.03 / (f + 0.3)) + t * (1.1 + i * 0.1) + i) * amp;
        x ? c.lineTo(x, y) : c.moveTo(x, y);
      }
      c.stroke();
    }
    // Glitter path under the sun or moon.
    if (this.body) {
      const b = this.body;
      const sun = b.kind === 'sun';
      for (let j = 0; j < 16; j++) {
        const f = j / 16;
        const yy = hz + 3 + sh * Math.pow(f, 1.2) * 0.95;
        const flick = still ? 0.6 + 0.4 * Math.abs(Math.sin(t * 3 + j * 1.7)) : 1;
        const ww = b.r * (0.5 + f * 1.6) * flick;
        c.fillStyle = sun ? `rgba(255,214,150,${0.6 - f * 0.3})` : `rgba(244,241,230,${0.5 - f * 0.25})`;
        c.fillRect(b.x - ww / 2 + Math.sin(t * 2 + j) * 3 * still, yy, ww, 1.5);
      }
    }
    // Cursor ripples.
    for (const r of this.ripples) {
      const age = t - r.t0;
      if (age > 2.4) continue;
      for (let k = 0; k < 3; k++) {
        const rr = age * 44 - k * 12;
        if (rr <= 0) continue;
        c.strokeStyle = `rgba(255,255,255,${Math.max(0, 1 - age / 2.4) * 0.5})`;
        c.beginPath();
        c.ellipse(r.x, r.y, rr, rr * 0.3, 0, 0, 6.283);
        c.stroke();
      }
    }
  }
}

function isRealMidnight() {
  const d = new Date();
  return d.getHours() === 0;
}

// Live favicon: the frame mark holding the sky at this hour.
export function frameMarkSvg(hour: number, size = 32): string {
  const s = sky(hour);
  const body = celestial(hour);
  const bands = Array.from({ length: 4 }, (_, i) => {
    const c = mix(s.top, s.horizon, i / 3);
    return `<rect x="4" y="${4 + i * 4}" width="24" height="4.4" fill="${rgb(c)}"/>`;
  }).join('');
  const sea = rgb(mix(s.horizon, DEEP, 0.5));
  const dot = body
    ? `<circle cx="${8 + 16 * body.s}" cy="${16 - Math.sin(Math.PI * body.s) * 9}" r="2.6" fill="${body.kind === 'sun' ? '#FFE7B0' : '#F4F1E6'}"/>`
    : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 32 32"><rect width="32" height="32" rx="2" fill="#F3F2EE"/>${bands}<rect x="4" y="20" width="24" height="5" fill="${sea}"/>${dot}</svg>`;
}

export function setFavicon(hour: number) {
  const href = 'data:image/svg+xml,' + encodeURIComponent(frameMarkSvg(wrap(hour)));
  let link = document.querySelector<HTMLLinkElement>('link[rel="icon"][data-live]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'icon';
    link.type = 'image/svg+xml';
    link.dataset.live = '';
    document.head.appendChild(link);
  }
  link.href = href;
}
