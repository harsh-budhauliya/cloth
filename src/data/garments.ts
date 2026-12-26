import type { RailGarmentItem } from '../components/ClothingRailHero';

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

export const INITIAL_GARMENTS: GarmentItem[] = [
  {
    "id": "hx-02",
    "name": "Solaris Predator Puffer · 1/1",
    "category": "OUTERWEAR",
    "kind": "jacket",
    "hangerType": "shoulder",
    "hangerSpan": 37,
    "onRail": true,
    "edition": "01/01 — ONE OF ONE",
    "price": "$3,850",
    "material": "Airbrushed leopard technical shell with oversized silver-tip fox collar and smocked waist.",
    "details": [
      "1/1 Exclusive",
      "Silver-Tip Collar",
      "Cropped Shell"
    ],
    "celebrityFit": "Editorial / Winter Gala",
    "accent": "#c88b3a",
    "thumb": "/assets/garments/hx-02-thumb.webp",
    "full": "/assets/garments/hx-02-full.webp",
    "railImage": "/assets/garments/hx-02-rail.webp"
  },
  {
    "id": "hx-03",
    "name": "Cobalt Fang Shearling · 1/1",
    "category": "OUTERWEAR",
    "kind": "jacket",
    "hangerType": "shoulder",
    "hangerSpan": 51,
    "onRail": true,
    "edition": "01/01 — RUNWAY SAMPLE",
    "price": "$4,600",
    "material": "Electric cobalt dyed shearling with patent calfskin belted waist, cuffs, and gunmetal buckle.",
    "details": [
      "1/1 Exclusive",
      "Cobalt Shearling",
      "Patent Calfskin"
    ],
    "celebrityFit": "Afterparty / Music Video",
    "accent": "#2e6bff",
    "thumb": "/assets/garments/hx-03-thumb.webp",
    "full": "/assets/garments/hx-03-full.webp",
    "railImage": "/assets/garments/hx-03-rail.webp"
  },
  {
    "id": "hx-04",
    "name": "Oxblood Moto Blouson · 1/1",
    "category": "OUTERWEAR",
    "kind": "jacket",
    "hangerType": "shoulder",
    "hangerSpan": 26,
    "onRail": true,
    "edition": "01/01 — BESPOKE ARCHIVE",
    "price": "$3,900",
    "material": "Distressed plum nubuck suede with frosted charcoal fur collar and dual strap cinch.",
    "details": [
      "1/1 Exclusive",
      "Plum Nubuck",
      "Dual Cinch"
    ],
    "celebrityFit": "Backstage / VIP Arrival",
    "accent": "#8a2b3f",
    "thumb": "/assets/garments/hx-04-thumb.webp",
    "full": "/assets/garments/hx-04-full.webp",
    "railImage": "/assets/garments/hx-04-rail.webp"
  },
  {
    "id": "hx-06",
    "name": "Snow Lynx Mohair Cardigan · 1/1",
    "category": "KNITWEAR",
    "kind": "knit",
    "hangerType": "shoulder",
    "hangerSpan": 38,
    "onRail": true,
    "edition": "01/01 — ONE OF ONE",
    "price": "$2,950",
    "material": "Brushed alpaca and mohair jacquard with spotted lynx collar and pocket trim.",
    "details": [
      "1/1 Exclusive",
      "Alpaca & Mohair",
      "Lynx Collar"
    ],
    "celebrityFit": "Paparazzi Street / Studio",
    "accent": "#d9d2c5",
    "thumb": "/assets/garments/hx-06-thumb.webp",
    "full": "/assets/garments/hx-06-full.webp",
    "railImage": "/assets/garments/hx-06-rail.webp"
  },
  {
    "id": "hx-07",
    "name": "Sanctum Cross Pullover · 1/1",
    "category": "TOPS",
    "kind": "hoodie",
    "hangerType": "shoulder",
    "hangerSpan": 41,
    "onRail": true,
    "edition": "01/01 — BESPOKE ARCHIVE",
    "price": "$2,400",
    "material": "Heavyweight 550gsm obsidian fleece with silver-tip fur collar and gothic appliqué.",
    "details": [
      "1/1 Exclusive",
      "550gsm Fleece",
      "Gothic Appliqué"
    ],
    "celebrityFit": "Award Press / Studio",
    "accent": "#c4c9d4",
    "thumb": "/assets/garments/hx-07-thumb.webp",
    "full": "/assets/garments/hx-07-full.webp",
    "railImage": "/assets/garments/hx-07-rail.webp"
  },
  {
    "id": "hx-08",
    "name": "Ash Eclipse Fur-Hood Zip · 1/1",
    "category": "OUTERWEAR",
    "kind": "hoodie",
    "hangerType": "shoulder",
    "hangerSpan": 26,
    "onRail": true,
    "edition": "01/01 — ONE OF ONE",
    "price": "$2,650",
    "material": "Boxy washed charcoal fleece with timberwolf hood trim and distressed cross discharge print.",
    "details": [
      "1/1 Exclusive",
      "Timberwolf Hood",
      "Washed Charcoal"
    ],
    "celebrityFit": "Private Jet / Off-Duty",
    "accent": "#98a3b3",
    "thumb": "/assets/garments/hx-08-thumb.webp",
    "full": "/assets/garments/hx-08-full.webp",
    "railImage": "/assets/garments/hx-08-rail.webp"
  },
  {
    "id": "hx-09",
    "name": "Mirage Silk Leopard Shirt · 1/1",
    "category": "TOPS",
    "kind": "shirt",
    "hangerType": "shoulder",
    "hangerSpan": 26,
    "onRail": true,
    "edition": "01/01 — ATELIER SILK",
    "price": "$2,250",
    "material": "100% mulberry silk twill with sun-bleached leopard ombré and micro-crystal dusting.",
    "details": [
      "1/1 Exclusive",
      "Mulberry Silk",
      "Crystal Dust"
    ],
    "celebrityFit": "Cannes / Yacht Soirée",
    "accent": "#d6be96",
    "thumb": "/assets/garments/hx-09-thumb.webp",
    "full": "/assets/garments/hx-09-full.webp",
    "railImage": "/assets/garments/hx-09-rail.webp"
  },
  {
    "id": "hx-15",
    "name": "Heretic Houndstooth Polo · 1/1",
    "category": "TOPS",
    "kind": "tee",
    "hangerType": "shoulder",
    "hangerSpan": 44,
    "onRail": true,
    "edition": "01/01 — ONE OF ONE",
    "price": "$1,850",
    "material": "Jet piqué knit with raven feather-fur collar and jacquard inverted cross crest.",
    "details": [
      "1/1 Exclusive",
      "Feather-Fur Collar",
      "Piqué Knit"
    ],
    "celebrityFit": "Press Junket / Club",
    "accent": "#b8b8c2",
    "thumb": "/assets/garments/hx-15-thumb.webp",
    "full": "/assets/garments/hx-15-full.webp",
    "railImage": "/assets/garments/hx-15-rail.webp"
  },
  {
    "id": "hx-16",
    "name": "Monochrome Stripe Fur Polo · 1/1",
    "category": "TOPS",
    "kind": "tee",
    "hangerType": "shoulder",
    "hangerSpan": 52,
    "onRail": true,
    "edition": "01/01 — ONE OF ONE",
    "price": "$1,750",
    "material": "Distressed knit stripe with sable fur collar and raw tonal crest embroidery.",
    "details": [
      "1/1 Exclusive",
      "Sable Collar",
      "Tonal Crest"
    ],
    "celebrityFit": "Off-Duty Icon",
    "accent": "#8c7a65",
    "thumb": "/assets/garments/hx-16-thumb.webp",
    "full": "/assets/garments/hx-16-full.webp",
    "railImage": "/assets/garments/hx-16-rail.webp"
  },
  {
    "id": "hx-11",
    "name": "Savanna Bleached Denim · 1/1",
    "category": "DENIM",
    "kind": "coat",
    "hangerType": "clamp",
    "hangerSpan": 35,
    "onRail": true,
    "edition": "01/01 — ARCHIVE DENIM",
    "price": "$3,100",
    "material": "Acid-bleached twill denim with gradient leopard rosette fade and custom copper rivets.",
    "details": [
      "1/1 Exclusive",
      "Acid Bleached",
      "Leopard Fade"
    ],
    "celebrityFit": "Headliner Stage",
    "accent": "#d4a348",
    "thumb": "/assets/garments/hx-11-thumb.webp",
    "full": "/assets/garments/hx-11-full.webp",
    "railImage": "/assets/garments/hx-11-rail.webp",
    "railBackImage": "/assets/garments/hx-11-back-rail.webp"
  },
  {
    "id": "hx-01",
    "name": "Nocturne Leopard Selvedge · 1/1",
    "category": "OUTERWEAR",
    "kind": "jacket",
    "hangerType": "shoulder",
    "hangerSpan": 42,
    "onRail": false,
    "edition": "01/01 — BESPOKE ARCHIVE",
    "price": "$4,200",
    "material": "14oz raw Japanese black denim with faux lynx fur collar & cuffs and raised chenille script.",
    "details": [
      "1/1 Exclusive",
      "14oz Raw Denim",
      "Lynx Fur Trim"
    ],
    "celebrityFit": "Red Carpet / Tour Stage",
    "accent": "#d4a348",
    "thumb": "/assets/garments/hx-01-thumb.webp",
    "full": "/assets/garments/hx-01-full.webp",
    "railImage": "/assets/garments/hx-01-thumb.webp"
  },
  {
    "id": "hx-05",
    "name": "Waxed Aviator Fur Set · 1/1",
    "category": "LOOKBOOK",
    "kind": "jacket",
    "hangerType": "shoulder",
    "hangerSpan": 42,
    "onRail": false,
    "edition": "01/01 — FULL ENSEMBLE",
    "price": "$5,400",
    "material": "Oil-washed waxed canvas jacket with wolf-trim collar & cuffs and stacked flare denim.",
    "details": [
      "1/1 Exclusive",
      "Waxed Canvas",
      "Full Look"
    ],
    "celebrityFit": "World Tour Look 01",
    "accent": "#b89a74",
    "thumb": "/assets/garments/hx-05-thumb.webp",
    "full": "/assets/garments/hx-05-full.webp",
    "railImage": "/assets/garments/hx-05-thumb.webp"
  },
  {
    "id": "hx-10",
    "name": "Feral Henley & Chrome Belt · 1/1",
    "category": "LOOKBOOK",
    "kind": "knit",
    "hangerType": "shoulder",
    "hangerSpan": 42,
    "onRail": false,
    "edition": "01/01 — ONE OF ONE",
    "price": "$2,800",
    "material": "All-over pantera knit henley paired with burnished steel buckle and distressed waxed denim.",
    "details": [
      "1/1 Exclusive",
      "Pantera Knit",
      "Steel Hardware"
    ],
    "celebrityFit": "Editorial Campaign",
    "accent": "#c9934c",
    "thumb": "/assets/garments/hx-10-thumb.webp",
    "full": "/assets/garments/hx-10-full.webp",
    "railImage": "/assets/garments/hx-10-thumb.webp"
  },
  {
    "id": "hx-12",
    "name": "Savanna Denim (Reverse) · 1/1",
    "category": "DENIM",
    "kind": "coat",
    "hangerType": "clamp",
    "hangerSpan": 42,
    "onRail": false,
    "edition": "01/01 — ARCHIVE DETAIL",
    "price": "$3,100",
    "material": "Reverse panelling with hand-airbrushed rosette fade and raw selvedge hem.",
    "details": [
      "1/1 Exclusive",
      "Airbrushed Fade",
      "Raw Hem"
    ],
    "celebrityFit": "Headliner Stage",
    "accent": "#d4a348",
    "thumb": "/assets/garments/hx-12-thumb.webp",
    "full": "/assets/garments/hx-12-full.webp",
    "railImage": "/assets/garments/hx-12-thumb.webp"
  },
  {
    "id": "hx-13",
    "name": "Shadow Wolf Flare Denim · 1/1",
    "category": "DENIM",
    "kind": "coat",
    "hangerType": "clamp",
    "hangerSpan": 42,
    "onRail": false,
    "edition": "01/01 — ONE OF ONE",
    "price": "$2,750",
    "material": "Vintage enzyme-washed indigo with twisted seam construction and black-silver fur hem.",
    "details": [
      "1/1 Exclusive",
      "Twisted Seam",
      "Fur Hem"
    ],
    "celebrityFit": "Runway Finale",
    "accent": "#76899e",
    "thumb": "/assets/garments/hx-13-thumb.webp",
    "full": "/assets/garments/hx-13-full.webp",
    "railImage": "/assets/garments/hx-13-thumb.webp"
  },
  {
    "id": "hx-14",
    "name": "Wildwood Stag Fur Trouser · 1/1",
    "category": "DENIM",
    "kind": "coat",
    "hangerType": "clamp",
    "hangerSpan": 42,
    "onRail": false,
    "edition": "01/01 — HAND PAINTED",
    "price": "$3,600",
    "material": "Espresso bull denim with shearling waist & pockets and hand-painted stag & moth mural.",
    "details": [
      "1/1 Exclusive",
      "Hand Painted",
      "Shearling Trim"
    ],
    "celebrityFit": "Met Afterparty / Collector",
    "accent": "#9c7849",
    "thumb": "/assets/garments/hx-14-thumb.webp",
    "full": "/assets/garments/hx-14-full.webp",
    "railImage": "/assets/garments/hx-14-thumb.webp"
  }
];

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
