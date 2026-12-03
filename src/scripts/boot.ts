import { SkyEngine, setFavicon, frameMarkSvg } from '../lib/sky';
import { formatHour, wrap, storyHour } from '../lib/time';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

function localHour() {
  const d = new Date();
  return d.getHours() + d.getMinutes() / 60;
}

export function boot() {
  const body = document.body;
  const fixed = body.dataset.hour;
  const start = fixed && fixed !== 'local' ? Number(fixed) : localHour();

  const dialHand = document.querySelector<SVGGElement>('[data-dial-hand]');
  const dialTime = document.querySelector<HTMLElement>('[data-dial-time]');
  const dial = document.querySelector<HTMLButtonElement>('[data-dial]');
  const markSvg = document.querySelector<HTMLElement>('[data-mark]');
  let lastLabel = '';
  let lastFav = -1;

  const showHour = (h: number) => {
    if (dialHand) dialHand.style.transform = `rotate(${(h / 24) * 360}deg)`;
    const label = formatHour(h);
    if (label !== lastLabel) {
      lastLabel = label;
      if (dialTime) dialTime.textContent = label;
      dial?.setAttribute('aria-label', `Story time ${label}. Open the hour index`);
    }
    const bucket = Math.round(wrap(h) * 2);
    if (bucket !== lastFav) {
      lastFav = bucket;
      setFavicon(h);
      if (markSvg) markSvg.innerHTML = markInline(h);
    }
  };

  const canvas = document.getElementById('sky') as HTMLCanvasElement | null;
  const engine = canvas ? new SkyEngine(canvas, start) : null;
  showHour(start);

  // Close the hour index after choosing a stop.
  const hours = document.getElementById('hours');
  hours?.querySelectorAll('[data-hour-link]').forEach((a) =>
    a.addEventListener('click', () => (hours as HTMLElement & { hidePopover?: () => void }).hidePopover?.()),
  );

  initFlip();

  const scenes = Array.from(document.querySelectorAll<HTMLElement>('[data-scene]'));
  if (scenes.length < 2 || !engine) return;
  initDay(scenes, start, engine, showHour);
}

// ---- The day: scroll position becomes story time. ----
function initDay(scenes: HTMLElement[], start: number, engine: SkyEngine, showHour: (h: number) => void) {
  const stops = scenes.map((s) => (s.dataset.hour === 'local' ? start : Number(s.dataset.hour)));
  let centers: number[] = [];
  const measure = () => {
    centers = scenes.map((s) => {
      const r = s.getBoundingClientRect();
      return r.top + scrollY + r.height / 2;
    });
  };

  const photos = Array.from(document.querySelectorAll<HTMLElement>('[data-photo]')).filter(
    (p) => p.dataset.developed !== 'true',
  );
  const state = new Map<HTMLElement, { d: number; flashed: boolean; stage: number }>();
  photos.forEach((p) => state.set(p, { d: reduce ? 1 : 0, flashed: false, stage: -1 }));
  const STAGES = ['Brief', 'Requirements', 'Design', 'Build', 'Test'];
  const flash = document.querySelector<HTMLElement>('.flash');

  const developPhotos = () => {
    const vh = innerHeight;
    for (const p of photos) {
      const s = state.get(p)!;
      const cap = Number(p.dataset.cap || 1);
      const r = p.getBoundingClientRect();
      const center = r.top + r.height / 2;
      const raw = reduce ? 1 : Math.max(0, Math.min(1, (vh * 1.1 - center) / (vh * 0.5)));
      const d = Math.min(cap, Math.max(s.d, raw));
      if (!s.flashed && raw > 0.04 && r.bottom > 0) {
        s.flashed = true;
        if (!reduce && flash) {
          flash.animate([{ opacity: 0 }, { opacity: 0.32, offset: 0.25 }, { opacity: 0 }], { duration: 280, easing: 'ease-out' });
        }
      }
      if (d !== s.d || s.stage < 0) {
        s.d = d;
        const murk = p.querySelector<HTMLElement>('[data-murk]');
        const tint = p.querySelector<HTMLElement>('[data-tint]');
        if (murk) murk.style.opacity = String((1 - d) * 0.94);
        if (tint) tint.style.opacity = String(Math.sin(d * Math.PI) * 0.28);
        const stage = d >= 1 ? 5 : Math.min(4, Math.floor(d * 5));
        if (stage !== s.stage) {
          s.stage = stage;
          const el = p.querySelector<HTMLElement>('[data-stage]');
          if (el) {
            if (cap < 1) el.textContent = d >= cap ? 'Still developing' : `Developing: ${STAGES[stage].toLowerCase()}`;
            else el.textContent = stage === 5 ? 'Shipped' : `Developing: ${STAGES[stage].toLowerCase()}`;
          }
        }
      }
    }
  };

  let ticking = false;
  let current = start;
  const update = () => {
    ticking = false;
    const probe = scrollY + innerHeight * 0.5;
    let i = 0;
    while (i < centers.length - 1 && probe >= centers[i + 1]) i++;
    let h: number;
    if (probe <= centers[0]) h = stops[0];
    else if (i >= centers.length - 1) h = stops[stops.length - 1];
    else {
      const t = (probe - centers[i]) / (centers[i + 1] - centers[i]);
      h = reduce ? stops[t < 0.5 ? i : i + 1] : storyHour(stops, i, t);
    }
    if (h !== current) {
      current = h;
      engine.setHour(h);
      showHour(h);
    }
    developPhotos();
  };
  const request = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };

  measure();
  update();
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', () => { measure(); request(); }, { passive: true });
  document.fonts?.ready.then(() => { measure(); request(); });
  addEventListener('load', () => { measure(); request(); });

  // Shareable hour: #8am style hashes are not needed; scene ids already deep-link.
}

// ---- Credits: flip a photo to its liner notes. ----
function initFlip() {
  document.querySelectorAll<HTMLButtonElement>('[data-flip]').forEach((btn) => {
    const scene = btn.closest('[data-scene], [data-photo-host]');
    const photo = scene?.querySelector<HTMLElement>('[data-photo]');
    if (!photo) return;
    const front = photo.querySelector<HTMLElement>('[data-front]');
    const back = photo.querySelector<HTMLElement>('[data-back]');
    const set = (on: boolean) => {
      photo.classList.toggle('is-flipped', on);
      btn.setAttribute('aria-pressed', String(on));
      btn.textContent = on ? 'Show photo' : 'Credits';
      if (back) { back.inert = !on; back.setAttribute('aria-hidden', String(!on)); }
      if (front) { front.inert = on; front.setAttribute('aria-hidden', String(on)); }
    };
    btn.addEventListener('click', () => set(!photo.classList.contains('is-flipped')));
    photo.addEventListener('click', (e) => {
      if ((e.target as HTMLElement).closest('a')) return;
      set(!photo.classList.contains('is-flipped'));
    });
  });
}

// Header mark: the frame holding the sky at this hour.
function markInline(h: number) {
  return frameMarkSvg(wrap(h), 26);
}
