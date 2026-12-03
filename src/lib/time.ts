// Time model: one day of light. Everything that changes with the hour reads from here.

export type RGB = [number, number, number];

export interface SkyKey {
  h: number; // hour of day, 0–24
  top: string; // zenith band
  horizon: string; // band at the horizon line
}

export const FRAME = '#F3F2EE';
export const NIGHT_INK = '#0E1430';

// Key hours. Flat bands of light are interpolated between them.
export const KEYS: SkyKey[] = [
  { h: 0, top: '#05081C', horizon: '#141A3A' },
  { h: 4, top: '#0B1030', horizon: '#2A2550' },
  { h: 5.5, top: '#2B2D5C', horizon: '#F2A27A' },
  { h: 8, top: '#7FB3E0', horizon: '#F6E3C6' },
  { h: 12, top: '#4F9BE0', horizon: '#CFE6F7' },
  { h: 15, top: '#7FA8D2', horizon: '#F3D9B5' },
  { h: 16.5, top: '#E7835A', horizon: '#F7C77A' },
  { h: 18.5, top: '#3B2A5C', horizon: '#D9707A' },
  { h: 19.5, top: '#1F2A55', horizon: '#7C6A9C' },
  { h: 22, top: '#0B1030', horizon: '#1F2550' },
  { h: 24, top: '#05081C', horizon: '#141A3A' },
];

export const wrap = (h: number) => ((h % 24) + 24) % 24;

export function hexToRgb(hex: string): RGB {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function rgbToHex([r, g, b]: RGB): string {
  return '#' + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
}

export function mix(a: RGB, b: RGB, k: number): RGB {
  return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
}

export function sky(hour: number): { top: RGB; horizon: RGB } {
  const h = wrap(hour);
  for (let i = 0; i < KEYS.length - 1; i++) {
    const a = KEYS[i];
    const b = KEYS[i + 1];
    if (h >= a.h && h <= b.h) {
      const k = (h - a.h) / (b.h - a.h);
      return {
        top: mix(hexToRgb(a.top), hexToRgb(b.top), k),
        horizon: mix(hexToRgb(a.horizon), hexToRgb(b.horizon), k),
      };
    }
  }
  return { top: hexToRgb(KEYS[0].top), horizon: hexToRgb(KEYS[0].horizon) };
}

// WCAG relative luminance and contrast.
export function luminance([r, g, b]: RGB): number {
  const c = [r, g, b].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}

export function contrast(a: RGB, b: RGB): number {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

// Colour of the sky where text sits (a band ~35% down from the top).
export function textBackdrop(hour: number): RGB {
  const s = sky(hour);
  return mix(s.top, s.horizon, 0.35);
}

// Ink is never interpolated: it switches to whichever constant reads best.
export function inkFor(hour: number): { ink: string; contrast: number } {
  const bg = textBackdrop(hour);
  const light = contrast(hexToRgb(FRAME), bg);
  const dark = contrast(hexToRgb(NIGHT_INK), bg);
  return light >= dark ? { ink: FRAME, contrast: light } : { ink: NIGHT_INK, contrast: dark };
}

// Around dawn and dusk the sky passes through mid-tones where neither ink reaches 4.5:1.
// There, text gets a quiet backing plate in the opposite constant, just strong enough to pass.
export function plateFor(hour: number): { ink: string; plate: string; alpha: number; contrast: number } {
  const { ink } = inkFor(hour);
  const inkRgb = hexToRgb(ink);
  const plate = ink === FRAME ? NIGHT_INK : FRAME;
  const plateRgb = hexToRgb(plate);
  const bg = textBackdrop(hour);
  for (let a = 0; a <= 1.0001; a += 0.05) {
    const c = contrast(inkRgb, mix(bg, plateRgb, a));
    if (c >= 4.6) return { ink, plate, alpha: Math.round(a * 100) / 100, contrast: c };
  }
  return { ink, plate, alpha: 1, contrast: contrast(inkRgb, plateRgb) };
}

// 0 in daylight → 1 in deep night. Drives stars and the moon.
export function nightness(hour: number): number {
  const l = luminance(sky(hour).top);
  return Math.max(0, Math.min(1, (0.06 - l) / 0.05));
}

export const SUNRISE = 5.5;
export const SUNSET = 18.5;

export interface Body {
  kind: 'sun' | 'moon';
  s: number; // 0 → 1 across its arc
}

export function celestial(hour: number): Body | null {
  const h = wrap(hour);
  if (h > SUNRISE && h < SUNSET) return { kind: 'sun', s: (h - SUNRISE) / (SUNSET - SUNRISE) };
  const moonRise = SUNSET + 0.25;
  const moonSpan = 24 - (SUNSET + 0.25) + (SUNRISE - 0.25);
  const m = wrap(h - moonRise);
  if (m < moonSpan) return { kind: 'moon', s: m / moonSpan };
  return null;
}

export function formatHour(hour: number): string {
  const h = wrap(hour);
  let H = Math.floor(h);
  let M = Math.round((h - H) * 60 / 5) * 5;
  if (M === 60) {
    M = 0;
    H = (H + 1) % 24;
  }
  const h12 = ((H + 11) % 12) + 1;
  return `${h12}:${String(M).padStart(2, '0')} ${H < 12 ? 'am' : 'pm'}`;
}

// Story time: piecewise between scene hours, eased so time rests at each scene.
export function storyHour(stops: number[], index: number, t: number): number {
  const a = stops[Math.max(0, Math.min(stops.length - 1, index))];
  const b = stops[Math.max(0, Math.min(stops.length - 1, index + 1))];
  const k = Math.max(0, Math.min(1, t));
  const e = k * k * k * (k * (k * 6 - 15) + 10); // smootherstep
  return a + (b - a) * e;
}
