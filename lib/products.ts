export const categories = ["Apparel", "Footwear", "Backpacks", "Accessories"];
export const sizes = [
  "XS",
  "S",
  "M",
  "L",
  "XL",
  "7",
  "8",
  "9",
  "10",
  "11",
  "One size",
];
export const swatches = {
  Ember: "#b04d25",
  Moss: "#62653b",
  Pine: "#284239",
  Dune: "#a48a72",
  Charcoal: "#373937",
  Oat: "#ece2d0",
};
export type Color = keyof typeof swatches;
export const colors = Object.keys(swatches) as Color[];
type Specification = [
  string,
  number,
  Color,
  0 | 1 | 2 | 3,
  string,
  string,
  string,
  string,
  string,
  string[],
  string[],
  number[],
];
const catalog: Specification[] = [
  [
    "Ridgeline Shell",
    248,
    "Ember",
    0,
    "A lightweight rain shell with room for a warm midlayer. The hood turns with you on windy ridges.",
    "3-layer ripstop nylon",
    "345 g",
    "Cold wash, rinse twice and hang dry.",
    "rain jacket waterproof coat outerwear hiking",
    ["Adjustable storm hood", "Two sealed hand pockets", "Hook-and-loop cuffs"],
    ["XL"],
    [1, 2, 4, 5],
  ],
  [
    "Switchback Low",
    164,
    "Dune",
    1,
    "A low-profile trail shoe for wet sidewalks, loose gravel and long approaches.",
    "Suede, mesh and rubber",
    "320 g per shoe",
    "Brush off dry mud and air dry away from heat.",
    "shoes sneakers boots hiking walking",
    ["Gusseted tongue", "Reinforced toe", "Deep tread"],
    ["7"],
    [5, 2, 3, 6],
  ],
  [
    "Basin Rolltop 22L",
    148,
    "Pine",
    2,
    "A rolltop daypack that carries a laptop on the commute and a spare layer on the trail.",
    "Coated nylon",
    "710 g",
    "Wipe clean with a damp cloth.",
    "bag backpack pack daypack rucksack",
    ["22 L capacity", "Padded laptop sleeve", "External bungee cord"],
    [],
    [0, 1, 6, 3],
  ],
  [
    "Traverse Cap",
    38,
    "Moss",
    3,
    "A soft six-panel cap with a curved brim that packs into a jacket pocket.",
    "Cotton twill",
    "82 g",
    "Hand wash and dry flat.",
    "hat hats baseball sun",
    ["Low crown", "Adjustable back strap", "Embroidered eyelets"],
    [],
    [1, 6, 5, 2],
  ],
  [
    "Alder Fleece",
    128,
    "Moss",
    0,
    "A warm pile fleece for early starts. The high collar keeps cold air out.",
    "Recycled polyester fleece",
    "430 g",
    "Wash inside out on a gentle cycle.",
    "jacket jumper sweater winter midlayer",
    ["Full zip", "Woven chest pocket", "Two hand warmers"],
    ["XS"],
    [0, 5, 7, 2],
  ],
  [
    "Junction Pant",
    112,
    "Charcoal",
    0,
    "Lightweight stretch pants cut for steep steps and long days on the move.",
    "Nylon and elastane",
    "290 g",
    "Machine wash cold and line dry.",
    "pants trousers hiking bottoms",
    ["Articulated knee", "Zip thigh pocket", "Adjustable hems"],
    [],
    [4, 1, 0, 6],
  ],
  [
    "Transit Sling 3L",
    64,
    "Charcoal",
    3,
    "A compact crossbody bag with just enough room for daily essentials.",
    "Woven nylon",
    "190 g",
    "Spot clean and air dry.",
    "bag bags crossbody shoulder",
    ["3 L capacity", "Adjustable webbing", "Front zip pocket"],
    [],
    [3, 5, 1, 7],
  ],
  [
    "Camp Beanie",
    36,
    "Oat",
    3,
    "A ribbed knit hat with a fold-over cuff for chilly mornings at camp.",
    "Merino blend",
    "92 g",
    "Hand wash cold and dry flat.",
    "hat hats wool winter knit",
    ["Soft rib knit", "Folded cuff", "Stretch fit"],
    [],
    [4, 0, 2, 6],
  ],
];
export const products = catalog.map(
  (
    [
      name,
      price,
      color,
      group,
      description,
      material,
      weight,
      care,
      keywords,
      details,
      soldOut,
      related,
    ],
    i,
  ) => {
    const id = name.toLowerCase().replaceAll(" ", "-"),
      image = "/field/" + (i + 1) + ".webp";
    return {
      id,
      name,
      price,
      color,
      category: categories[group],
      description,
      material,
      weight,
      care,
      keywords,
      details,
      soldOut,
      image,
      related,
      sizes:
        group === 0
          ? sizes.slice(0, 5)
          : group === 1
            ? sizes.slice(5, 10)
            : sizes.slice(-1),
      photos: [
        image,
        ...(i < 7 ? ["/field/life" + (i + 1) + ".webp"] : []),
        "/field/detail" + (i + 1) + ".webp",
      ],
      variants: i === 0 ? (["Ember", "Pine", "Charcoal"] as Color[]) : [color],
    };
  },
);
export type Product = (typeof products)[number];
export const categoryHref = (name: string) => "/shop/" + name.toLowerCase();
export const productHref = (p: Product) => "/product/" + p.id;
export const money = (amount: number) => "$" + amount.toFixed(2);
export function matches(p: Product, term: string) {
  const haystack = [
    p.name,
    p.category,
    p.keywords,
    p.description,
    ...p.variants,
  ]
    .join(" ")
    .toLowerCase();
  return term
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .every((word) => haystack.includes(word));
}
export function variant(p: Product, color: Color) {
  if (color === p.color || !p.variants.includes(color)) return p;
  const image = "/field/" + color + ".webp";
  return {
    ...p,
    color,
    image,
    photos: [image, "/field/detail" + color + ".webp"],
  };
}
