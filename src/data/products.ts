import sandImg from "@/assets/cat-sand.jpg";
import aggregateImg from "@/assets/cat-aggregate.jpg";
import riverImg from "@/assets/cat-river.jpg";
import redsoilImg from "@/assets/cat-redsoil.jpg";
import excavationImg from "@/assets/cat-excavation.jpg";
import dustImg from "@/assets/cat-dust.jpg";

export type CategoryKey =
  | "construction-sand"
  | "construction-stone"
  | "river-sand"
  | "stone-dust"
  | "construction-aggregates"
  | "crushed-stone"
  | "red-soil"
  | "gravel-stone"
  | "excavation"
  | "garden-soil"
  | "playground-sand";

export const categories: {
  key: CategoryKey;
  name: string;
  image: string;
  blurb: string;
}[] = [
  { key: "construction-sand", name: "Construction Sand", image: sandImg, blurb: "P Sand, M Sand & filling sand for all construction needs." },
  { key: "construction-stone", name: "Construction Stone", image: aggregateImg, blurb: "Premium quality stones for structural work." },
  { key: "river-sand", name: "River Sand", image: riverImg, blurb: "Natural river sand — plastering, concrete & masonry." },
  { key: "stone-dust", name: "Stone Dust", image: dustImg, blurb: "Fine quarry dust for interlocks, tiles & concrete." },
  { key: "construction-aggregates", name: "Construction Aggregates", image: aggregateImg, blurb: "20mm, 40mm & graded aggregates in bulk." },
  { key: "crushed-stone", name: "Crushed Stone", image: aggregateImg, blurb: "Blue metal crushed stones in all sizes." },
  { key: "red-soil", name: "Red Soil & Red Mud", image: redsoilImg, blurb: "Filling and landscaping red mud & red soil." },
  { key: "gravel-stone", name: "Gravel Stone", image: aggregateImg, blurb: "Jali stone, GSB & road-grade gravel." },
  { key: "excavation", name: "Excavation Service", image: excavationImg, blurb: "JCB, poclain and hydra machine rentals & site excavation." },
  { key: "garden-soil", name: "Red Soil for Gardening", image: redsoilImg, blurb: "Nutrient-rich soil for gardens & landscaping." },
  { key: "playground-sand", name: "Playground Sand", image: riverImg, blurb: "Soft, washed sea sand for children's play areas." },
];

const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export interface Product {
  slug: string;
  name: string;
  price: number;
  unit: string;
  category: CategoryKey;
  image: string;
  moq: string;
  description: string;
  applications: string[];
  specs: Record<string, string>;
  rating: number;
  reviews: number;
}

const build = (
  name: string,
  price: number,
  unit: string,
  category: CategoryKey,
  image: string,
  extras: Partial<Product> = {},
): Product => ({
  slug: slugify(name),
  name,
  price,
  unit,
  category,
  image,
  moq: extras.moq ?? "5 Tonne",
  rating: extras.rating ?? 4.6,
  reviews: extras.reviews ?? 24,
  description:
    extras.description ??
    `${name} sourced and processed by SSR Associates. Delivered in bulk across Chennai, Thiruvallur and surrounding districts with strict quality control on grain size, silt content and moisture.`,
  applications: extras.applications ?? [
    "Residential construction",
    "Commercial projects",
    "Infrastructure & roads",
    "Landscaping",
  ],
  specs: extras.specs ?? {
    Grade: "A",
    Origin: "Tamil Nadu",
    Packaging: "Loose / Tipper Load",
    "Silt Content": "< 3%",
    "Delivery Radius": "150 km from Chennai",
  },
});

export const products: Product[] = [
  build("Gray P Sand", 1200, "Ton", "construction-sand", sandImg, {
    specs: { Color: "Gray", "Grain Size": "0.15 – 4.75 mm", "Silt Content": "< 3%", Usage: "Plastering & concrete", Origin: "Tamil Nadu" },
  }),
  build("Basement Filling Sand", 600, "Ton", "construction-sand", sandImg, {
    applications: ["Basement filling", "Site leveling", "Backfilling", "Compaction base"],
  }),
  build("Gray Construction M Sand", 1050, "Ton", "construction-sand", sandImg),
  build("Gray Filling Sand", 550, "Ton", "construction-sand", sandImg),
  build("Construction M Sand", 1050, "Ton", "construction-sand", sandImg, {
    specs: { Type: "Manufactured Sand", "Grain Size": "0 – 4.75 mm", "IS Code": "IS 383:2016", Usage: "RCC & Plastering", Origin: "Blue Metal Quarry" },
  }),
  build("Natural River Sand", 1800, "Ton", "river-sand", riverImg, {
    rating: 4.8,
    specs: { Color: "Golden", "Grain Size": "0.15 – 4.75 mm", "Silt Content": "< 2%", Moisture: "Natural", Origin: "Cauvery Basin" },
  }),
  build("Construction River Sand", 1500, "Ton", "river-sand", riverImg),
  build("Brown River Sand", 1500, "Ton", "river-sand", riverImg),
  build("Black River Sand", 1050, "Ton", "river-sand", riverImg),
  build("Garden Material Red Soil", 40, "Kg", "garden-soil", redsoilImg, {
    moq: "50 Kg",
    applications: ["Garden beds", "Potted plants", "Terrace gardens", "Landscaping"],
    specs: { Color: "Deep Red", pH: "6.5 – 7.5", Texture: "Loamy", Packaging: "Bag / Loose", Enriched: "Organic matter" },
  }),
  build("WMM Wet Mix Macadam", 900, "Tonne", "construction-aggregates", aggregateImg, {
    applications: ["Road base course", "Highway sub-base", "Pavement layers"],
  }),
  build("20mm Crushed Stone Aggregate", 950, "Ton", "crushed-stone", aggregateImg, {
    specs: { Size: "20 mm", Shape: "Angular", "IS Code": "IS 383:2016", Usage: "RCC concrete", Origin: "Blue Metal Quarry" },
  }),
  build("Crushed Stone Aggregate", 950, "Ton", "crushed-stone", aggregateImg),
  build("20mm Crush Stone", 950, "Ton", "crushed-stone", aggregateImg),
  build("50mm Crushed Stone", 1050, "Ton", "crushed-stone", aggregateImg, {
    specs: { Size: "50 mm", Shape: "Angular", Usage: "Retaining walls & sub-base", Grade: "A", Origin: "Tamil Nadu" },
  }),
  build("40mm Crushed Stone", 1000, "Ton", "crushed-stone", aggregateImg),
  build("30mm Crushed Stone", 1050, "Ton", "crushed-stone", aggregateImg),
  build("Construction Gravel Stone", 950, "Ton", "gravel-stone", aggregateImg),
  build("Washed Silica Sand", 3500, "Ton", "construction-sand", sandImg, {
    rating: 4.9,
    specs: { Purity: "SiO₂ > 98%", Color: "White", "Grain Size": "0.1 – 0.6 mm", Usage: "Filtration, glass, sandblasting", Moisture: "< 0.5%" },
  }),
  build("Washed M Sand", 1200, "Tonne", "construction-sand", sandImg),
  build("Plastering M Sand", 1200, "Tonne", "construction-sand", sandImg, {
    specs: { Type: "Plastering M Sand", "Grain Size": "0 – 2.36 mm", "IS Code": "IS 1542", Usage: "Wall plastering", Origin: "Certified Quarry" },
  }),
  build("M Sand in Thiruvallur", 1100, "Tonne", "construction-sand", sandImg),
  build("Sea Sand for Construction", 1500, "Tonne", "river-sand", riverImg),
  build("GSB Granular Sub Base", 950, "Tonne", "gravel-stone", aggregateImg, {
    applications: ["Road GSB layer", "Airport runways", "Highway construction"],
  }),
  build("Construction Stone Dust", 950, "Tonne", "stone-dust", dustImg),
  build("Quarry Dust", 1000, "Tonne", "stone-dust", dustImg, {
    specs: { "Grain Size": "< 4.75 mm", Usage: "Interlocking tiles, blocks", Color: "Gray", Moisture: "Low", Origin: "Blue Metal Quarry" },
  }),
  build("Rubble Stone", 950, "Tonne", "construction-stone", aggregateImg),
  build("Red Gravel Sand", 1000, "Tonne", "red-soil", redsoilImg),
  build("Construction Material", 1200, "Tonne", "construction-sand", sandImg),
  build("20mm Construction Aggregate", 1000, "Tonne", "construction-aggregates", aggregateImg),
  build("20mm 40mm Jali Stone", 1000, "Tonne", "gravel-stone", aggregateImg),
  build("Quarry Stone Dust", 950, "Ton", "stone-dust", dustImg),
  build("Red Soil And Red Mud", 900, "Tonne", "red-soil", redsoilImg),
  build("Red Mud in Thiruvallur", 45, "Cubic Feet", "red-soil", redsoilImg, {
    moq: "100 Cft",
  }),
  build("Earth Filling Sand", 25, "Cubic Feet", "construction-sand", sandImg, {
    moq: "100 Cft",
    applications: ["Plot filling", "Land leveling", "Foundation backfill"],
  }),
  build("Red Soil for Gardening", 950, "Bag", "garden-soil", redsoilImg, {
    moq: "10 Bags",
    applications: ["Home gardens", "Nurseries", "Rooftop gardening", "Landscaping"],
  }),
  build("Sea Sand for Children Playground", 90, "Kg", "playground-sand", riverImg, {
    moq: "100 Kg",
    rating: 4.9,
    applications: ["School playgrounds", "Kids play areas", "Sandpits", "Beach volleyball courts"],
    specs: { Color: "Golden White", Wash: "Triple washed", "Grain Size": "0.15 – 1 mm", Safety: "Non-toxic", Moisture: "Dry" },
  }),
  build("Blue Metal 20mm", 1000, "Tonne", "crushed-stone", aggregateImg),
  build("Construction Sand in Thiruvallur", 1000, "Tonne", "construction-sand", sandImg),
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getRelated = (p: Product, n = 4) =>
  products.filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, n);
