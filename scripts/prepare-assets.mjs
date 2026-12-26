import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const RAW_DIR = path.join(ROOT, 'raw_assets');
const OUT_PUBLIC = path.join(ROOT, 'public', 'assets');
const OUT_GARMENTS = path.join(OUT_PUBLIC, 'garments');

const RAIL_W = 600;
const RAIL_H = 930; // Exact 200:310 ratio

const GARMENT_CATALOG = [
  {
    file: 'WhatsApp Image 2026-12-26 at 11.04.39 PM (1).png',
    id: 'hx-02',
    name: 'Solaris Predator Puffer · 1/1',
    category: 'OUTERWEAR',
    kind: 'jacket',
    hangerType: 'shoulder',
    rotateDeg: 0,
    shoulderRatio: 0.21, // tall fox fur collar rises above shoulder line
    edition: '01/01 — ONE OF ONE',
    price: '$3,850',
    material: 'Airbrushed leopard technical shell with oversized silver-tip fox collar and smocked waist.',
    details: ['1/1 Exclusive', 'Silver-Tip Collar', 'Cropped Shell'],
    celebrityFit: 'Editorial / Winter Gala',
    accent: '#c88b3a',
    onRail: true,
  },
  {
    file: 'WhatsApp Image 2026-12-26 at 11.04.40 PM.png',
    id: 'hx-03',
    name: 'Cobalt Fang Shearling · 1/1',
    category: 'OUTERWEAR',
    kind: 'jacket',
    hangerType: 'shoulder',
    rotateDeg: -22,
    shoulderRatio: 0.14,
    edition: '01/01 — RUNWAY SAMPLE',
    price: '$4,600',
    material: 'Electric cobalt dyed shearling with patent calfskin belted waist, cuffs, and gunmetal buckle.',
    details: ['1/1 Exclusive', 'Cobalt Shearling', 'Patent Calfskin'],
    celebrityFit: 'Afterparty / Music Video',
    accent: '#2e6bff',
    onRail: true,
  },
  {
    file: 'WhatsApp Image 2026-12-26 at 11.04.35 PM (1).png',
    id: 'hx-04',
    name: 'Oxblood Moto Blouson · 1/1',
    category: 'OUTERWEAR',
    kind: 'jacket',
    hangerType: 'shoulder',
    rotateDeg: 0,
    shoulderRatio: 0.16,
    edition: '01/01 — BESPOKE ARCHIVE',
    price: '$3,900',
    material: 'Distressed plum nubuck suede with frosted charcoal fur collar and dual strap cinch.',
    details: ['1/1 Exclusive', 'Plum Nubuck', 'Dual Cinch'],
    celebrityFit: 'Backstage / VIP Arrival',
    accent: '#8a2b3f',
    onRail: true,
  },
  {
    file: 'WhatsApp Image 2026-12-26 at 11.04.39 PM.png',
    id: 'hx-06',
    name: 'Snow Lynx Mohair Cardigan · 1/1',
    category: 'KNITWEAR',
    kind: 'knit',
    hangerType: 'shoulder',
    rotateDeg: 0,
    shoulderRatio: 0.14,
    edition: '01/01 — ONE OF ONE',
    price: '$2,950',
    material: 'Brushed alpaca and mohair jacquard with spotted lynx collar and pocket trim.',
    details: ['1/1 Exclusive', 'Alpaca & Mohair', 'Lynx Collar'],
    celebrityFit: 'Paparazzi Street / Studio',
    accent: '#d9d2c5',
    onRail: true,
  },
  {
    file: 'WhatsApp Image 2026-12-26 at 11.04.38 PM (1).png',
    id: 'hx-07',
    name: 'Sanctum Cross Pullover · 1/1',
    category: 'TOPS',
    kind: 'hoodie',
    hangerType: 'shoulder',
    rotateDeg: 0,
    shoulderRatio: 0.16,
    edition: '01/01 — BESPOKE ARCHIVE',
    price: '$2,400',
    material: 'Heavyweight 550gsm obsidian fleece with silver-tip fur collar and gothic appliqué.',
    details: ['1/1 Exclusive', '550gsm Fleece', 'Gothic Appliqué'],
    celebrityFit: 'Award Press / Studio',
    accent: '#c4c9d4',
    onRail: true,
  },
  {
    file: 'WhatsApp Image 2026-12-26 at 11.04.36 PM (2).png',
    id: 'hx-08',
    name: 'Ash Eclipse Fur-Hood Zip · 1/1',
    category: 'OUTERWEAR',
    kind: 'hoodie',
    hangerType: 'shoulder',
    rotateDeg: -16,
    shoulderRatio: 0.25, // big fur hood rises above shoulders
    edition: '01/01 — ONE OF ONE',
    price: '$2,650',
    material: 'Boxy washed charcoal fleece with timberwolf hood trim and distressed cross discharge print.',
    details: ['1/1 Exclusive', 'Timberwolf Hood', 'Washed Charcoal'],
    celebrityFit: 'Private Jet / Off-Duty',
    accent: '#98a3b3',
    onRail: true,
  },
  {
    file: 'WhatsApp Image 2026-12-26 at 11.04.39 PM (2).png',
    id: 'hx-09',
    name: 'Mirage Silk Leopard Shirt · 1/1',
    category: 'TOPS',
    kind: 'shirt',
    hangerType: 'shoulder',
    rotateDeg: 0,
    shoulderRatio: 0.11,
    edition: '01/01 — ATELIER SILK',
    price: '$2,250',
    material: '100% mulberry silk twill with sun-bleached leopard ombré and micro-crystal dusting.',
    details: ['1/1 Exclusive', 'Mulberry Silk', 'Crystal Dust'],
    celebrityFit: 'Cannes / Yacht Soirée',
    accent: '#d6be96',
    onRail: true,
  },
  {
    file: 'WhatsApp Image 2026-12-26 at 11.04.38 PM.png',
    id: 'hx-15',
    name: 'Heretic Houndstooth Polo · 1/1',
    category: 'TOPS',
    kind: 'tee',
    hangerType: 'shoulder',
    rotateDeg: 0,
    shoulderRatio: 0.16,
    edition: '01/01 — ONE OF ONE',
    price: '$1,850',
    material: 'Jet piqué knit with raven feather-fur collar and jacquard inverted cross crest.',
    details: ['1/1 Exclusive', 'Feather-Fur Collar', 'Piqué Knit'],
    celebrityFit: 'Press Junket / Club',
    accent: '#b8b8c2',
    onRail: true,
  },
  {
    file: 'WhatsApp Image 2026-12-26 at 11.04.36 PM.png',
    id: 'hx-16',
    name: 'Monochrome Stripe Fur Polo · 1/1',
    category: 'TOPS',
    kind: 'tee',
    hangerType: 'shoulder',
    rotateDeg: 0,
    shoulderRatio: 0.15,
    edition: '01/01 — ONE OF ONE',
    price: '$1,750',
    material: 'Distressed knit stripe with sable fur collar and raw tonal crest embroidery.',
    details: ['1/1 Exclusive', 'Sable Collar', 'Tonal Crest'],
    celebrityFit: 'Off-Duty Icon',
    accent: '#8c7a65',
    onRail: true,
  },
  {
    file: 'WhatsApp Image 2026-12-26 at 11.04.38 PM (3).png',
    id: 'hx-11',
    name: 'Savanna Bleached Denim · 1/1',
    category: 'DENIM',
    kind: 'coat',
    hangerType: 'clamp',
    rotateDeg: -3,
    shoulderRatio: 0.0,
    backFile: 'WhatsApp Image 2026-12-26 at 11.04.38 PM (2).png',
    edition: '01/01 — ARCHIVE DENIM',
    price: '$3,100',
    material: 'Acid-bleached twill denim with gradient leopard rosette fade and custom copper rivets.',
    details: ['1/1 Exclusive', 'Acid Bleached', 'Leopard Fade'],
    celebrityFit: 'Headliner Stage',
    accent: '#d4a348',
    onRail: true,
  },
  {
    file: 'WhatsApp Image 2026-12-26 at 11.04.41 PM (1).png',
    id: 'hx-01',
    name: 'Nocturne Leopard Selvedge · 1/1',
    category: 'OUTERWEAR',
    kind: 'jacket',
    hangerType: 'shoulder',
    rotateDeg: 0,
    shoulderRatio: 0.14,
    edition: '01/01 — BESPOKE ARCHIVE',
    price: '$4,200',
    material: '14oz raw Japanese black denim with faux lynx fur collar & cuffs and raised chenille script.',
    details: ['1/1 Exclusive', '14oz Raw Denim', 'Lynx Fur Trim'],
    celebrityFit: 'Red Carpet / Tour Stage',
    accent: '#d4a348',
    onRail: false,
  },
  {
    file: 'WhatsApp Image 2026-12-26 at 11.04.35 PM.png',
    id: 'hx-05',
    name: 'Waxed Aviator Fur Set · 1/1',
    category: 'LOOKBOOK',
    kind: 'jacket',
    hangerType: 'shoulder',
    rotateDeg: 0,
    shoulderRatio: 0.14,
    edition: '01/01 — FULL ENSEMBLE',
    price: '$5,400',
    material: 'Oil-washed waxed canvas jacket with wolf-trim collar & cuffs and stacked flare denim.',
    details: ['1/1 Exclusive', 'Waxed Canvas', 'Full Look'],
    celebrityFit: 'World Tour Look 01',
    accent: '#b89a74',
    onRail: false,
  },
  {
    file: 'WhatsApp Image 2026-12-26 at 11.04.37 PM (2).png',
    id: 'hx-10',
    name: 'Feral Henley & Chrome Belt · 1/1',
    category: 'LOOKBOOK',
    kind: 'knit',
    hangerType: 'shoulder',
    rotateDeg: 0,
    shoulderRatio: 0.14,
    edition: '01/01 — ONE OF ONE',
    price: '$2,800',
    material: 'All-over pantera knit henley paired with burnished steel buckle and distressed waxed denim.',
    details: ['1/1 Exclusive', 'Pantera Knit', 'Steel Hardware'],
    celebrityFit: 'Editorial Campaign',
    accent: '#c9934c',
    onRail: false,
  },
  {
    file: 'WhatsApp Image 2026-12-26 at 11.04.38 PM (2).png',
    id: 'hx-12',
    name: 'Savanna Denim (Reverse) · 1/1',
    category: 'DENIM',
    kind: 'coat',
    hangerType: 'clamp',
    rotateDeg: 0,
    shoulderRatio: 0.0,
    edition: '01/01 — ARCHIVE DETAIL',
    price: '$3,100',
    material: 'Reverse panelling with hand-airbrushed rosette fade and raw selvedge hem.',
    details: ['1/1 Exclusive', 'Airbrushed Fade', 'Raw Hem'],
    celebrityFit: 'Headliner Stage',
    accent: '#d4a348',
    onRail: false,
  },
  {
    file: 'WhatsApp Image 2026-12-26 at 11.04.35 PM (2).png',
    id: 'hx-13',
    name: 'Shadow Wolf Flare Denim · 1/1',
    category: 'DENIM',
    kind: 'coat',
    hangerType: 'clamp',
    rotateDeg: 0,
    shoulderRatio: 0.0,
    edition: '01/01 — ONE OF ONE',
    price: '$2,750',
    material: 'Vintage enzyme-washed indigo with twisted seam construction and black-silver fur hem.',
    details: ['1/1 Exclusive', 'Twisted Seam', 'Fur Hem'],
    celebrityFit: 'Runway Finale',
    accent: '#76899e',
    onRail: false,
  },
  {
    file: 'WhatsApp Image 2026-12-26 at 11.04.40 PM (1).png',
    id: 'hx-14',
    name: 'Wildwood Stag Fur Trouser · 1/1',
    category: 'DENIM',
    kind: 'coat',
    hangerType: 'clamp',
    rotateDeg: 0,
    shoulderRatio: 0.0,
    edition: '01/01 — HAND PAINTED',
    price: '$3,600',
    material: 'Espresso bull denim with shearling waist & pockets and hand-painted stag & moth mural.',
    details: ['1/1 Exclusive', 'Hand Painted', 'Shearling Trim'],
    celebrityFit: 'Met Afterparty / Collector',
    accent: '#9c7849',
    onRail: false,
  },
];

function despeckleAlpha(buf, width, height, minIslandPx = 420) {
  const total = width * height;
  const seen = new Uint8Array(total);
  for (let i = 0; i < total; i++) {
    if (seen[i] || buf[i * 4 + 3] < 24) continue;
    const comp = [i];
    seen[i] = 1;
    let qh = 0;
    while (qh < comp.length) {
      const cur = comp[qh++];
      const x = cur % width;
      const y = (cur - x) / width;
      const nbs = [
        x + 1 < width ? cur + 1 : -1,
        x - 1 >= 0 ? cur - 1 : -1,
        y + 1 < height ? cur + width : -1,
        y - 1 >= 0 ? cur - width : -1,
      ];
      for (const n of nbs) {
        if (n >= 0 && !seen[n] && buf[n * 4 + 3] >= 24) {
          seen[n] = 1;
          comp.push(n);
        }
      }
    }
    if (comp.length < minIslandPx) {
      for (const c of comp) buf[c * 4 + 3] = 0;
    }
  }
}

async function prepareCleanBuffer(filePath, rotateDeg) {
  let pipeline = sharp(filePath).ensureAlpha();
  const meta = await pipeline.metadata();
  const { data, info } = await pipeline.raw().toBuffer({ resolveWithObject: true });
  const buf = Buffer.from(data);
  const total = info.width * info.height;

  // Remove solid white backdrop if present
  const isCornerWhite = buf[3] > 200 && buf[0] > 240 && buf[1] > 240 && buf[2] > 240;
  if (!meta.hasAlpha || isCornerWhite) {
    const visited = new Uint8Array(total);
    const q = new Int32Array(total);
    let h = 0, t = 0;
    const push = (x, y) => {
      if (x < 0 || x >= info.width || y < 0 || y >= info.height) return;
      const idx = y * info.width + x;
      if (visited[idx]) return;
      const o = idx * 4;
      if (buf[o] > 242 && buf[o + 1] > 242 && buf[o + 2] > 242) {
        visited[idx] = 1;
        q[t++] = idx;
      }
    };
    push(0, 0);
    push(info.width - 1, 0);
    push(0, info.height - 1);
    push(info.width - 1, info.height - 1);
    while (h < t) {
      const idx = q[h++];
      const x = idx % info.width;
      const y = (idx - x) / info.width;
      push(x + 1, y);
      push(x - 1, y);
      push(x, y + 1);
      push(x, y - 1);
    }
    for (let i = 0; i < total; i++) {
      if (visited[i]) buf[i * 4 + 3] = 0;
    }
  }

  despeckleAlpha(buf, info.width, info.height, 420);

  let clean = sharp(buf, { raw: { width: info.width, height: info.height, channels: 4 } });
  if (rotateDeg !== 0) {
    clean = clean.rotate(rotateDeg, { background: { r: 0, g: 0, b: 0, alpha: 0 } });
  }
  return await clean.trim({ threshold: 10 }).png().toBuffer();
}

// Normalize onto exact 600x930 (200:310) frame so collar/shoulders sit directly on the hanger bar!
async function buildRailFrame(trimmedPng, item) {
  const maxW = item.hangerType === 'clamp' ? 460 : 540;
  const maxH = item.hangerType === 'clamp' ? 760 : 760;

  const resizedBuf = await sharp(trimmedPng)
    .resize({ width: maxW, height: maxH, fit: 'inside', withoutEnlargement: true })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { data, info } = resizedBuf;
  const w = info.width;
  const h = info.height;

  // Compute collar/top center X from top 10%..28% rows
  let sumX = 0;
  let cnt = 0;
  const rStart = Math.floor(h * 0.06);
  const rEnd = Math.floor(h * 0.28);
  for (let y = rStart; y < rEnd; y++) {
    for (let x = 0; x < w; x++) {
      if (data[(y * w + x) * 4 + 3] > 60) {
        sumX += x;
        cnt++;
      }
    }
  }
  const collarCenterX = cnt > 0 ? Math.round(sumX / cnt) : Math.round(w / 2);

  // Hanger shoulder bar sits at y = 132..165 in 600x930 (44..55 in 200x310)
  // Top clamp bar sits at y = 126 in 600x930 (42 in 200x310)
  const targetShoulderY = item.hangerType === 'clamp' ? 126 : 138;
  const topY = Math.max(48, Math.round(targetShoulderY - h * item.shoulderRatio));
  const leftX = Math.max(8, Math.min(RAIL_W - w - 8, Math.round(RAIL_W / 2 - collarCenterX)));

  // Measure garment half-width right around shoulder line (y = 152 in 600x930)
  const probeRow = Math.min(h - 1, Math.max(0, 152 - topY));
  let minOpaqueX = w;
  let maxOpaqueX = 0;
  for (let y = Math.max(0, probeRow - 6); y <= Math.min(h - 1, probeRow + 6); y++) {
    for (let x = 0; x < w; x++) {
      if (data[(y * w + x) * 4 + 3] > 90) {
        if (x < minOpaqueX) minOpaqueX = x;
        if (x > maxOpaqueX) maxOpaqueX = x;
      }
    }
  }

  const garmentHalfPx = Math.max(70, Math.min(collarCenterX - minOpaqueX, maxOpaqueX - collarCenterX));
  // Convert to 200x310 units and tuck hanger tips inside shoulders by 14 SVG units
  const hangerSpan = Math.max(26, Math.min(52, Math.round((garmentHalfPx / 3) - 10)));

  const pngBytes = await sharp(data, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer();

  const canvas = sharp({
    create: {
      width: RAIL_W,
      height: RAIL_H,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  }).composite([{ input: pngBytes, left: leftX, top: topY }]);

  const outPath = path.join(OUT_GARMENTS, `${item.id}-rail.webp`);
  await canvas.webp({ quality: 88, alphaQuality: 94 }).toFile(outPath);

  return {
    railUrl: `/assets/garments/${item.id}-rail.webp`,
    hangerSpan,
  };
}

async function run() {
  await fs.mkdir(OUT_GARMENTS, { recursive: true });
  const manifest = [];

  for (const item of GARMENT_CATALOG) {
    const src = path.join(RAW_DIR, item.file);
    const trimmedBuf = await prepareCleanBuffer(src, item.rotateDeg);

    const thumbOut = path.join(OUT_GARMENTS, `${item.id}-thumb.webp`);
    const fullOut = path.join(OUT_GARMENTS, `${item.id}-full.webp`);

    await sharp(trimmedBuf)
      .resize({ width: 520, height: 640, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 84, alphaQuality: 92 })
      .toFile(thumbOut);

    await sharp(trimmedBuf)
      .resize({ width: 1200, height: 1450, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 90, alphaQuality: 94 })
      .toFile(fullOut);

    let railImage = `/assets/garments/${item.id}-thumb.webp`;
    let railBackImage;
    let hangerSpan = 42;

    if (item.onRail) {
      const railInfo = await buildRailFrame(trimmedBuf, item);
      railImage = railInfo.railUrl;
      hangerSpan = railInfo.hangerSpan;

      if (item.backFile) {
        const backTrimmed = await prepareCleanBuffer(path.join(RAW_DIR, item.backFile), item.rotateDeg);
        const backFrame = await buildRailFrame(backTrimmed, { ...item, id: `${item.id}-back` });
        railBackImage = backFrame.railUrl;
      }
    }

    manifest.push({
      id: item.id,
      name: item.name,
      category: item.category,
      kind: item.kind,
      hangerType: item.hangerType,
      hangerSpan,
      onRail: item.onRail,
      edition: item.edition,
      price: item.price,
      material: item.material,
      details: item.details,
      celebrityFit: item.celebrityFit,
      accent: item.accent,
      thumb: `/assets/garments/${item.id}-thumb.webp`,
      full: `/assets/garments/${item.id}-full.webp`,
      railImage,
      ...(railBackImage ? { railBackImage } : {}),
    });
  }

  const tsOut = path.join(ROOT, 'src', 'data', 'garments.ts');
  await fs.writeFile(
    tsOut,
    `import type { RailGarmentItem } from '../components/ClothingRailHero';

export interface GarmentItem {
  id: string;
  name: string;
  category: 'OUTERWEAR' | 'TOPS' | 'DENIM' | 'KNITWEAR' | 'LOOKBOOK';
  kind: 'tee' | 'knit' | 'hoodie' | 'shirt' | 'jacket' | 'coat';
  hangerType: 'shoulder' | 'clamp';
  hangerSpan: number;
  onRail: boolean;
  edition: string;
  price: string;
  material: string;
  details: string[];
  celebrityFit: string;
  accent: string;
  thumb: string;
  full: string;
  railImage: string;
  railBackImage?: string;
}

export const INITIAL_GARMENTS: GarmentItem[] = ${JSON.stringify(manifest, null, 2)};

export const RAIL_ITEMS: RailGarmentItem[] = INITIAL_GARMENTS.filter((g) => g.onRail).map((g) => ({
  id: g.id,
  name: g.name,
  kind: g.kind,
  hangerType: g.hangerType,
  hangerSpan: g.hangerSpan,
  tag: g.price,
  description: g.material,
  details: g.details,
  image: g.railImage,
  backImage: g.railBackImage ?? g.railImage,
  edition: g.edition,
  category: g.category,
}));
`,
    'utf-8'
  );
  console.log(`Normalized ${manifest.length} garments + rail frames -> ${tsOut}`);
}

await run();
