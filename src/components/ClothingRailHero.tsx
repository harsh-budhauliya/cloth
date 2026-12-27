import React, {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';

export type GarmentKind = 'tee' | 'knit' | 'hoodie' | 'shirt' | 'jacket' | 'coat';
export type HangerMaterial = 'wood' | 'matte' | 'none';

export interface RailGarmentItem {
  id: string;
  name: string;
  kind?: GarmentKind;
  hangerType?: 'shoulder' | 'clamp';
  hangerSpan?: number;
  color?: string;
  trim?: string;
  tag?: string;
  description?: string;
  details?: string[];
  image: string;
  backImage?: string;
  sideImage?: string;
  edition?: string;
  category?: string;
}

export interface ClothingRailLabels {
  front: string;
  back: string;
  close: string;
  show: string;
}

interface ClothingRailHeroProps extends React.HTMLAttributes<HTMLElement> {
  items: RailGarmentItem[];
  eyebrow?: string;
  heading?: string;
  caption?: string;
  action?: React.ReactNode;
  autoplay?: boolean;
  interval?: number;
  hanger?: HangerMaterial;
  labels?: ClothingRailLabels;
  onOpenChange?: (index: number | null) => void;
  onReserveItem?: (item: RailGarmentItem) => void;
}

const VIEW_W = 200;
const VIEW_H = 310;
const RATIO = VIEW_W / VIEW_H;
const HOOK_Y = 4;
const RAIL_R = 4.6;
const SIDE_ANGLE = -70;
const PERSPECTIVE = 1100;
const GAP_RATIO = 0.035;
const MAX_H = 400;
const MIN_H_RAIL = 200;
const CAROUSEL_MAX_H = 340;
const DEFAULT_LABELS: ClothingRailLabels = {
  front: 'Front',
  back: 'Back',
  close: 'Close',
  show: 'Show',
};

const KINDS: Record<GarmentKind, { hem: number; width: number }> = {
  tee: { hem: 240, width: 0.23 },
  knit: { hem: 232, width: 0.25 },
  hoodie: { hem: 234, width: 0.33 },
  shirt: { hem: 244, width: 0.25 },
  jacket: { hem: 234, width: 0.27 },
  coat: { hem: 296, width: 0.27 },
};

const HOOK_PATH =
  'M100,36 L100,-0.4 C100,-3.4 102.2,-4.2 103.9,-2.8 C104.9,-2 105.4,-1.2 105.6,-0.2';
const HOOK_HI_PATH =
  'M99.5,30 L99.5,-0.2 C99.5,-2.4 101,-3.2 102.4,-2.6';

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function lambert(deg: number) {
  const rad = (deg * Math.PI) / 180;
  return 0.66 + 0.34 * Math.max(0, Math.sin(rad) * 0.42 + Math.cos(rad) * 0.91);
}

function footprint(h: number, turn: number, sideWidth = 0.4) {
  const t = clamp(1 - turn / SIDE_ANGLE, 0, 1);
  const s = t * t * (3 - 2 * t);
  return h * RATIO * (sideWidth + (0.94 - sideWidth) * s);
}

interface SimState {
  x: number[];
  vx: number[];
  tx: number[];
  px: number[];
  turn: number[];
  vturn: number[];
  tturn: number[];
  swing: number[];
  vswing: number[];
  tag: number[];
  vtag: number[];
  drag: number;
  grab: number;
  free: number;
  last: number;
  raf: number;
}

function emptySim(): SimState {
  return {
    x: [],
    vx: [],
    tx: [],
    px: [],
    turn: [],
    vturn: [],
    tturn: [],
    swing: [],
    vswing: [],
    tag: [],
    vtag: [],
    drag: -1,
    grab: 0,
    free: 0,
    last: 0,
    raf: 0,
  };
}

function RailDefs({ uid }: { uid: string }) {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute" focusable="false">
      <defs>
        <linearGradient id={`${uid}-wood`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="color-mix(in oklab, sienna 55%, white)" />
          <stop offset="0.45" stopColor="color-mix(in oklab, sienna 80%, black)" />
          <stop offset="1" stopColor="color-mix(in oklab, sienna 45%, black)" />
        </linearGradient>
        <linearGradient
          id={`${uid}-woodgrain`}
          gradientUnits="userSpaceOnUse"
          spreadMethod="repeat"
          x1="0"
          x2="11"
          y1="0"
          y2="0.6"
        >
          <stop offset="0" stopColor="black" stopOpacity="0" />
          <stop offset="0.45" stopColor="black" stopOpacity="0.16" />
          <stop offset="0.6" stopColor="white" stopOpacity="0.08" />
          <stop offset="1" stopColor="black" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-chrome`} gradientUnits="userSpaceOnUse" x1="98.5" x2="101.7" y1="0" y2="0">
          <stop offset="0" stopColor="color-mix(in oklab, white 45%, gray)" />
          <stop offset="0.35" stopColor="white" />
          <stop offset="0.78" stopColor="color-mix(in oklab, gray 65%, black)" />
          <stop offset="1" stopColor="color-mix(in oklab, gray 75%, white)" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function ChromeHook({ uid }: { uid: string }) {
  return (
    <>
      <path
        d={HOOK_PATH}
        fill="none"
        stroke="black"
        strokeOpacity="0.28"
        strokeWidth="3.4"
        strokeLinecap="round"
        transform="translate(0.9 1.1)"
      />
      <path
        d={HOOK_PATH}
        fill="none"
        stroke={`url(#${uid}-chrome)`}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d={HOOK_HI_PATH}
        fill="none"
        stroke="white"
        strokeOpacity="0.6"
        strokeWidth="0.6"
        strokeLinecap="round"
      />
      <ellipse cx="105.9" cy="0.6" rx="1.9" ry="0.9" fill="black" fillOpacity="0.4" />
      <rect x="96" y="27" width="8" height="9" rx="2" fill={`url(#${uid}-chrome)`} />
      <rect x="97.2" y="28.2" width="2" height="6.6" rx="1" fill="white" fillOpacity="0.5" />
    </>
  );
}

function HangerSvg({
  uid,
  material,
  hangerType = 'shoulder',
  span = 42,
}: {
  uid: string;
  material: HangerMaterial;
  hangerType?: 'shoulder' | 'clamp';
  span?: number;
}) {
  if (material === 'none') return null;
  const stroke = material === 'wood' ? `url(#${uid}-wood)` : 'currentColor';
  const s = clamp(span, 24, 54);
  const endY = Math.round(36 + s * 0.34);
  const ctrlX = Math.round(s * 0.5);
  const shoulderArc = `M${100 - s},${endY} Q${100 - ctrlX},38 100,36 Q${100 + ctrlX},38 ${100 + s},${endY}`;
  const shoulderHi = `M${100 - s + 2},${endY - 2} Q${100 - ctrlX},35.5 100,33.5 Q${100 + ctrlX},35.5 ${100 + s - 2},${endY - 2}`;

  if (hangerType === 'clamp') {
    return (
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        preserveAspectRatio="xMidYMin meet"
        className={`pointer-events-none absolute inset-0 size-full overflow-visible ${
          material === 'matte' ? 'text-foreground/85' : ''
        }`}
      >
        {/* Horizontal wooden trouser bar */}
        <line
          x1="62"
          y1="39"
          x2="138"
          y2="39"
          stroke="black"
          strokeOpacity="0.22"
          strokeWidth="7.5"
          strokeLinecap="round"
          transform="translate(0.5 1.4)"
        />
        <line x1="62" y1="39" x2="138" y2="39" stroke={stroke} strokeWidth="6.5" strokeLinecap="round" />
        {material === 'wood' && (
          <line
            x1="62"
            y1="39"
            x2="138"
            y2="39"
            stroke={`url(#${uid}-woodgrain)`}
            strokeWidth="6.5"
            strokeLinecap="round"
          />
        )}
        <ChromeHook uid={uid} />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      preserveAspectRatio="xMidYMin meet"
      className={`pointer-events-none absolute inset-0 size-full overflow-visible ${
        material === 'matte' ? 'text-foreground/85' : ''
      }`}
    >
      <path
        d={shoulderArc}
        fill="none"
        stroke="black"
        strokeOpacity="0.25"
        strokeWidth="9.5"
        strokeLinecap="round"
        transform="translate(0.6 1.6)"
      />
      <path d={shoulderArc} fill="none" stroke={stroke} strokeWidth="8.5" strokeLinecap="round" />
      {material === 'wood' && (
        <path
          d={shoulderArc}
          fill="none"
          stroke={`url(#${uid}-woodgrain)`}
          strokeWidth="8.5"
          strokeLinecap="round"
        />
      )}
      <path
        d={shoulderHi}
        fill="none"
        stroke="white"
        strokeOpacity={material === 'wood' ? 0.3 : 0.14}
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <ChromeHook uid={uid} />
    </svg>
  );
}

function ClampClipsSvg({ uid }: { uid: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      preserveAspectRatio="xMidYMin meet"
      className="pointer-events-none absolute inset-0 size-full overflow-visible"
    >
      {[72, 128].map((cx) => (
        <g key={cx}>
          <rect x={cx - 4} y="34" width="8" height="16" rx="1.6" fill="black" fillOpacity="0.25" transform="translate(0.6 1)" />
          <rect x={cx - 4} y="34" width="8" height="16" rx="1.6" fill={`url(#${uid}-chrome)`} />
          <rect x={cx - 2.4} y="36" width="2" height="11" rx="0.8" fill="white" fillOpacity="0.55" />
          <rect x={cx - 5} y="44.5" width="10" height="4.5" rx="1" fill="#3a3a3e" />
        </g>
      ))}
    </svg>
  );
}

function GarmentPhoto({ src, alt }: { src: string; alt: string }) {
  return (
    <img
      src={src}
      alt={alt}
      draggable={false}
      loading="eager"
      decoding="async"
      className="pointer-events-none absolute inset-0 size-full select-none object-contain object-top"
    />
  );
}

function DetailDialog({
  uid,
  item,
  index,
  total,
  hanger,
  labels,
  reduced,
  source,
  onLift,
  onClose,
  onReserve,
}: {
  uid: string;
  item: RailGarmentItem;
  index: number;
  total: number;
  hanger: HangerMaterial;
  labels: ClothingRailLabels;
  reduced: boolean;
  source: () => DOMRect | null;
  onLift: (active: boolean) => void;
  onClose: () => void;
  onReserve?: (item: RailGarmentItem) => void;
}) {
  const backdropRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [side, setSide] = useState<'front' | 'back'>('front');
  const [entered, setEntered] = useState(false);
  const closingRef = useRef(false);

  const rotRef = useRef({
    value: 0,
    target: 0,
    velocity: 0,
    raf: 0,
    last: 0,
    dragging: false,
    startX: 0,
    startAngle: 0,
  });

  const titleId = `${uid}-detail-title`;

  const spinLoop = useCallback(() => {
    const r = rotRef.current;
    const node = cardRef.current;

    const tick = (now: number) => {
      const dt = r.last ? Math.min(0.034, (now - r.last) / 1000) : 1 / 60;
      r.last = now;
      const accel = -90 * (r.value - r.target) - 2 * Math.sqrt(90) * 0.82 * r.velocity;
      r.velocity += accel * dt;
      r.value += r.velocity * dt;
      if (node) {
        node.style.transform = `rotateY(${r.value.toFixed(2)}deg)`;
      }
      if (Math.abs(r.value - r.target) < 0.05 && Math.abs(r.velocity) < 0.05) {
        r.value = r.target;
        if (node) node.style.transform = `rotateY(${r.value}deg)`;
        r.raf = 0;
        r.last = 0;
        return;
      }
      r.raf = requestAnimationFrame(tick);
    };

    if (reduced) {
      r.value = r.target;
      if (node) node.style.transform = `rotateY(${r.value}deg)`;
      return;
    }
    if (!r.raf) {
      r.raf = requestAnimationFrame(tick);
    }
  }, [reduced]);

  const flipTo = useCallback(
    (nextSide: 'front' | 'back') => {
      const r = rotRef.current;
      const base = Math.round(r.value / 360) * 360;
      r.target = base + (nextSide === 'back' ? 180 : 0);
      if (Math.abs(r.target - r.value) > 180) {
        r.target -= 360 * Math.sign(r.target - r.value);
      }
      setSide(nextSide);
      spinLoop();
    },
    [spinLoop]
  );

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const rect = source();
    closeBtnRef.current?.focus({ preventScroll: true });
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let anim: Animation | null = null;
    if (stage && rect && !reduced && rect.width > 0) {
      const cur = stage.getBoundingClientRect();
      const scale = rect.height / cur.height;
      const dx = rect.left + rect.width / 2 - (cur.left + cur.width / 2);
      const dy = rect.top - cur.top;
      const arc = Math.min(90, Math.abs(dy) * 0.25 + 30);
      onLift(true);
      anim = stage.animate(
        [
          { transform: `translate(${dx}px, ${dy}px) scale(${scale})` },
          {
            transform: `translate(${dx * 0.4}px, ${dy * 0.4 - arc}px) scale(${((scale + 1) / 2) * 1.03}) rotate(${
              dx > 0 ? -2.5 : 2.5
            }deg)`,
            offset: 0.5,
          },
          { transform: 'none' },
        ],
        { duration: 680, easing: 'cubic-bezier(.22,.85,.3,1)' }
      );
    }

    const raf = requestAnimationFrame(() => setEntered(true));
    return () => {
      cancelAnimationFrame(raf);
      anim?.cancel();
      document.body.style.overflow = prevOverflow;
      cancelAnimationFrame(rotRef.current.raf);
      onLift(false);
    };
  }, [source, reduced, onLift]);

  const handleClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    setEntered(false);
    const stage = stageRef.current;
    const rect = source();
    if (!stage || !rect || reduced || rect.width === 0) {
      onClose();
      return;
    }
    const cur = stage.getBoundingClientRect();
    const scale = rect.height / cur.height;
    const dx = rect.left + rect.width / 2 - (cur.left + cur.width / 2);
    const dy = rect.top - cur.top;
    const anim = stage.animate(
      [
        { transform: 'none' },
        { transform: `translate(${dx * 0.6}px, ${dy * 0.6 - 30}px) scale(${(scale + 1) / 2})`, offset: 0.55 },
        { transform: `translate(${dx}px, ${dy}px) scale(${scale})` },
      ],
      { duration: 560, easing: 'cubic-bezier(.45,0,.55,1)', fill: 'forwards' }
    );
    anim.onfinish = () => onClose();
  }, [source, reduced, onClose]);

  useEffect(() => {
    const onDocKey = (e: KeyboardEvent) => {
      const root = backdropRef.current;
      if (!root || root.contains(e.target as Node)) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        handleClose();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        flipTo(side === 'front' ? 'back' : 'front');
      }
    };
    document.addEventListener('keydown', onDocKey);
    return () => document.removeEventListener('keydown', onDocKey);
  }, [handleClose, flipTo, side]);

  const onDialogKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      handleClose();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      flipTo(side === 'front' ? 'back' : 'front');
    }
  };

  return createPortal(
    <div
      ref={backdropRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-6 text-foreground"
      onKeyDown={onDialogKey}
    >
      <div
        aria-hidden="true"
        onClick={handleClose}
        className={`absolute inset-0 bg-background/90 backdrop-blur-xl transition-opacity duration-300 motion-reduce:transition-none ${
          entered ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <button
        ref={closeBtnRef}
        type="button"
        onClick={handleClose}
        className={`absolute right-5 top-5 z-10 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium tracking-wide text-muted-foreground outline-none transition-[opacity,color] duration-300 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring cursor-pointer ${
          entered ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {labels.close}
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="size-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          <path d="M3 3l10 10M13 3L3 13" />
        </svg>
      </button>

      <div className="relative grid w-full max-w-5xl items-center gap-8 pt-4 md:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
        <div
          ref={stageRef}
          className="relative mx-auto aspect-[200/310] h-[min(62vh,560px)] max-h-full origin-top"
        >
          <div
            aria-hidden="true"
            className="absolute left-1/2 h-[40vh] w-[3px] -translate-x-1/2 rounded-full"
            style={{
              background:
                'linear-gradient(to right, color-mix(in oklab, var(--color-muted-foreground) 50%, white), var(--color-muted-foreground), color-mix(in oklab, var(--color-muted-foreground) 50%, black))',
              top: `calc(-40vh + ${(HOOK_Y / VIEW_H) * 100}%)`,
            }}
          />

          <div
            className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing"
            style={{ perspective: '1400px' }}
            onPointerDown={(e) => {
              const r = rotRef.current;
              r.dragging = true;
              r.startX = e.clientX;
              r.startAngle = r.value;
              cancelAnimationFrame(r.raf);
              r.raf = 0;
              r.last = 0;
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              const r = rotRef.current;
              if (!r.dragging) return;
              r.value = clamp(r.startAngle + (e.clientX - r.startX) * 0.45, r.startAngle - 220, r.startAngle + 220);
              if (cardRef.current) {
                cardRef.current.style.transform = `rotateY(${r.value.toFixed(2)}deg)`;
              }
            }}
            onPointerUp={() => {
              const r = rotRef.current;
              if (!r.dragging) return;
              r.dragging = false;
              const norm = ((r.value % 360) + 360) % 360;
              flipTo(norm > 90 && norm < 270 ? 'back' : 'front');
            }}
            onPointerCancel={() => {
              rotRef.current.dragging = false;
              flipTo(side);
            }}
          >
            <div ref={cardRef} className="absolute inset-0 [transform-style:preserve-3d]">
              {(['front', 'back'] as const).map((face) => (
                <div
                  key={face}
                  className="absolute inset-0 [backface-visibility:hidden]"
                  style={{
                    transform: face === 'back' ? 'rotateY(180deg)' : undefined,
                  }}
                >
                  <HangerSvg
                    uid={uid}
                    material={hanger}
                    hangerType={item.hangerType}
                    span={item.hangerSpan}
                  />
                  <GarmentPhoto
                    src={(face === 'back' ? item.backImage : undefined) ?? item.image}
                    alt={face === 'front' ? item.name : ''}
                  />
                  {hanger !== 'none' && item.hangerType === 'clamp' && <ClampClipsSvg uid={uid} />}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          className={`flex flex-col gap-3 text-center transition-[opacity,transform] delay-150 duration-500 motion-reduce:transition-none md:text-left ${
            entered ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
          }`}
        >
          <p className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground">
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            {item.tag ? ` · ${item.tag}` : ''}
          </p>

          <h3 id={titleId} className="text-2xl font-medium tracking-tight sm:text-3xl">
            {item.name}
          </h3>

          {item.description && (
            <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
          )}

          {item.details && item.details.length > 0 && (
            <ul className="flex flex-wrap justify-center gap-2 md:justify-start">
              {item.details.map((d) => (
                <li
                  key={d}
                  className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                >
                  {d}
                </li>
              ))}
            </ul>
          )}

          <div
            role="group"
            aria-label={`${labels.front} / ${labels.back}`}
            className="mt-2 inline-flex justify-center gap-6 md:justify-start"
          >
            {(['front', 'back'] as const).map((face) => (
              <button
                key={face}
                type="button"
                aria-pressed={side === face}
                onClick={() => flipTo(face)}
                className={`relative pb-1.5 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring cursor-pointer ${
                  side === face ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {face === 'front' ? labels.front : labels.back}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-px origin-left bg-foreground transition-transform duration-300 motion-reduce:transition-none ${
                    side === face ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            ))}
          </div>

          {onReserve && (
            <div className="pt-2 flex justify-center md:justify-start">
              <button
                type="button"
                onClick={() => {
                  onReserve(item);
                  handleClose();
                }}
                className="rounded-full bg-foreground px-5 py-2.5 text-xs font-medium tracking-wide text-background shadow-sm transition-[transform,box-shadow] hover:-translate-y-px hover:shadow-md cursor-pointer"
              >
                Reserve 1/1 Piece
              </button>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}

export function ClothingRailHero({
  items,
  eyebrow,
  heading,
  caption,
  action,
  autoplay = true,
  interval = 2600,
  hanger = 'wood',
  labels = DEFAULT_LABELS,
  onOpenChange,
  onReserveItem,
  className,
  ...rest
}: ClothingRailHeroProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const count = items.length;

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const swingRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const turnRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const sideRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const drapeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const shadeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const shadowRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const tagRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const simRef = useRef<SimState>(emptySim());
  const [size, setSize] = useState({ width: 0, h: 300, carousel: false });
  const [active, setActive] = useState<number | null>(null);
  const [focusIdx, setFocusIdx] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [reduced, setReduced] = useState(false);
  const [auto, setAuto] = useState(autoplay);
  const [hiddenIdx, setHiddenIdx] = useState<number | null>(null);

  const returnFocusRef = useRef<number | null>(null);
  const clickIdxRef = useRef(-1);
  const ptrRef = useRef({
    id: -1,
    index: -1,
    x: 0,
    y: 0,
    t: 0,
    moved: false,
    kind: '',
    swipe: 0,
    lastX: 0,
    lastT: 0,
    v: 0,
  });

  const sideWidths = useMemo(
    () => items.map((item) => (item.sideImage ? 0.3 : KINDS[item.kind ?? 'jacket'].width)),
    [items]
  );

  const latestRef = useRef({
    active: null as number | null,
    size,
    reduced,
    count,
    openIndex: null as number | null,
    carouselIndex: 0,
    sideWidths,
  });

  latestRef.current = {
    ...latestRef.current,
    active,
    size,
    reduced,
    count,
    openIndex,
    sideWidths,
  };

  const carouselActive = size.carousel ? active ?? latestRef.current.carouselIndex : null;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    setAuto(autoplay);
  }, [autoplay]);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const measure = (w: number) => {
      const avgSide =
        latestRef.current.sideWidths.reduce((a, b) => a + b, 0) /
        Math.max(1, latestRef.current.sideWidths.length);
      const sideSpace = footprint(1, SIDE_ANGLE, avgSide) + GAP_RATIO;
      const frontSpace = footprint(1, 0, avgSide) + GAP_RATIO;
      const hRail = (w - 24) / (count * sideSpace + (frontSpace - sideSpace));
      const isCarousel = hRail < MIN_H_RAIL;
      const h = isCarousel ? Math.min(CAROUSEL_MAX_H, Math.max(220, w * 0.86)) : Math.min(MAX_H, hRail);
      setSize((prev) =>
        Math.abs(prev.width - w) < 0.5 && prev.carousel === isCarousel && Math.abs(prev.h - h) < 0.5
          ? prev
          : { width: w, h: Math.round(h), carousel: isCarousel }
      );
    };

    measure(stage.clientWidth);
    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) measure(entry.contentRect.width);
    });
    ro.observe(stage);
    return () => ro.disconnect();
  }, [count]);

  const computeTargets = useCallback(
    (h: number, width: number, isCarousel: boolean, activeIdx: number | null) => {
      const widths = items.map((_, i) => footprint(h, i === activeIdx ? 0 : SIDE_ANGLE, sideWidths[i]) + h * GAP_RATIO);
      if (isCarousel) {
        const center = activeIdx ?? 0;
        const targets = widths.map(() => 0);
        targets[center] = width / 2;
        for (let i = center + 1; i < widths.length; i++) {
          targets[i] = targets[i - 1] + (widths[i - 1] + widths[i]) / 2;
        }
        for (let i = center - 1; i >= 0; i--) {
          targets[i] = targets[i + 1] - (widths[i + 1] + widths[i]) / 2;
        }
        return targets;
      }
      const totalW = widths.reduce((a, b) => a + b, 0);
      let cursor = (width - totalW) / 2;
      return widths.map((w) => {
        const cx = cursor + w / 2;
        cursor += w;
        return cx;
      });
    },
    [items, sideWidths]
  );

  const paintItem = useCallback((i: number) => {
    const sim = simRef.current;
    const { h } = latestRef.current.size;
    const w = h * RATIO;
    const btn = btnRefs.current[i];
    if (!btn) return;

    const turn = sim.turn[i] ?? SIDE_ANGLE;
    const swing = sim.swing[i] ?? 0;
    btn.style.transform = `translate3d(${((sim.x[i] ?? 0) - w / 2).toFixed(2)}px,0,0)`;

    const sw = swingRefs.current[i];
    if (sw) sw.style.transform = `rotate(${swing.toFixed(3)}deg)`;

    const t = clamp(1 - turn / SIDE_ANGLE, 0, 1);
    const turnNode = turnRefs.current[i];
    const sideNode = sideRefs.current[i];

    if (turnNode) {
      turnNode.style.transform = `perspective(${PERSPECTIVE}px) rotateY(${turn.toFixed(2)}deg)`;
      turnNode.style.opacity = sideNode ? clamp((t - 0.44) / 0.12, 0, 1).toFixed(3) : '1';
    }
    if (sideNode) {
      sideNode.style.opacity = clamp((0.56 - t) / 0.12, 0, 1).toFixed(3);
      sideNode.style.transform = `perspective(${PERSPECTIVE}px) rotateY(${(Math.min(1, t * 2) * -84).toFixed(
        2
      )}deg)`;
    }

    const drape = clamp(-(sim.vswing[i] ?? 0) * 0.018, -5, 5);
    drapeRefs.current[i]?.style.setProperty('--drape', `${drape.toFixed(3)}deg`);
    shadeRefs.current[i]?.style.setProperty('--shade', (1 - lambert(turn)).toFixed(3));

    const shadow = shadowRefs.current[i];
    if (shadow) {
      shadow.style.transform = `translate3d(${(w * 0.05).toFixed(1)}px, ${(h * 0.035).toFixed(
        1
      )}px, 0) scaleX(${Math.max(0.12, Math.abs(Math.cos((turn * Math.PI) / 180))).toFixed(3)})`;
    }

    const tag = tagRefs.current[i];
    if (tag) {
      tag.style.transform = `rotate(${(-12 + (sim.tag[i] ?? 0)).toFixed(2)}deg)`;
    }
  }, []);

  const stepSim = useCallback(
    (now: number) => {
      const sim = simRef.current;
      const n = latestRef.current.count;
      const dt = sim.last ? Math.min(0.034, (now - sim.last) / 1000) : 1 / 60;
      sim.last = now;

      const { h, width, carousel } = latestRef.current.size;
      let moving = false;
      const subSteps = 2;
      const sdt = dt / subSteps;

      for (let s = 0; s < subSteps; s++) {
        for (let i = 0; i < n; i++) {
          const prevVx = sim.vx[i] ?? 0;
          if (i !== sim.drag) {
            const settled = now > sim.free;
            const k = settled ? 130 : 0;
            const damp = settled ? 2 * Math.sqrt(130) * 0.86 : 3.2;
            const ax = -k * ((sim.x[i] ?? 0) - (sim.tx[i] ?? 0)) - damp * prevVx;
            sim.vx[i] = prevVx + ax * sdt;
            sim.x[i] = (sim.x[i] ?? 0) + (sim.vx[i] ?? 0) * sdt;
          }
          const accelX = ((sim.vx[i] ?? 0) - prevVx) / sdt;
          const aTurn = -150 * ((sim.turn[i] ?? 0) - (sim.tturn[i] ?? 0)) - 2 * Math.sqrt(150) * 0.78 * (sim.vturn[i] ?? 0);
          sim.vturn[i] = (sim.vturn[i] ?? 0) + aTurn * sdt;
          sim.turn[i] = (sim.turn[i] ?? 0) + (sim.vturn[i] ?? 0) * sdt;

          const aSwing =
            -24 * (sim.swing[i] ?? 0) - 2.1 * (sim.vswing[i] ?? 0) - clamp(accelX, -6000, 6000) * 0.0045;
          sim.vswing[i] = (sim.vswing[i] ?? 0) + aSwing * sdt;
          sim.swing[i] = clamp((sim.swing[i] ?? 0) + (sim.vswing[i] ?? 0) * sdt, -12, 12);

          const aTag =
            -46 * ((sim.tag[i] ?? 0) - (sim.swing[i] ?? 0) * 0.6) - 3.4 * (sim.vtag[i] ?? 0) - (sim.vswing[i] ?? 0) * 0.9;
          sim.vtag[i] = (sim.vtag[i] ?? 0) + aTag * sdt;
          sim.tag[i] = clamp((sim.tag[i] ?? 0) + (sim.vtag[i] ?? 0) * sdt, -30, 30);
        }

        // Hanger collision solver along the rail
        for (let pass = 0; pass < 2; pass++) {
          for (let i = 0; i < n - 1; i++) {
            const xi = sim.x[i] ?? 0;
            const xj = sim.x[i + 1] ?? 0;
            const minGap =
              (footprint(h, sim.turn[i] ?? SIDE_ANGLE, latestRef.current.sideWidths[i]) +
                footprint(h, sim.turn[i + 1] ?? SIDE_ANGLE, latestRef.current.sideWidths[i + 1])) /
                2 +
              h * 0.012;
            const overlap = minGap - (xj - xi);
            if (overlap <= 0) continue;

            if (i === sim.drag) sim.x[i + 1] = xj + overlap;
            else if (i + 1 === sim.drag) sim.x[i] = xi - overlap;
            else {
              sim.x[i] = xi - overlap / 2;
              sim.x[i + 1] = xj + overlap / 2;
            }

            const vi = sim.vx[i] ?? 0;
            const vj = sim.vx[i + 1] ?? 0;
            if (vi > vj) {
              const avg = (vi + vj) / 2;
              if (i !== sim.drag) sim.vx[i] = avg;
              if (i + 1 !== sim.drag) sim.vx[i + 1] = avg;
            }
          }
        }

        if (!carousel && n > 0) {
          const pad = h * 0.06;
          const minX = pad + footprint(h, sim.turn[0] ?? SIDE_ANGLE, latestRef.current.sideWidths[0]) / 2;
          const maxX = width - pad - footprint(h, sim.turn[n - 1] ?? SIDE_ANGLE, latestRef.current.sideWidths[n - 1]) / 2;
          if ((sim.x[0] ?? 0) < minX) {
            sim.x[0] = minX;
            sim.vx[0] = Math.abs(sim.vx[0] ?? 0) * 0.3;
          }
          if ((sim.x[n - 1] ?? 0) > maxX) {
            sim.x[n - 1] = maxX;
            sim.vx[n - 1] = -Math.abs(sim.vx[n - 1] ?? 0) * 0.3;
          }
        }
      }

      for (let i = 0; i < n; i++) {
        paintItem(i);
        if (
          Math.abs(sim.vx[i] ?? 0) > 0.4 ||
          (now > sim.free && Math.abs((sim.x[i] ?? 0) - (sim.tx[i] ?? 0)) > 0.25) ||
          Math.abs((sim.turn[i] ?? 0) - (sim.tturn[i] ?? 0)) > 0.05 ||
          Math.abs(sim.vturn[i] ?? 0) > 0.05 ||
          Math.abs(sim.swing[i] ?? 0) > 0.02 ||
          Math.abs(sim.vswing[i] ?? 0) > 0.05 ||
          Math.abs(sim.tag[i] ?? 0) > 0.05 ||
          Math.abs(sim.vtag[i] ?? 0) > 0.08
        ) {
          moving = true;
        }
      }

      if (sim.drag >= 0 || now < sim.free) moving = true;

      if (moving) {
        sim.raf = requestAnimationFrame(stepSim);
      } else {
        sim.raf = 0;
        sim.last = 0;
        for (let i = 0; i < n; i++) {
          if (now > sim.free) sim.x[i] = sim.tx[i] ?? 0;
          sim.swing[i] = 0;
          sim.vswing[i] = 0;
          sim.tag[i] = 0;
          sim.vtag[i] = 0;
          paintItem(i);
        }
      }
    },
    [paintItem]
  );

  const wakeSim = useCallback(() => {
    const sim = simRef.current;
    if (latestRef.current.reduced) {
      for (let i = 0; i < latestRef.current.count; i++) {
        sim.x[i] = sim.tx[i] ?? 0;
        sim.turn[i] = sim.tturn[i] ?? SIDE_ANGLE;
        sim.vx[i] = 0;
        sim.vturn[i] = 0;
        sim.swing[i] = 0;
        sim.vswing[i] = 0;
        paintItem(i);
      }
      return;
    }
    if (!sim.raf) {
      sim.last = 0;
      sim.raf = requestAnimationFrame(stepSim);
    }
  }, [paintItem, stepSim]);

  const impulse = useCallback(
    (i: number, dv: number) => {
      const sim = simRef.current;
      if (latestRef.current.reduced || i < 0 || i >= latestRef.current.count) return;
      sim.vswing[i] = (sim.vswing[i] ?? 0) + dv;
      wakeSim();
    },
    [wakeSim]
  );

  useLayoutEffect(() => {
    if (!size.width) return;
    const sim = simRef.current;
    const focusTarget = size.carousel ? active ?? latestRef.current.carouselIndex : active;
    const targets = computeTargets(size.h, size.width, size.carousel, focusTarget);
    const first = sim.x.length !== count;

    for (let i = 0; i < count; i++) {
      sim.tx[i] = (targets[i] ?? 0) + (size.carousel ? ptrRef.current.swipe : 0);
      sim.tturn[i] = i === focusTarget ? 0 : SIDE_ANGLE;
      if (first || reduced) {
        sim.x[i] = sim.tx[i] ?? 0;
        sim.vx[i] = 0;
        sim.px[i] = 0;
        sim.turn[i] = sim.tturn[i] ?? SIDE_ANGLE;
        sim.vturn[i] = 0;
        sim.swing[i] = sim.swing[i] ?? 0;
        sim.vswing[i] = sim.vswing[i] ?? 0;
        sim.tag[i] = 0;
        sim.vtag[i] = 0;
      }
    }

    if (first) {
      sim.x.length = count;
      for (let i = 0; i < count; i++) paintItem(i);
    }
    wakeSim();
  }, [size, active, count, reduced, computeTargets, paintItem, wakeSim]);

  const wavedRef = useRef(false);
  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(sec);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!size.width || !inView || wavedRef.current || reduced) return;
    wavedRef.current = true;
    const timers = items.map((_, i) => window.setTimeout(() => impulse(i, 46 - i * 2.5), 140 + i * 55));
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [size.width, inView, reduced, items, impulse]);

  useEffect(() => {
    return () => {
      cancelAnimationFrame(simRef.current.raf);
      simRef.current.raf = 0;
    };
  }, []);

  useLayoutEffect(() => {
    if (openIndex !== null || hiddenIdx !== null || returnFocusRef.current === null) return;
    const idx = returnFocusRef.current;
    returnFocusRef.current = null;
    btnRefs.current[idx]?.focus({ preventScroll: true });
  }, [openIndex, hiddenIdx]);

  const selectIndex = useCallback(
    (next: number | null) => {
      setActive((prev) => {
        if (prev === next) return prev;
        if (next !== null) {
          impulse(next - 1, -30);
          impulse(next + 1, 30);
        }
        if (prev !== null && prev !== next) {
          impulse(prev - 1, 14);
          impulse(prev + 1, -14);
        }
        if (next !== null) {
          latestRef.current.carouselIndex = next;
        }
        return next;
      });
    },
    [impulse]
  );

  const stopAuto = useCallback(() => setAuto(false), []);

  useEffect(() => {
    if (!auto || reduced || openIndex !== null || count === 0 || !size.width) return;
    let timer = window.setTimeout(
      function advance() {
        const cur = latestRef.current.active;
        selectIndex(cur === null ? 0 : (cur + 1) % latestRef.current.count);
        timer = window.setTimeout(advance, interval);
      },
      active === null ? 1100 : interval
    );
    return () => window.clearTimeout(timer);
  }, [auto, reduced, openIndex, count, interval, size.width, selectIndex, active]);

  const openDetail = useCallback(
    (i: number) => {
      stopAuto();
      setActive(i);
      setOpenIndex(i);
      onOpenChange?.(i);
    },
    [onOpenChange, stopAuto]
  );

  const closeDetail = useCallback(() => {
    setOpenIndex(null);
    onOpenChange?.(null);
  }, [onOpenChange]);

  const nearestAt = (clientX: number, clientY: number): number | null => {
    const stage = stageRef.current;
    if (!stage) return null;
    const rect = stage.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const { h } = latestRef.current.size;
    if (y < 0 || y > h + 46) return null;
    const sim = simRef.current;
    let best: number | null = null;
    let bestDist = Infinity;
    for (let i = 0; i < latestRef.current.count; i++) {
      const half = footprint(h, sim.turn[i] ?? SIDE_ANGLE, latestRef.current.sideWidths[i]) / 2 + 4;
      const dist = Math.abs(x - (sim.x[i] ?? 0));
      if (dist < half && dist < bestDist) {
        best = i;
        bestDist = dist;
      }
    }
    return best;
  };

  const onStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = ptrRef.current;
    const sim = simRef.current;
    const stage = stageRef.current;

    if (p.id === e.pointerId && stage) {
      const dx = e.clientX - p.x;
      const now = performance.now();
      if (!p.moved && Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(e.clientY - p.y)) {
        p.moved = true;
        stopAuto();
        if (stage.isConnected) stage.setPointerCapture(e.pointerId);
        if (!latestRef.current.size.carousel && p.index >= 0) {
          sim.drag = p.index;
          sim.grab = e.clientX - stage.getBoundingClientRect().left - (sim.x[p.index] ?? 0);
        }
      }
      if (p.moved) {
        const vel = (e.clientX - p.lastX) / Math.max(1, now - p.lastT);
        p.v = p.v * 0.6 + vel * 0.4;
        p.lastX = e.clientX;
        p.lastT = now;

        if (sim.drag >= 0) {
          const nx = e.clientX - stage.getBoundingClientRect().left - sim.grab;
          sim.vx[sim.drag] = p.v * 1000;
          sim.x[sim.drag] = nx;
          sim.free = now + 900;
          wakeSim();
        } else if (latestRef.current.size.carousel) {
          p.swipe = dx;
          const targets = computeTargets(
            latestRef.current.size.h,
            latestRef.current.size.width,
            true,
            latestRef.current.active ?? latestRef.current.carouselIndex
          );
          for (let i = 0; i < latestRef.current.count; i++) {
            sim.tx[i] = (targets[i] ?? 0) + dx;
          }
          wakeSim();
        }
      }
      return;
    }

    if (e.pointerType !== 'mouse' || latestRef.current.size.carousel || latestRef.current.openIndex !== null) {
      return;
    }
    const hit = nearestAt(e.clientX, e.clientY);
    const cur = latestRef.current.active;
    if (cur !== null && hit !== cur) {
      const rect = stage?.getBoundingClientRect();
      if (
        rect &&
        Math.abs(e.clientX - rect.left - (sim.x[cur] ?? 0)) < footprint(latestRef.current.size.h, 0) / 2 + 14 &&
        (hit === null || Math.abs(e.clientY - rect.top) < latestRef.current.size.h + 40)
      ) {
        return;
      }
    }
    if (hit !== null) {
      stopAuto();
      selectIndex(hit);
    }
  };

  const onStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const hit = nearestAt(e.clientX, e.clientY);
    const now = performance.now();
    clickIdxRef.current = -1;
    ptrRef.current = {
      id: e.pointerId,
      index: hit ?? -1,
      x: e.clientX,
      y: e.clientY,
      t: now,
      moved: false,
      kind: e.pointerType,
      swipe: 0,
      lastX: e.clientX,
      lastT: now,
      v: 0,
    };
  };

  const finishPointer = (e: React.PointerEvent<HTMLDivElement>, cancelled: boolean) => {
    const p = ptrRef.current;
    if (p.id !== e.pointerId) return;
    const sim = simRef.current;
    const stage = stageRef.current;
    if (stage?.hasPointerCapture(e.pointerId)) {
      stage.releasePointerCapture(e.pointerId);
    }
    ptrRef.current = { ...p, id: -1 };

    if (sim.drag >= 0) {
      sim.drag = -1;
      sim.free = performance.now() + 700;
      wakeSim();
      return;
    }

    if (p.moved && latestRef.current.size.carousel) {
      const dx = e.clientX - p.x;
      const cur = latestRef.current.active ?? latestRef.current.carouselIndex;
      const step = Math.abs(dx) > 40 || Math.abs(p.v) > 0.45 ? (dx < 0 ? 1 : -1) : 0;
      ptrRef.current.swipe = 0;
      selectIndex(clamp(cur + step, 0, latestRef.current.count - 1));
      for (let i = 0; i < latestRef.current.count; i++) {
        impulse(i, clamp(-p.v * 22, -30, 30));
      }
      return;
    }

    if (cancelled || p.moved || p.index < 0) return;
    stopAuto();
    if (p.kind !== 'mouse' && latestRef.current.active !== p.index) {
      selectIndex(p.index);
    } else {
      clickIdxRef.current = p.index;
    }
  };

  const onStageKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    stopAuto();
    const cur = active ?? focusIdx;
    const next =
      e.key === 'Home'
        ? 0
        : e.key === 'End'
        ? count - 1
        : clamp(cur + (e.key === 'ArrowRight' ? 1 : -1), 0, count - 1);
    setFocusIdx(next);
    selectIndex(next);
    btnRefs.current[next]?.focus({ preventScroll: true });
  };

  const activeItem = active === null ? null : items[active];
  const h = size.h;
  const w = h * RATIO;
  const railTop = Math.round(h * 0.07) + 10;
  const railRadius = Math.max(3, Math.round((RAIL_R / VIEW_H) * h * 10) / 10);

  return (
    <section
      {...rest}
      ref={sectionRef}
      data-slot="clothing-rail-hero"
      data-mode={size.carousel ? 'carousel' : 'rail'}
      data-active={active ?? ''}
      aria-roledescription="clothing rail"
      className={`relative isolate w-full overflow-hidden bg-background text-foreground ${className ?? ''}`}
    >
      <RailDefs uid={uid} />

      {/* Subtle studio ambient vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(90% 60% at 50% 45%, color-mix(in oklab, var(--color-foreground) 4%, transparent), transparent 72%)',
        }}
      />

      {(eyebrow || heading) && (
        <header
          className={`relative z-10 flex flex-col items-center gap-2 px-6 pt-8 text-center transition-all duration-700 ease-out motion-reduce:transition-none ${
            inView || reduced ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
          }`}
        >
          {eyebrow && (
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-muted-foreground">
              {eyebrow}
            </p>
          )}
          {heading && (
            <h2 className="text-balance text-2xl font-medium tracking-tight sm:text-3xl">{heading}</h2>
          )}
        </header>
      )}

      <div
        ref={stageRef}
        data-stage="true"
        role="group"
        aria-label={heading ?? 'Clothing rail'}
        className="relative mt-5 w-full touch-pan-y select-none"
        style={{ height: Math.round(railTop + h + h * 0.05 + 12), overflowX: 'clip' }}
        onPointerMove={onStagePointerMove}
        onPointerDown={onStagePointerDown}
        onPointerUp={(e) => finishPointer(e, false)}
        onPointerCancel={(e) => finishPointer(e, true)}
        onPointerLeave={(e) => {
          if (
            e.pointerType === 'mouse' &&
            ptrRef.current.id < 0 &&
            !size.carousel &&
            !document.activeElement?.matches('[data-garment]:focus-visible')
          ) {
            selectIndex(null);
          }
        }}
        onKeyDown={onStageKeyDown}
      >
        {/* Brushed Metallic Rail Bar + Wall Brackets */}
        <div
          aria-hidden="true"
          data-rail="true"
          className="pointer-events-none absolute inset-x-0 z-0"
          style={{ top: railTop - railRadius, height: railRadius * 2 }}
        >
          <div
            className="absolute inset-x-0 h-3 rounded-full bg-foreground/10 blur-[5px]"
            style={{ top: railRadius * 2 + 1 }}
          />
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                'linear-gradient(to bottom, color-mix(in oklab, var(--color-muted-foreground) 35%, white) 0%, white 18%, color-mix(in oklab, var(--color-muted-foreground) 70%, white) 38%, var(--color-muted-foreground) 62%, color-mix(in oklab, var(--color-muted-foreground) 55%, black) 100%)',
              boxShadow: '0 1px 0 color-mix(in oklab, var(--color-foreground) 18%, transparent)',
            }}
          />
          <div
            className="absolute inset-0 rounded-full opacity-40 mix-blend-overlay"
            style={{
              background:
                'repeating-linear-gradient(90deg, transparent 0 2px, color-mix(in oklab, white 40%, transparent) 2px 3px, transparent 3px 7px)',
            }}
          />
          {[0, 1].map((side) => (
            <div
              key={side}
              className="absolute top-1/2 h-7 w-4 -translate-y-1/2 rounded-[3px]"
              style={{
                [side ? 'right' : 'left']: 6,
                background:
                  'linear-gradient(to right, color-mix(in oklab, var(--color-muted-foreground) 60%, white), var(--color-muted-foreground) 55%, color-mix(in oklab, var(--color-muted-foreground) 60%, black))',
                boxShadow: '0 3px 6px color-mix(in oklab, var(--color-foreground) 18%, transparent)',
              }}
            >
              <span className="absolute left-1/2 top-1 size-1 -translate-x-1/2 rounded-full bg-foreground/35" />
              <span className="absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-foreground/35" />
            </div>
          ))}
        </div>

        {/* Hanging Garments */}
        {items.map((item, i) => {
          const isFront = active === i;
          const imgLayerClass = 'inset-0';
          return (
            <button
              key={item.id}
              ref={(el) => {
                btnRefs.current[i] = el;
              }}
              type="button"
              data-garment={i}
              data-front={isFront || undefined}
              tabIndex={i === (active ?? focusIdx) ? 0 : -1}
              aria-label={item.name}
              aria-describedby={`${uid}-caption`}
              aria-pressed={isFront}
              className="absolute left-0 cursor-pointer rounded-xl outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              style={{
                top: railTop - (HOOK_Y / VIEW_H) * h,
                width: w,
                height: h,
                zIndex: isFront ? 30 : 10 + i,
                visibility: hiddenIdx === i ? 'hidden' : undefined,
                transform: `translate3d(${((simRef.current.x[i] ?? 0) - w / 2).toFixed(2)}px,0,0)`,
              }}
              onFocus={() => {
                setFocusIdx(i);
                if (ptrRef.current.id < 0) {
                  stopAuto();
                  selectIndex(i);
                }
              }}
              onClick={(e) => {
                const clicked = clickIdxRef.current;
                clickIdxRef.current = -1;
                if (e.detail === 0 || clicked === i) {
                  openDetail(i);
                }
              }}
            >
              <span
                ref={(el) => {
                  swingRefs.current[i] = el;
                }}
                className="absolute inset-0"
                style={{ transformOrigin: `50% ${(HOOK_Y / VIEW_H) * 100}%` }}
              >
                {/* Cast Wall Shadow */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{ filter: `blur(${Math.max(3, h * 0.022).toFixed(1)}px)` }}
                >
                  <span
                    ref={(el) => {
                      shadowRefs.current[i] = el;
                    }}
                    className={`absolute block bg-black opacity-[0.16] dark:opacity-60 ${imgLayerClass}`}
                    style={{
                      WebkitMask: `url("${item.image}") top center / contain no-repeat`,
                      mask: `url("${item.image}") top center / contain no-repeat`,
                    }}
                  />
                </span>

                {/* 3D Turning Card (Front + Back + Hanger) */}
                <span
                  ref={(el) => {
                    turnRefs.current[i] = el;
                  }}
                  data-turn="true"
                  className="absolute inset-0 rounded-lg [transform-style:preserve-3d]"
                  style={{
                    transform: `perspective(${PERSPECTIVE}px) rotateY(${SIDE_ANGLE}deg)`,
                    opacity: 1,
                  }}
                >
                  {(['front', 'back'] as const).map((face) => (
                    <span
                      key={face}
                      data-face={face}
                      className="absolute inset-0 [backface-visibility:hidden]"
                      style={{ transform: face === 'back' ? 'rotateY(180deg)' : undefined }}
                    >
                      <HangerSvg
                        uid={uid}
                        material={hanger}
                        hangerType={item.hangerType}
                        span={item.hangerSpan}
                      />
                      <span
                        ref={
                          face === 'front'
                            ? (el) => {
                                drapeRefs.current[i] = el;
                              }
                            : undefined
                        }
                        data-drape="true"
                        className="absolute inset-0 origin-top [transform:skewX(var(--drape,0deg))]"
                        style={
                          face === 'back'
                            ? { transform: 'skewX(calc(var(--drape, 0deg) * -1))' }
                            : undefined
                        }
                      >
                        <GarmentPhoto
                          src={(face === 'back' ? item.backImage : undefined) ?? item.image}
                          alt=""
                        />
                        {hanger !== 'none' && item.hangerType === 'clamp' && <ClampClipsSvg uid={uid} />}
                        <span
                          ref={
                            face === 'front'
                              ? (el) => {
                                  shadeRefs.current[i] = el;
                                }
                              : undefined
                          }
                          className={`pointer-events-none absolute bg-black ${imgLayerClass}`}
                          style={{
                            opacity: 'var(--shade, 0.2)',
                            WebkitMask: `url("${
                              (face === 'back' ? item.backImage : undefined) ?? item.image
                            }") top center / contain no-repeat`,
                            mask: `url("${
                              (face === 'back' ? item.backImage : undefined) ?? item.image
                            }") top center / contain no-repeat`,
                          }}
                        />
                      </span>
                    </span>
                  ))}
                </span>

                {/* Paper Price / 1/1 Tag */}
                {item.tag && (
                  <span
                    ref={(el) => {
                      tagRefs.current[i] = el;
                    }}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 origin-top"
                    style={{ top: (32 / VIEW_H) * h, transform: 'rotate(-12deg)' }}
                  >
                    <span className="block h-[14px] w-px translate-x-[3px] bg-foreground/35" />
                    <span className="block -translate-x-1/2 translate-x-[3px] whitespace-nowrap rounded-[3px] border border-foreground/10 bg-card px-1.5 pb-1 pt-2 text-[9px] font-semibold leading-none tracking-wide text-card-foreground shadow-[0_2px_6px_color-mix(in_oklab,var(--color-foreground)_18%,transparent)]">
                      <span className="absolute left-1/2 top-[3px] size-[3px] -translate-x-1/2 rounded-full bg-foreground/30" />
                      {item.tag}
                    </span>
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>

      {size.carousel && count > 1 && (
        <div className="relative z-10 mt-1 flex justify-center gap-1.5" role="group" aria-label={labels.show}>
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-label={`${labels.show} ${item.name}`}
              aria-current={carouselActive === i}
              onClick={() => {
                stopAuto();
                selectIndex(i);
              }}
              className={`h-1.5 rounded-full outline-none transition-[width,background-color] duration-300 focus-visible:ring-2 focus-visible:ring-ring ${
                carouselActive === i ? 'w-6 bg-foreground' : 'w-1.5 bg-foreground/25 hover:bg-foreground/45'
              }`}
            />
          ))}
        </div>
      )}

      <div className="relative z-10 flex flex-col items-center gap-4 px-6 pb-8 pt-4 text-center">
        <div id={`${uid}-caption`} aria-live="polite" className="min-h-[3.25rem]">
          <p
            key={activeItem?.id ?? 'caption'}
            className="animate-in fade-in text-sm font-medium [animation-duration:300ms] motion-reduce:animate-none"
          >
            {activeItem ? activeItem.name : caption}
          </p>
          {activeItem?.description && (
            <p
              key={`${activeItem.id}-d`}
              className="mx-auto mt-1 max-w-[42ch] text-[13px] leading-relaxed text-muted-foreground"
            >
              {activeItem.description}
            </p>
          )}
        </div>
        {action}
      </div>

      {openIndex !== null && items[openIndex] && (
        <DetailDialog
          uid={uid}
          item={items[openIndex]}
          index={openIndex}
          total={count}
          hanger={hanger}
          labels={labels}
          reduced={reduced}
          source={() => turnRefs.current[openIndex]?.getBoundingClientRect() ?? null}
          onLift={(lifting) => setHiddenIdx(lifting ? openIndex : null)}
          onClose={() => {
            const idx = openIndex;
            returnFocusRef.current = idx;
            closeDetail();
            impulse(idx, (idx % 2 ? 1 : -1) * 44);
          }}
          onReserve={onReserveItem}
        />
      )}
    </section>
  );
}
