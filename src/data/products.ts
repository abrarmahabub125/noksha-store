export const categories = [
  "T-Shirts",
  "Shirts",
  "Hoodies",
  "Watches",
  "Sunglasses",
  "Wallets",
  "Accessories",
  "Pants",
  "Shoes",
] as const;

export const audiences = ["All", "Mens", "Womens", "Kids"] as const;
export type Audience = (typeof audiences)[number];

export function matchesAudience(product: Product, audience: string): boolean {
  return audience === "All" || product.audience === audience;
}

export type Category = (typeof categories)[number];

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: Category;
  audience: Exclude<Audience, "All">;
  price: number;
  compareAt?: number;
  image: string;
  detailImage: string;
  description: string;
  details: string[];
  sizes: string[];
  colors: string[];
  badge?: "NEW" | "BESTSELLER" | "LIMITED";
};

export const products: Product[] = [
  {
    id: "NK-TEE-001",
    slug: "monolith-oversized-tee",
    name: "Monolith Oversized Tee",
    audience: "Mens",
    category: "T-Shirts",
    price: 1290,
    compareAt: 1590,
    image: "/images/product-tee.jpg",
    detailImage: "/images/product-tee.jpg",
    description:
      "A clean, boxy silhouette cut from heavyweight cotton. Dropped shoulders and a structured drape make this your everyday foundation.",
    details: [
      "240 GSM heavyweight cotton",
      "Oversized unisex fit",
      "Ribbed crew neckline",
      "Cold machine wash",
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Bone", "Black"],
    badge: "BESTSELLER",
  },
  {
    id: "NK-SHT-002",
    slug: "afterhours-cuban-shirt",
    name: "Afterhours Cuban Shirt",
    audience: "Mens",
    category: "Shirts",
    price: 1890,
    image: "/images/product-shirt.jpg",
    detailImage: "/images/product-shirt.jpg",
    description:
      "An easy open-collar shirt with just enough structure. Wear it buttoned, layered, or open over your favourite tank.",
    details: [
      "Breathable textured weave",
      "Relaxed straight fit",
      "Camp collar",
      "Matte tonal buttons",
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Charcoal", "Off White"],
    badge: "NEW",
  },
  {
    id: "NK-HOD-003",
    slug: "static-heavyweight-hoodie",
    name: "Static Heavyweight Hoodie",
    audience: "Mens",
    category: "Hoodies",
    price: 2490,
    compareAt: 2890,
    image: "/images/green-brooklyn-hoodie.png",
    detailImage: "/images/green-brooklyn-hoodie.png",
    description:
      "Your cold-weather armour. A dense fleece hoodie with a wide body, dropped sleeves, and a washed finish that gets better with time.",
    details: [
      "420 GSM brushed fleece",
      "Double-layer hood",
      "Dropped shoulder",
      "Garment washed",
    ],
    sizes: ["M", "L", "XL", "XXL"],
    colors: ["Washed Slate", "Black"],
    badge: "LIMITED",
  },
  {
    id: "NK-WAT-004",
    slug: "slate-line-watch",
    name: "Slate Line Watch",
    audience: "Mens",
    category: "Watches",
    price: 2990,
    image: "/images/silver-steel-watch.png",
    detailImage: "/images/silver-steel-watch.png",
    description:
      "A minimal timepiece with a brushed case, quiet black dial, and supple leather strap. Sharp enough for dinner, easy enough for every day.",
    details: [
      "Quartz movement",
      "Stainless steel case",
      "Genuine leather strap",
      "Splash resistant",
    ],
    sizes: ["One Size"],
    colors: ["Silver / Black"],
    badge: "NEW",
  },
  {
    id: "NK-SUN-005",
    slug: "frame-01-sunglasses",
    name: "Frame 01 Sunglasses",
    audience: "Mens",
    category: "Sunglasses",
    price: 1490,
    image: "/images/black-wayfarer-sunglasses.png",
    detailImage: "/images/black-wayfarer-sunglasses.png",
    description:
      "Angular black frames with smoke lenses. A low-profile silhouette that adds instant intent to the simplest fit.",
    details: [
      "UV400 lenses",
      "Acetate frame",
      "Unisex angular shape",
      "Protective pouch included",
    ],
    sizes: ["One Size"],
    colors: ["Black / Smoke"],
  },
  {
    id: "NK-WAL-006",
    slug: "fold-leather-wallet",
    name: "Fold Leather Wallet",
    audience: "Mens",
    category: "Wallets",
    price: 1190,
    image: "/images/product-wallet.jpg",
    detailImage: "/images/product-wallet.jpg",
    description:
      "A slim bifold with no unnecessary bulk. Six card slots, a full-length note compartment, and soft pebbled leather.",
    details: [
      "Pebbled leather outer",
      "Six card slots",
      "Full-length cash sleeve",
      "NOKSHA gift box",
    ],
    sizes: ["One Size"],
    colors: ["Black"],
  },
  {
    id: "NK-ACC-007",
    slug: "core-studio-cap",
    name: "Core Studio Cap",
    audience: "Mens",
    category: "Accessories",
    price: 990,
    image: "/images/product-accessories.jpg",
    detailImage: "/images/product-accessories.jpg",
    description:
      "A low-profile six-panel cap in sturdy cotton twill. Tonal detailing keeps it quiet; the curved brim keeps it classic.",
    details: [
      "Heavy cotton twill",
      "Adjustable metal clasp",
      "Tonal stitched detail",
      "One size fits most",
    ],
    sizes: ["One Size"],
    colors: ["Black"],
  },
  {
    id: "NK-SWT-008",
    slug: "white-noise-boxy-shirt",
    name: "White Noise Boxy Crewneck",
    audience: "Mens",
    category: "Hoodies",
    price: 2090,
    image: "/images/beige-graphic-sweatshirt.png",
    detailImage: "/images/beige-graphic-sweatshirt.png",
    description:
      "Soft-brushed crewneck with a boxy body and a tonal New York graphic hit. Cut oversized for that borrowed-and-better drape.",
    details: [
      "Brushed fleece interior",
      "Boxy oversized body",
      "Ribbed crew neckline",
      "Screen-printed chest graphic",
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Beige"],
    badge: "NEW",
  },
  {
    id: "NK-TEE-009",
    slug: "daybreak-heavyweight-tee",
    name: "Daybreak Heavyweight Tee",
    audience: "Mens",
    category: "T-Shirts",
    price: 1490,
    compareAt: 1790,
    image: "/images/product-tee.jpg",
    detailImage: "/images/product-tee.jpg",
    description:
      "A substantial everyday tee with a roomy cut and a clean, unbranded finish. Built to wear solo or under an open shirt.",
    details: [
      "260 GSM cotton jersey",
      "Relaxed straight fit",
      "Ribbed crew neckline",
      "Cold machine wash",
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Bone", "Black"],
    badge: "NEW",
  },
  {
    id: "NK-SHT-010",
    slug: "night-shift-relaxed-shirt",
    name: "Night Shift Relaxed Shirt",
    audience: "Mens",
    category: "Shirts",
    price: 2190,
    image: "/images/product-shirt.jpg",
    detailImage: "/images/product-shirt.jpg",
    description:
      "A dark, easy-layering button-up with a relaxed shape and a soft drape for day-to-night wear.",
    details: [
      "Lightweight cotton blend",
      "Relaxed fit",
      "Button-front closure",
      "Long sleeves with button cuffs",
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Charcoal"],
  },
  {
    id: "NK-PNT-011",
    slug: "concrete-straight-leg-trouser",
    name: "Concrete Straight-Leg Trouser",
    audience: "Mens",
    category: "Pants",
    price: 2390,
    image: "/images/collection-urban.jpg",
    detailImage: "/images/collection-urban.jpg",
    description:
      "A clean straight-leg trouser in a versatile grey tone, made to pair with heavyweight tees and open shirts.",
    details: [
      "Midweight woven fabric",
      "Straight-leg silhouette",
      "Front pleat detail",
      "Zip fly with button closure",
    ],
    sizes: ["30", "32", "34", "36"],
    colors: ["Concrete Grey"],
    badge: "NEW",
  },
  {
    id: "NK-PNT-013",
    slug: "utility-cargo-pant",
    name: "Utility Cargo Pant",
    audience: "Mens",
    category: "Pants",
    price: 2290,
    image: "/images/black-cargo-pants.png",
    detailImage: "/images/black-cargo-pants.png",
    description:
      "Black cargos with a relaxed straight leg and low-profile utility pockets. Room to move, pockets for everything.",
    details: [
      "Cotton ripstop fabric",
      "Relaxed straight leg",
      "Six utility pockets",
      "Adjustable hem toggles",
    ],
    sizes: ["30", "32", "34", "36"],
    colors: ["Black"],
    badge: "NEW",
  },
  {
    id: "NK-SHO-014",
    slug: "court-low-sneaker",
    name: "Court Low Sneaker",
    audience: "Mens",
    category: "Shoes",
    price: 3490,
    image: "/images/white-court-sneakers.png",
    detailImage: "/images/white-court-sneakers.png",
    description:
      "A minimal white leather court sneaker with a slim profile and tonal sole. The clean full stop to any fit.",
    details: [
      "Smooth leather upper",
      "Cushioned insole",
      "Tonal rubber sole",
      "Wipe clean",
    ],
    sizes: ["40", "41", "42", "43", "44", "45"],
    colors: ["White"],
    badge: "BESTSELLER",
  },
  {
    id: "NK-SHO-015",
    slug: "stride-runner-sneaker",
    name: "Stride Runner Sneaker",
    audience: "Mens",
    category: "Shoes",
    price: 3890,
    image: "/images/black-athletic-sneakers.png",
    detailImage: "/images/black-athletic-sneakers.png",
    description:
      "An all-black trainer with a sculpted sole and breathable mesh panels. Built for pace, styled for the street.",
    details: [
      "Engineered mesh upper",
      "Foam midsole",
      "Reinforced heel counter",
      "Non-marking rubber outsole",
    ],
    sizes: ["40", "41", "42", "43", "44", "45"],
    colors: ["Black"],
  },
  {
    id: "NK-ACC-016",
    slug: "transit-backpack",
    name: "Transit Backpack",
    audience: "Mens",
    category: "Accessories",
    price: 2790,
    image: "/images/black-backpack.png",
    detailImage: "/images/black-backpack.png",
    description:
      "A structured black daypack with a padded laptop sleeve and clean lines. Commute-proof, fit-check approved.",
    details: [
      "Water-resistant polyester shell",
      'Padded 15" laptop sleeve',
      "Front zip organiser pocket",
      "Padded back panel",
    ],
    sizes: ["One Size"],
    colors: ["Black"],
    badge: "NEW",
  },
  {
    id: "NK-ACC-017",
    slug: "cuban-link-chain",
    name: "Cuban Link Chain",
    audience: "Mens",
    category: "Accessories",
    price: 1990,
    compareAt: 2390,
    image: "/images/silver-cuban-necklace.png",
    detailImage: "/images/silver-cuban-necklace.png",
    description:
      "A polished stainless steel Cuban chain with real weight to it. Wears bright over black, easy under a tee.",
    details: [
      "Stainless steel, rhodium finish",
      "6 mm Cuban link",
      "Lobster clasp",
      "Tarnish resistant",
    ],
    sizes: ["One Size"],
    colors: ["Silver"],
    badge: "BESTSELLER",
  },
  {
    id: "NK-JKT-012",
    slug: "ash-studio-pullover-hoodie",
    name: "Onyx Matte Bomber Jacket",
    audience: "Mens",
    category: "Shirts",
    price: 2590,
    image: "/images/black-bomber-jacket.png",
    detailImage: "/images/black-bomber-jacket.png",
    description:
      "A matte-black bomber with a clean, hardware-free face and a light quilted lining. Zips up quiet and goes with everything.",
    details: [
      "Matte water-resistant shell",
      "Light quilted lining",
      "Ribbed collar, cuffs and hem",
      "Two-way front zip",
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Matte Black"],
    badge: "LIMITED",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
