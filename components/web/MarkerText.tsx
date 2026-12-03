'use client';

/**
 * Adapted from Kokonut UI Marker Text (@dorianbaffier, MIT license)
 * https://kokonutui.com/docs/texts/marker-text
 * Optimized for long-form pages: tight per-stroke mask bounds, rAF-batched
 * layout measurement, and automatic mask removal after stroke animation finishes.
 */

import {
  createContext,
  type ElementType,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';

export type MarkType = 'highlight' | 'underline' | 'circle' | 'box' | 'strike';

export interface MarkProps {
  children: ReactNode;
  type?: MarkType;
  color?: string;
  strokeWidth?: number;
  className?: string;
}

export interface MarkerTextProps {
  children: ReactNode;
  show?: boolean;
  gap?: number;
  onDrawn?: () => void;
  as?: ElementType;
  className?: string;
}

type Pt = [number, number];

interface Rect {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

interface MaskBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface Stroke {
  key: string;
  shape: string;
  pen: string;
  penWidth: number;
  length: number;
  maskBox: MaskBox;
  color: string;
  under: boolean;
  alpha: number;
  delay: number;
  duration: number;
}

interface Entry {
  el: HTMLElement;
  type: MarkType;
  color?: string;
  strokeWidth?: number;
}

const DEFAULT_COLOR: Record<MarkType, string> = {
  highlight: '#fde047',
  underline: '#ea580c',
  circle: '#1e40af',
  box: '#15803d',
  strike: '#dc2626',
};

const PEN_SPEED = 0.9;
const HIGHLIGHT_SPEED = 1.15;
const MIN_MS = 260;
const MAX_MS = 820;
const LINE_GAP = 60;
const PEN_EASE = 'cubic-bezier(0.45, 0.05, 0.25, 1)';

function joinClasses(...parts: Array<string | false | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

function random(seed: number) {
  let n = seed;
  return () => {
    n += 1;
    const x = Math.sin(n * 12.9898 + seed * 78.233) * 43_758.5453;
    return x - Math.floor(x);
  };
}

function hash(text: string) {
  let h = 7;
  for (const char of text) {
    h = (h * 31 + (char.codePointAt(0) ?? 0)) % 1_000_003;
  }
  return h;
}

const r1 = (n: number) => Math.round(n * 10) / 10;

function polyline(points: Pt[]) {
  return points
    .map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${r1(x)} ${r1(y)}`)
    .join('');
}

function lengthOf(points: Pt[]) {
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    total += Math.hypot(
      points[i][0] - points[i - 1][0],
      points[i][1] - points[i - 1][1]
    );
  }
  return total;
}

function boundsOf(points: Pt[], pad: number): MaskBox {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const [x, y] of points) {
    if (x < minX) minX = x;
    if (y < minY) minY = y;
    if (x > maxX) maxX = x;
    if (y > maxY) maxY = y;
  }
  const p = Math.ceil(pad);
  return {
    x: Math.floor(minX - p),
    y: Math.floor(minY - p),
    width: Math.max(1, Math.ceil(maxX - minX + p * 2)),
    height: Math.max(1, Math.ceil(maxY - minY + p * 2)),
  };
}

function outline(points: Pt[], widths: number[]) {
  const left: Pt[] = [];
  const right: Pt[] = [];
  const last = points.length - 1;
  for (let i = 0; i <= last; i++) {
    const prev = points[Math.max(0, i - 1)];
    const next = points[Math.min(last, i + 1)];
    const dx = next[0] - prev[0];
    const dy = next[1] - prev[1];
    const len = Math.hypot(dx, dy) || 1;
    const half = widths[i] / 2;
    const nx = (-dy / len) * half;
    const ny = (dx / len) * half;
    left.push([points[i][0] + nx, points[i][1] + ny]);
    right.push([points[i][0] - nx, points[i][1] - ny]);
  }
  const endCap = r1(widths[last] / 2);
  const startCap = r1(widths[0] / 2);
  const back = right.reverse();
  return `${polyline(left)}A${endCap} ${endCap} 0 0 0 ${r1(back[0][0])} ${r1(
    back[0][1]
  )}${polyline(back).replace('M', 'L')}A${startCap} ${startCap} 0 0 0 ${r1(
    left[0][0]
  )} ${r1(left[0][1])}Z`;
}

function pressure(t: number, base: number) {
  const land = Math.min(1, t / 0.1);
  const lift = Math.min(1, (1 - t) / 0.18);
  return (
    base * (0.45 + 0.55 * Math.sin((land * Math.PI) / 2)) * (0.55 + 0.45 * lift)
  );
}

function wobble(rand: () => number, amp: number) {
  const p1 = rand() * Math.PI * 2;
  const p2 = rand() * Math.PI * 2;
  const f1 = 1 + rand() * 1.5;
  const f2 = 3 + rand() * 3;
  return (t: number) =>
    amp *
    (0.7 * Math.sin(t * f1 * Math.PI + p1) +
      0.3 * Math.sin(t * f2 * Math.PI + p2));
}

function sample(count: number, at: (t: number) => Pt) {
  const points: Pt[] = [];
  for (let i = 0; i <= count; i++) {
    points.push(at(i / count));
  }
  return points;
}

function penStroke(
  points: Pt[],
  width: number,
  key: string,
  color: string
): Omit<Stroke, 'delay' | 'duration'> {
  const widths = points.map((_, i) => pressure(i / (points.length - 1), width));
  return {
    key,
    shape: outline(points, widths),
    pen: polyline(points),
    penWidth: width * 4,
    length: lengthOf(points),
    maskBox: boundsOf(points, Math.max(16, width * 3 + 8)),
    color,
    under: false,
    alpha: 1,
  };
}

function circleStroke(
  box: Rect,
  rand: () => number,
  width: number,
  key: string,
  color: string
) {
  const cx = (box.left + box.right) / 2;
  const cy = (box.top + box.bottom) / 2;
  const rx = (box.right - box.left) / 2 + 8;
  const ry = (box.bottom - box.top) / 2 + 4;
  const tilt = ((rand() - 0.5) * 6 * Math.PI) / 180;
  const start = -Math.PI * (0.62 + rand() * 0.12);
  const sweep = Math.PI * 2 + 0.45 + rand() * 0.2;
  const drift = 0.05 + rand() * 0.04;
  const wave = wobble(rand, 0.025);
  const steps = Math.max(36, Math.round((rx + ry) / 4));
  const points = sample(steps, (t) => {
    const a = start + sweep * t;
    const grow = 1 - drift / 2 + drift * t + wave(t);
    const x = Math.cos(a) * rx * grow;
    const y = Math.sin(a) * ry * grow;
    return [
      cx + x * Math.cos(tilt) - y * Math.sin(tilt),
      cy + x * Math.sin(tilt) + y * Math.cos(tilt),
    ];
  });
  return penStroke(points, width, key, color);
}

function boxStroke(
  box: Rect,
  rand: () => number,
  width: number,
  key: string,
  color: string
) {
  const padX = 5;
  const padY = 3;
  const corners: Pt[] = [
    [box.left - padX - rand() * 2, box.top - padY + (rand() - 0.5) * 2],
    [box.right + padX + rand() * 2, box.top - padY + (rand() - 0.5) * 2],
    [box.right + padX + (rand() - 0.5) * 2, box.bottom + padY + rand() * 2],
    [box.left - padX + (rand() - 0.5) * 2, box.bottom + padY + rand() * 2],
  ];
  const points: Pt[] = [];
  for (let side = 0; side < 4; side++) {
    const a = corners[side];
    const b = corners[(side + 1) % 4];
    const bow = (rand() - 0.5) * 3;
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const nx = -(b[1] - a[1]) / len;
    const ny = (b[0] - a[0]) / len;
    const steps = Math.max(5, Math.round(len / 10));
    for (let s = side === 0 ? 0 : 1; s <= steps; s++) {
      const t = s / steps;
      const lift = Math.sin(t * Math.PI) * bow;
      points.push([
        a[0] + (b[0] - a[0]) * t + nx * lift,
        a[1] + (b[1] - a[1]) * t + ny * lift,
      ]);
    }
  }
  const first = corners[0];
  const second = corners[1];
  const over = 14 / Math.hypot(second[0] - first[0], second[1] - first[1]);
  points.push([
    first[0] + (second[0] - first[0]) * over,
    first[1] + (second[1] - first[1]) * over + 1.5,
  ]);
  return penStroke(points, width, key, color);
}

function strokesFor(
  entry: Entry,
  lines: Rect[],
  seed: number,
  index: number
): Omit<Stroke, 'delay' | 'duration'>[] {
  const rand = random(seed);
  const color = entry.color ?? DEFAULT_COLOR[entry.type];
  const lineHeight = lines[0].bottom - lines[0].top;
  const width =
    entry.strokeWidth ?? Math.min(4.5, Math.max(1.6, lineHeight * 0.085));

  if (entry.type === 'highlight') {
    return lines.map((line, i) => {
      const h = line.bottom - line.top;
      const top = wobble(rand, 0.9);
      const bottom = wobble(rand, 0.9);
      const chisel = h * 0.2;
      const tilt = (rand() - 0.5) * Math.min(3, h * 0.08);
      const x0 = line.left - 3 - rand() * 2;
      const x1 = line.right + 3 + rand() * 3;
      const y0 = line.top + h * 0.08;
      const y1 = line.bottom - h * 0.02;
      const steps = Math.max(5, Math.round((x1 - x0) / 18));
      const edge = (y: number, wave: (t: number) => number, dx: number) =>
        sample(steps, (t) => [
          x0 + dx + (x1 - x0) * t,
          y + wave(t) + tilt * (t - 0.5),
        ]);
      const upper = edge(y0, top, chisel * 0.5);
      const lower = edge(y1, bottom, -chisel * 0.5).reverse();
      const mid = (y0 + y1) / 2;
      const pen: Pt[] = [
        [x0 - chisel, mid],
        [x1 + chisel, mid + tilt * 0.5],
      ];
      return {
        key: `${index}-${i}`,
        shape: `${polyline(upper)}${polyline(lower).replace('M', 'L')}Z`,
        pen: polyline(pen),
        penWidth: h * 1.8,
        length: lengthOf(pen),
        maskBox: boundsOf([...upper, ...lower], Math.max(16, h * 0.6)),
        color,
        under: true,
        alpha: 0.42,
      };
    });
  }

  if (entry.type === 'underline' || entry.type === 'strike') {
    return lines.map((line, i) => {
      const h = line.bottom - line.top;
      const bow = (rand() - 0.5) * 3;
      const slope = (rand() - 0.5) * (entry.type === 'strike' ? 4 : 2.4);
      const wave = wobble(rand, 0.5);
      const x0 = line.left - 2 - rand() * 3;
      const x1 = line.right + 2 + rand() * 4;
      const y =
        entry.type === 'strike'
          ? line.top + h * 0.56
          : line.bottom + Math.max(1, h * 0.04);
      const steps = Math.max(7, Math.round((x1 - x0) / 8));
      const points = sample(steps, (t) => [
        x0 + (x1 - x0) * t,
        y + Math.sin(t * Math.PI) * bow + slope * (t - 0.5) + wave(t),
      ]);
      return penStroke(points, width, `${index}-${i}`, color);
    });
  }

  return lines.map((line, i) =>
    entry.type === 'circle'
      ? circleStroke(line, rand, width, `${index}-${i}`, color)
      : boxStroke(line, rand, width, `${index}-${i}`, color)
  );
}

interface Registry {
  add: (id: string, entry: Entry) => () => void;
}

const MarkerContext = createContext<Registry | null>(null);

export function Mark({
  children,
  type = 'highlight',
  color,
  strokeWidth,
  className,
}: MarkProps) {
  const registry = useContext(MarkerContext);
  const ref = useRef<HTMLElement>(null);
  const id = useId();

  useLayoutEffect(() => {
    if (!(registry && ref.current)) {
      return;
    }
    return registry.add(id, { el: ref.current, type, color, strokeWidth });
  }, [registry, id, type, color, strokeWidth]);

  const Tag = (() => {
    if (type === 'highlight') {
      return 'mark';
    }
    if (type === 'strike') {
      return 's';
    }
    return 'span';
  })();

  return (
    <Tag
      className={joinClasses(
        'marker-mark',
        (type === 'circle' || type === 'box') && 'marker-nowrap',
        className
      )}
      data-mark={type}
      ref={ref}
    >
      {children}
    </Tag>
  );
}

export function MarkerText({
  children,
  show,
  gap = 140,
  onDrawn,
  as: Tag = 'div',
  className,
}: MarkerTextProps) {
  const rootRef = useRef<HTMLElement>(null);
  const entries = useRef(new Map<string, Entry>());
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [seen, setSeen] = useState(false);
  const [armed, setArmed] = useState(false);
  const [settled, setSettled] = useState(false);
  const [reduced, setReduced] = useState(false);
  const lastWidthRef = useRef(0);
  const rafMeasureRef = useRef(0);
  const onDrawnRef = useRef(onDrawn);
  onDrawnRef.current = onDrawn;
  const maskId = useId().replace(/:/g, '');

  const visible = show ?? seen;

  const measure = useCallback(() => {
    const root = rootRef.current;
    if (!root) {
      return;
    }
    const origin = root.getBoundingClientRect();
    lastWidthRef.current = origin.width;
    const order = Array.from(root.querySelectorAll('[data-mark]'));
    const ordered = [...entries.current.values()].sort(
      (a, b) => order.indexOf(a.el) - order.indexOf(b.el)
    );
    const next: Stroke[] = [];
    let clock = 0;
    ordered.forEach((entry, index) => {
      const lines = Array.from(entry.el.getClientRects())
        .filter((r) => r.width > 1)
        .map((r) => ({
          left: r.left - origin.left,
          top: r.top - origin.top,
          right: r.right - origin.left,
          bottom: r.bottom - origin.top,
        }));
      if (lines.length === 0) {
        return;
      }
      const seed = hash(`${entry.el.textContent ?? ''}${index}`);
      const speed = entry.type === 'highlight' ? HIGHLIGHT_SPEED : PEN_SPEED;
      const made = strokesFor(entry, lines, seed, index);
      made.forEach((stroke, i) => {
        const duration = Math.min(
          MAX_MS,
          Math.max(MIN_MS, stroke.length / speed)
        );
        next.push({ ...stroke, delay: clock, duration });
        clock += duration + (i < made.length - 1 ? LINE_GAP : 0);
      });
      clock += gap;
    });
    setStrokes(next);
  }, [gap]);

  const scheduleMeasure = useCallback(() => {
    if (rafMeasureRef.current) return;
    rafMeasureRef.current = window.requestAnimationFrame(() => {
      rafMeasureRef.current = 0;
      measure();
    });
  }, [measure]);

  const scheduleRef = useRef(scheduleMeasure);
  scheduleRef.current = scheduleMeasure;

  const registry = useRef<Registry>({
    add: (id, entry) => {
      entries.current.set(id, entry);
      scheduleRef.current();
      return () => {
        entries.current.delete(id);
        scheduleRef.current();
      };
    },
  });

  useEffect(() => {
    const root = rootRef.current;
    if (!root) {
      return;
    }
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(query.matches);
    const resize = new ResizeObserver((items) => {
      const width = items[0]?.contentRect.width ?? root.getBoundingClientRect().width;
      if (Math.abs(width - lastWidthRef.current) > 0.5) {
        scheduleRef.current();
      }
    });
    resize.observe(root);
    document.fonts?.ready.then(() => scheduleRef.current());

    if (root.getBoundingClientRect().top < window.innerHeight * 0.85) {
      setSeen(true);
      return () => {
        resize.disconnect();
        if (rafMeasureRef.current) {
          cancelAnimationFrame(rafMeasureRef.current);
          rafMeasureRef.current = 0;
        }
      };
    }

    const view = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          view.disconnect();
        }
      },
      { threshold: 0.2, rootMargin: '0px 0px -32px 0px' }
    );
    view.observe(root);
    return () => {
      resize.disconnect();
      view.disconnect();
      if (rafMeasureRef.current) {
        cancelAnimationFrame(rafMeasureRef.current);
        rafMeasureRef.current = 0;
      }
    };
  }, []);

  useEffect(() => {
    if (!visible) {
      setArmed(false);
      setSettled(false);
      return;
    }
    let second = 0;
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => setArmed(true));
    });
    return () => {
      cancelAnimationFrame(first);
      cancelAnimationFrame(second);
    };
  }, [visible]);

  const totalRef = useRef(0);
  totalRef.current = strokes.reduce(
    (end, s) => Math.max(end, s.delay + s.duration),
    0
  );
  const hasStrokes = strokes.length > 0;

  useEffect(() => {
    if (!(armed && hasStrokes)) {
      return;
    }
    if (reduced) {
      setSettled(true);
      onDrawnRef.current?.();
      return;
    }
    const timer = window.setTimeout(() => {
      setSettled(true);
      onDrawnRef.current?.();
    }, totalRef.current + 40);
    return () => window.clearTimeout(timer);
  }, [armed, hasStrokes, reduced]);

  const layer = (under: boolean) => {
    const items = strokes.filter((s) => s.under === under);
    if (items.length === 0) return null;

    // Before visible, keep ink unrendered without allocating offscreen masks.
    if (!visible && !armed) return null;

    // Once animation completes, render pure lightweight paths without <mask>.
    if (settled) {
      return (
        <svg
          aria-hidden="true"
          className={joinClasses(
            'marker-layer',
            under ? 'marker-layer-under' : 'marker-layer-over'
          )}
          height="1"
          width="1"
        >
          {items.map((s) => (
            <path d={s.shape} fill={s.color} fillOpacity={s.alpha} key={s.key} />
          ))}
        </svg>
      );
    }

    return (
      <svg
        aria-hidden="true"
        className={joinClasses(
          'marker-layer',
          under ? 'marker-layer-under' : 'marker-layer-over'
        )}
        height="1"
        width="1"
      >
        {items.map((s) => {
          const id = `${maskId}-${s.key}`;
          return (
            <g key={s.key}>
              <mask
                height={s.maskBox.height}
                id={id}
                maskUnits="userSpaceOnUse"
                width={s.maskBox.width}
                x={s.maskBox.x}
                y={s.maskBox.y}
              >
                <path
                  d={s.pen}
                  fill="none"
                  stroke="white"
                  strokeDasharray={s.length + 1}
                  strokeDashoffset={armed ? 0 : s.length + 1}
                  strokeLinecap={under ? 'butt' : 'round'}
                  strokeLinejoin="round"
                  strokeWidth={s.penWidth}
                  style={{
                    transition:
                      armed && !reduced
                        ? `stroke-dashoffset ${s.duration}ms ${PEN_EASE} ${s.delay}ms`
                        : 'none',
                  }}
                />
              </mask>
              <path
                d={s.shape}
                fill={s.color}
                fillOpacity={s.alpha}
                mask={`url(#${id})`}
              />
            </g>
          );
        })}
      </svg>
    );
  };

  return (
    <MarkerContext.Provider value={registry.current}>
      <Tag className={joinClasses('marker-text-root', className)} ref={rootRef}>
        {layer(true)}
        {children}
        {layer(false)}
      </Tag>
    </MarkerContext.Provider>
  );
}

export function ReplayableNote({
  children,
  gap = 130,
  className,
}: {
  children: ReactNode;
  gap?: number;
  className?: string;
}) {
  const [round, setRound] = useState(0);
  const [done, setDone] = useState(false);

  const replay = () => {
    setDone(false);
    setRound((r) => r + 1);
  };

  return (
    <div className={className}>
      <MarkerText
        gap={gap}
        key={round}
        onDrawn={() => setDone(true)}
        show={round === 0 ? undefined : true}
      >
        {children}
      </MarkerText>
      <div className="note-replay-row">
        <button
          type="button"
          className={`note-replay-btn${done ? ' is-ready' : ''}`}
          disabled={!done}
          onClick={replay}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
          </svg>
          <span>マーカーを引く動きをもう一度見る</span>
        </button>
      </div>
    </div>
  );
}
