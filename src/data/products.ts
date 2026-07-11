// data/products.ts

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
  blurb: string;
}[] = [
  { key: "construction-sand", name: "Construction Sand", blurb: "P Sand, M Sand & filling sand for all construction needs." },
  { key: "construction-stone", name: "Construction Stone", blurb: "Premium quality stones for structural work." },
  { key: "river-sand", name: "River Sand", blurb: "Natural river sand — plastering, concrete & masonry." },
  { key: "stone-dust", name: "Stone Dust", blurb: "Fine quarry dust for interlocks, tiles & concrete." },
  { key: "construction-aggregates", name: "Construction Aggregates", blurb: "20mm, 40mm & graded aggregates in bulk." },
  { key: "crushed-stone", name: "Crushed Stone", blurb: "Blue metal crushed stones in all sizes." },
  { key: "red-soil", name: "Red Soil & Red Mud", blurb: "Filling and landscaping red mud & red soil." },
  { key: "gravel-stone", name: "Gravel Stone", blurb: "Jali stone, GSB & road-grade gravel." },
  { key: "excavation", name: "Excavation Service", blurb: "JCB, poclain and hydra machine rentals & site excavation." },
  { key: "garden-soil", name: "Red Soil for Gardening", blurb: "Nutrient-rich soil for gardens & landscaping." },
  { key: "playground-sand", name: "Playground Sand", blurb: "Soft, washed sea sand for children's play areas." },
];

const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const imgFor = (slug: string) => `/images/products/${slug}/hero.jpg`;

// This function was missing - adding it back
export const categoryImage = (key: CategoryKey): string => {
  // Find first product with this category
  const p = products.find((x) => x.category === key);
  return p ? p.image : "/images/products/gray-p-sand/hero.jpg";
};

export interface Product {
  slug: string;
  name: string;
  price: number;
  unit: string;
  category: CategoryKey;
  image: string;
  gallery: string[];
  moq: string;
  description: string;
  applications: string[];
  specs: Record<string, string>;
  rating: number;
  reviews: number;
  material?: string;
  color?: string;
  availability: string;
  features?: string[];
  additionalInfo?: string;
}

const build = (
  name: string,
  price: number,
  unit: string,
  category: CategoryKey,
  extras: Partial<Product> = {},
): Product => {
  const slug = slugify(name);
  const hero = imgFor(slug);
  return {
    slug,
    name,
    price,
    unit,
    category,
    image: hero,
    gallery: extras.gallery ?? [hero, hero, hero, hero, hero],
    moq: extras.moq ?? "5 Tonne",
    rating: extras.rating ?? 4.6,
    reviews: extras.reviews ?? 24,
    availability: extras.availability ?? "In Stock",
    material: extras.material,
    color: extras.color,
    description:
      extras.description ??
      `${name} sourced and processed by SSR Associates. Delivered in bulk across Chennai, Thiruvallur and surrounding districts with strict quality control.`,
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
      "Delivery Radius": "150 km from Chennai",
    },
    features: extras.features ?? [],
    additionalInfo: extras.additionalInfo ?? "",
  };
};

export const products: Product[] = [
  // Gray P Sand
  build("Gray P Sand", 1200, "Ton", "construction-sand", {
    color: "Gray",
    material: "Natural Sand",
    moq: "50 Ton",
    specs: {
      "Sand Type": "P-Sand",
      "Color": "Gray",
      "Usage/Application": "Construction",
      "Country of Origin": "Made in India",
      "Type": "P Sand",
      "Form": "Powder",
      "Water Absorption": "3%",
      "Density": "2082 Kg / m3"
    },
    description: "We are engaged in offering a wide range of Gray P Sand to our clients. Our range of all products is widely appreciated by our clients.",
    features: ["High quality P-Sand", "Ideal for construction", "Premium grade material"],
  }),

  // Basement Filling Sand
  build("Basement Filling Sand", 600, "Ton", "construction-sand", {
    color: "Brown",
    material: "Filling Sand",
    moq: "25 Ton",
    specs: {
      "Sand Type": "Filling Sand",
      "Color": "Brown",
      "Usage/Application": "Construction",
      "Country of Origin": "Made in India",
      "Type": "Filling Sand",
      "Form": "Powder",
      "Density": "1900 Kg/m3",
      "Packaging Type": "Loose"
    },
    applications: ["Basement filling", "Site leveling", "Backfilling", "Compaction base"],
    features: ["Ideal for basement filling", "Good compaction properties", "Cost-effective solution"],
  }),

  // Gray Construction M Sand
  build("Gray Construction M Sand", 1050, "Ton", "construction-sand", {
    color: "Gray",
    material: "M Sand",
    moq: "25 Ton",
    specs: {
      "Usage": "Concrete",
      "Grade": "A Grade",
      "Wash Type": "Double Wash",
      "Usage/Application": "Construction",
      "Color": "Gray",
      "Type": "M Sand",
      "Packaging Type": "Loose",
      "Country of Origin": "Made in India"
    },
    description: "We are engaged in offering a wide range of Gray Construction M Sand to our clients. Our range of all products is widely appreciated by our clients.",
    features: ["Double washed", "A Grade quality", "Ideal for concrete work"],
  }),

  // Gray Filling Sand
  build("Gray Filling Sand", 550, "Ton", "construction-sand", {
    color: "Gray",
    material: "Filling Sand",
    moq: "10 Ton",
    specs: {
      "Sand Type": "Filling Sand",
      "Color": "Gray",
      "Grade": "A Grade",
      "Usage/Application": "Construction",
      "Country of Origin": "Made in India",
      "Type": "Filling Sand",
      "Form": "Powder",
      "Water Absorption": "8%"
    },
    description: "We are engaged in offering a wide range of Gray Filling Sand to our clients. Our range of all products is widely appreciated by our clients.",
    features: ["A Grade quality", "Excellent for filling", "Cost-effective"],
  }),

  // Construction M Sand
  build("Construction M Sand", 1050, "Ton", "construction-sand", {
    color: "Gray",
    material: "M Sand",
    moq: "10 Ton",
    specs: {
      "Sand Type": "M-Sand",
      "Grade": "A Grade",
      "Usage/Application": "Construction",
      "Color": "Gray",
      "Type": "M Sand",
      "Packaging Type": "Loose",
      "Country of Origin": "Made in India",
      "Water Absorption": "10%"
    },
    description: "We are engaged in offering a wide range of Construction M Sand to our clients. Our range of all products is widely appreciated by our clients.",
    features: ["Premium M-Sand", "A Grade quality", "Excellent for construction"],
  }),

  // Natural River Sand
  build("Natural River Sand", 1800, "Ton", "river-sand", {
    color: "Brown",
    material: "River Sand",
    moq: "10 Ton",
    rating: 4.8,
    specs: {
      "Grade": "Concreting",
      "Source": "Andhra",
      "Usage/Application": "Construction",
      "Color": "Brown",
      "Packaging Type": "Loose",
      "Packaging Size": "50 kg",
      "Country of Origin": "Made in India",
      "Form": "Powder"
    },
    description: "We are engaged in offering a wide range of Natural River Sand to our clients. Our range of all products is widely appreciated by our clients.",
    features: ["Natural river sand", "Premium quality", "Ideal for concreting"],
  }),

  // Construction River Sand
  build("Construction River Sand", 1500, "Ton", "river-sand", {
    color: "Brown",
    material: "River Sand",
    moq: "50 Ton",
    specs: {
      "Source": "Andhra",
      "Color": "Brown",
      "Material": "Natural Stone",
      "Packaging Type": "Loose",
      "Country of Origin": "Made in India",
      "Sand Type": "River Sand",
      "Density": "2.7 Kg/cm3",
      "MgO Content": "0.5%"
    },
    description: "We are engaged in offering a wide range of Construction River Sand to our clients. Our range of all products is widely appreciated by our clients.",
    features: ["Premium river sand", "Excellent for construction", "Natural stone material"],
  }),

  // Brown River Sand
  build("Brown River Sand", 1500, "Ton", "river-sand", {
    color: "Brown",
    material: "River Sand",
    moq: "30 Ton",
    specs: {
      "Source": "Andhra",
      "Usage/Application": "Construction",
      "Color": "Brown",
      "Packaging Type": "Loose",
      "Country of Origin": "Made in India",
      "Water Absorption": "6%",
      "Density": "1680 Kg/m3",
      "Brand": "SSR Associates"
    },
    description: "We are engaged in offering a wide range of Brown River Sand to our clients. Our range of all products is widely appreciated by our clients.",
    features: ["Premium brown river sand", "SSR Associates brand", "High quality"],
  }),

  // Black River Sand
  build("Black River Sand", 1050, "Ton", "river-sand", {
    color: "Black",
    material: "River Sand",
    moq: "30 Ton",
    specs: {
      "Source": "Arcod",
      "Sand Zone (IS 383)": "t",
      "Color": "Black",
      "Packaging Type": "Loose",
      "Country of Origin": "Made in India",
      "Yield": "95%",
      "MgO Content": "0.5%",
      "Type": "River Sand"
    },
    description: "We are engaged in offering a wide range of Black River Sand to our clients. Our range of all products is widely appreciated by our clients.",
    additionalInfo: "Packaging Details: Taurus",
    features: ["High quality black river sand", "Excellent yield", "Premium grade"],
  }),

  // Brown Basement Filling Sand
  build("Brown Basement Filling Sand", 550, "Cubic Feet", "construction-sand", {
    color: "Brown",
    material: "Filling Sand",
    moq: "20 Cubic Feet",
    specs: {
      "Color": "Brown",
      "Application": "Filling, Landscaping"
    },
    description: "We are engaged in offering a wide range of Brown Basement Filling Sand to our clients. Our range of all products is widely appreciated by our clients.",
    features: ["Ideal for basement filling", "Good for landscaping", "Cost-effective"],
  }),

  // Garden Material Red Soil
  build("Garden Material Red Soil", 40, "Kg", "garden-soil", {
    color: "Red",
    material: "Red Soil",
    moq: "6 unit min",
    specs: {
      "Soil Type": "Red soil",
      "Application": "Landscaping, Pots and planters, Fruits and vegetables, Gardening, Indoor plants",
      "Packaging Size": "6 unit min",
      "Usage/Application": "Garden soil, Nursery",
      "Form": "Powder",
      "Country of Origin": "Made in India",
      "Color": "Red",
      "Grade Standard": "First"
    },
    description: "Red mud is used in making various construction materials like mortar, bricks, concrete, ceramics, etc. The utilization of red mud in brick manufacturing is said to increase the mechanical characteristics and longevity of bricks.",
    applications: ["Garden beds", "Potted plants", "Terrace gardens", "Landscaping"],
    features: ["Rich in nutrients", "Ideal for gardening", "Premium quality red soil"],
  }),

  // WMM Wet Mix
  build("WMM Wet Mix Macadam", 900, "Tonne", "construction-aggregates", {
    material: "Wet Mix Macadam",
    moq: "Not specified",
    specs: {
      "Usage / Application": "Roadwork (GSB)",
      "Size": "40 mm",
      "Usage/Application": "ROADWORK",
      "Material": "Concrete",
      "Grade": "Grade I",
      "Color": "Gray",
      "Form": "Chips",
      "Country of Origin": "Made in India"
    },
    description: "It is composed of crushed aggregates, including gravel and stone dust, mixed with water and a binding agent such as bitumen emulsion or cement. The mixture is then compacted and shaped to form a durable and stable layer that provides strength and support to the road surface.",
    applications: ["Road base course", "Highway sub-base", "Pavement layers"],
    features: ["Grade I quality", "Ideal for roadwork", "Durable and stable"],
  }),

  // 20mm Crushed Stone Aggregate
  build("20mm Crushed Stone Aggregate", 950, "Ton", "crushed-stone", {
    color: "Gray",
    material: "Blue Metal",
    moq: "100 Ton",
    specs: {
      "Product Type": "Crushed Stone",
      "Size": "20 mm",
      "Usage/Application": "Construction",
      "Form": "Solid",
      "Color": "Gray",
      "Country of Origin": "Made in India",
      "Water Absorption": "20%",
      "Stone Type": "Crushed Stone"
    },
    description: "We are engaged in offering a wide range of 20mm Crushed Stone to our clients. Our range of all products is widely appreciated by our clients.",
    features: ["20mm size", "Premium crushed stone", "Ideal for construction"],
  }),

  // Crushed Stone Aggregate
  build("Crushed Stone Aggregate", 950, "Ton", "crushed-stone", {
    color: "Gray",
    material: "Crushed Stone",
    moq: "100 Ton",
    specs: {
      "Size": "10 mm",
      "Product Form": "Aggregate",
      "Usage/Application": "Construction",
      "Thickness": "5mm",
      "Color": "Gray",
      "Form": "Solid",
      "Country of Origin": "Made in India",
      "Water Absorption": "0.33%"
    },
    description: "We are engaged in offering a wide range of 10mm Crushed Stone to our clients. Our range of all products is widely appreciated by our clients.",
    features: ["10mm size", "Premium crushed stone", "Excellent for construction"],
  }),

  // 20mm Crush Stone
  build("20mm Crush Stone", 950, "Ton", "crushed-stone", {
    color: "Gray",
    material: "Crushed Stone",
    moq: "100 Ton",
    specs: {
      "Size": "20 mm",
      "Product Form": "Aggregate",
      "Usage/Application": "Construction",
      "Color": "Gray",
      "Form": "Solid",
      "Country of Origin": "Made in India",
      "Water Absorption": "0.5%",
      "Stone Type": "Crushed Stone"
    },
    description: "We are engaged in offering a wide range of 20mm Crushed Stone to our clients. Our range of all products is widely appreciated by our clients.",
    features: ["20mm size", "High quality crushed stone", "Ideal for construction"],
  }),

  // 50mm Crushed Stone
  build("50mm Crushed Stone", 1050, "Ton", "crushed-stone", {
    color: "Gray",
    material: "Crushed Stone",
    moq: "50 Ton",
    specs: {
      "Size": "50mm (Thickness)",
      "Product Form": "Aggregate",
      "Usage/Application": "Construction",
      "Color": "Gray",
      "Form": "Solid",
      "Country of Origin": "Made in India",
      "Water Absorption": "0.5%",
      "Stone Type": "Crushed Stone"
    },
    description: "We are engaged in offering a wide range of 50mm Crushed Stone to our clients. Our range of all products is widely appreciated by our clients.",
    features: ["50mm size", "Premium crushed stone", "Excellent for construction"],
  }),

  // 40mm Crushed Stone
  build("40mm Crushed Stone", 1000, "Ton", "crushed-stone", {
    color: "Dark Gray",
    material: "Crushed Stone",
    moq: "50 Ton",
    specs: {
      "Size": "40mm (Thickness)",
      "Product Form": "Aggregate",
      "Usage/Application": "Construction",
      "Color": "Gray",
      "Form": "Solid",
      "Country of Origin": "Made in India",
      "Water Absorption": "3.5 %",
      "Stone Type": "Crushed Stone"
    },
    description: "We are engaged in offering a wide range of 40mm Crushed Stone to our clients. Our range of all products is widely appreciated by our clients.",
    features: ["40mm size", "High quality", "Ideal for construction"],
  }),

  // 30mm Crushed Stone
  build("30mm Crushed Stone", 1050, "Ton", "crushed-stone", {
    color: "Gray",
    material: "Crushed Stone",
    moq: "50 Ton",
    specs: {
      "Size": "30mm (Thickness)",
      "Product Type": "Aggregate",
      "Product Form": "Aggregate",
      "Usage/Application": "Construction",
      "Material": "Bluestone",
      "Shape": "Cubical",
      "Color": "Gray",
      "Form": "Solid"
    },
    description: "We are engaged in offering a wide range of 30mm Crushed Stone to our clients. Our range of all products is widely appreciated by our clients.",
    features: ["30mm size", "Bluestone material", "Cubical shape"],
  }),

  // Rubble Stone
  build("Rubble Stone", 950, "Tonne", "construction-stone", {
    color: "Black",
    material: "Rubble Stone",
    moq: "35 Tonne",
    specs: {
      "Product Type": "Boulder",
      "Size": "80 mm",
      "Material": "Granite",
      "Application": "Road Construction, Concreting",
      "Usage/Application": "CONSTRUCTION",
      "Form": "Solid",
      "Color": "Black",
      "Processing": "Washed"
    },
    description: "Rubble stone refers to natural, rough, and irregularly shaped stones of varying sizes, often used in construction to create walls with a rustic, unpolished, and organic appearance.",
    features: ["Granite material", "Washed and processed", "Ideal for road construction"],
  }),

  // Construction Gravel Stone
  build("Construction Gravel Stone", 950, "Ton", "gravel-stone", {
    color: "Mixed",
    material: "Gravel",
    moq: "10 Ton",
    specs: {
      "Size": "5mm (Min)",
      "Grade": "Aggregate",
      "Usage/Application": "Construction",
      "Form": "Solid",
      "Country of Origin": "Made in India",
      "Density": "1,920 Kg/m3",
      "Packaging Type": "Loose",
      "Yield": "90%"
    },
    description: "We are engaged in offering a wide range of Construction Gravel Stone to our clients. Our range of all products is widely appreciated by our clients.",
    features: ["Premium gravel", "Excellent for construction", "High yield"],
  }),

  // Washed Silica Sand
  build("Washed Silica Sand", 3500, "Ton", "construction-sand", {
    color: "White",
    material: "Silica Sand",
    moq: "30 Ton",
    rating: 4.9,
    specs: {
      "Type of Sand": "River Sand",
      "Usage/Application": "Industrial Abrasive",
      "Application": "Construction",
      "Color": "Grey",
      "Silica Content": "100%",
      "Form": "Powder",
      "Purity": "98%",
      "Country of Origin": "Made in India"
    },
    description: "We are engaged in offering a wide range of Washed Silica Sand to our clients. Our range of all products is widely appreciated by our clients.",
    features: ["98% purity", "Industrial grade", "Premium silica sand"],
  }),

  // Washed M Sand
  build("Washed M Sand", 1200, "Tonne", "construction-sand", {
    color: "Light Gray",
    material: "M Sand",
    moq: "1200 Tonne",
    specs: {
      "Grade": "Concrete (M-Sand)",
      "Wash Type": "Double Wash",
      "Color": "Gray",
      "Type": "Coarse",
      "Packaging Size": "50 kg",
      "Usage/Application": "Construction"
    },
    description: "Washed sand is natural sand that has been cleaned using water to remove impurities like dust, clay, silt, and salt, resulting in a purer, more consistent product suitable for construction, landscaping, and play areas.",
    additionalInfo: "Packaging Details: Tipper",
    features: ["Double washed", "Premium quality", "Ideal for construction"],
  }),

  // Plastering M Sand
  build("Plastering M Sand", 1200, "Tonne", "construction-sand", {
    color: "Light Gray",
    material: "M Sand",
    moq: "30 Tonne",
    specs: {
      "Grade": "Concrete (M-Sand)",
      "Usage": "Plastering",
      "Wash Type": "Double Washed",
      "Sieve Zone": "Zone IV",
      "Compliance": "IS 383",
      "Silt Content": "< 3%",
      "Color": "Grey",
      "Particle Shape": "Cubical"
    },
    description: "Plastering M-sand is a type of Manufactured Sand (M-Sand) specifically processed for plastering, created by crushing hard rocks like granite into fine, consistent particles.",
    features: ["Double washed", "IS 383 compliant", "Cubical particle shape", "Ideal for plastering"],
  }),

  // M Sand in Thiruvallur
  build("M Sand in Thiruvallur", 1100, "Tonne", "construction-sand", {
    color: "Gray",
    material: "M Sand",
    moq: "35 Tonne",
    specs: {
      "Grade": "Concrete (M-Sand)",
      "Wash Type": "Double Washed",
      "Grading Zone": "Zone III",
      "Color": "Grey",
      "Max Particle Size": "< 4.75 mm",
      "IS Code Compliance": "IS 383",
      "Form": "Crushed",
      "Manufacturing Process": "VSI"
    },
    description: "M-Sand (Manufactured Sand) is a sustainable, high-quality fine aggregate produced by crushing hard rocks like granite into small, angular particles.",
    features: ["VSI manufactured", "IS 383 compliant", "Double washed", "Premium quality"],
  }),

  // Sand in Thiruvallur
  build("Sand in Thiruvallur", 1000, "Tonne", "construction-sand", {
    color: "Brown",
    material: "Construction Sand",
    moq: "35 Tonne",
    specs: {
      "Type of Sand": "River Sand",
      "Application": "Construction",
      "Grading Zone": "Zone IV",
      "Color": "Brown",
      "Packaging Type": "Loose / Tipper",
      "Form": "Sand",
      "Washing Method": "Double Washed",
      "Standard Compliance": "IS 383"
    },
    description: "Construction sand is a fine aggregate composed of small, loose grains of rock and minerals, primarily quartz (silica).",
    additionalInfo: "Packaging Details: lorry",
    features: ["IS 383 compliant", "Double washed", "Premium construction sand"],
  }),

  // Sea Sand for Construction
  build("Sea Sand for Construction", 1500, "Tonne", "river-sand", {
    color: "Brown",
    material: "Sea Sand",
    moq: "35 Tonne",
    specs: {
      "Sand Type": "Natural Sea Sand",
      "Packaging Size": "ton",
      "Packaging Type": "Loose",
      "Color": "Brown",
      "Usage/Application": "Construction",
      "Country of Origin": "Made in India"
    },
    description: "Sea sand is typically clean, gritty, and free from excessive silt, clay, or organic matter.",
    additionalInfo: "Packaging Details: Ton",
    features: ["Natural sea sand", "Good for construction", "Clean and gritty"],
  }),

  // GSB Granular Sub Base
  build("GSB Granular Sub Base", 950, "Bag", "gravel-stone", {
    material: "GSB Aggregate",
    moq: "Not specified",
    specs: {
      "Material Type": "Cold Mix",
      "Pack Size": "ton",
      "Usage": "Crack Filling",
      "Usage/Application": "ROADWORKS",
      "Color": "Gray",
      "Form": "Chips",
      "Country of Origin": "Made in India",
      "Grade Standard": "GRADE-A"
    },
    description: "The granular subbase forms the lowest (bottom) layer of the pavement structure, and acts as the principal foundation for the subsequent road profile.",
    applications: ["Road GSB layer", "Airport runways", "Highway construction"],
    features: ["GRADE-A quality", "Ideal for roadworks", "Excellent foundation material"],
  }),

  // Construction Stone Dust
  build("Construction Stone Dust", 950, "Tonne", "stone-dust", {
    color: "Gray",
    material: "Stone Dust",
    moq: "30 Tonne",
    specs: {
      "Type/Grade": "Crusher Dust",
      "Color": "Black",
      "Usage": "Construction",
      "Form": "Powder",
      "Type": "sand",
      "Country of Origin": "Made in India"
    },
    description: "Stone dust is a fine, granular material that's a byproduct of crushing stone, and is also known as stone screenings or rock dust.",
    features: ["Crusher dust", "Ideal for construction", "Versatile application"],
  }),

  // Quarry Dust
  build("Quarry Dust", 1000, "Tonne", "stone-dust", {
    color: "Gray",
    material: "Quarry Dust",
    moq: "15 Tonne",
    specs: {
      "Type/Grade": "M-Sand (Concrete)",
      "Color": "Gray",
      "Type": "powder",
      "Standard": "1",
      "Form": "Powder",
      "Country of Origin": "Made in India"
    },
    description: "Quarry dust, also known as stone dust or rock dust, is a fine particulate material produced during the crushing of rocks in quarries.",
    features: ["M-Sand grade", "Ideal for concrete", "Premium quarry dust"],
  }),

  // Red Gravel Sand
  build("Red Gravel Sand", 1000, "Tonne", "red-soil", {
    color: "Red",
    material: "Red Gravel Sand",
    moq: "30 Tonne",
    specs: {
      "Size": "sand",
      "Grade": "Soiling Stone",
      "Material": "Red Gravel",
      "Form": "Dust / Powder",
      "Application": "Filling",
      "Color": "Red",
      "Packaging Type": "Loose / Bulk"
    },
    features: ["Red gravel", "Ideal for filling", "Premium quality"],
  }),

  // Crushed Stone in Thiruvallur
  build("Crushed Stone in Thiruvallur", 950, "Tonne", "crushed-stone", {
    color: "Grey",
    material: "Crushed Stone",
    moq: "35 Tonne",
    specs: {
      "Size": "20mm,30mm,40mm",
      "Product Form": "Aggregate",
      "Material": "Bluestone",
      "Usage/Application": "Concreting",
      "Shape": "Cubical",
      "Color": "Grey",
      "Compliant With": "IS 383"
    },
    description: "Crushed stone is a versatile, angular construction aggregate produced by mining natural rock.",
    features: ["IS 383 compliant", "Bluestone material", "Cubical shape"],
  }),

  // Construction Material
  build("Construction Material", 1200, "Tonne", "construction-sand", {
    material: "Mixed Material",
    moq: "1200 Tonne",
    specs: {
      "Size": "20 mm",
      "Product Form": "Aggregate",
      "Construction Material Type": "construction material",
      "Packaging Type": "Truck",
      "Usage/Application": "Concreting",
      "Country of Origin": "Made in India"
    },
    description: "Construction material refers to any substance used to build structures, ranging from natural materials like wood, stone, and soil to synthetic materials.",
    additionalInfo: "Packaging Details: Truck",
    features: ["Versatile construction material", "Premium quality", "Ideal for various applications"],
  }),

  // 20mm Construction Aggregate
  build("20mm Construction Aggregate", 1000, "Tonne", "construction-aggregates", {
    color: "Gray",
    material: "Aggregate",
    moq: "30 Tonne",
    specs: {
      "Product Type": "Crushed Stone",
      "Size": "20 mm",
      "Usage": "Construction",
      "Form": "Solid",
      "Color": "Gray",
      "Grade Standard": "A+"
    },
    description: "Construction aggregates are coarse or fine particulate materials, such as sand, gravel, and crushed stone, used in the construction industry.",
    features: ["A+ Grade", "20mm size", "Premium aggregate"],
  }),

  // 20mm 40mm Aggregates Jali Stone
  build("20mm 40mm Aggregates Jali Stone", 1000, "Tonne", "gravel-stone", {
    color: "Mixed",
    material: "Jali Stone",
    moq: "1000 Tonne",
    specs: {
      "Size": "20 mm",
      "Product Form": "Aggregate",
      "Material": "Granite",
      "Usage/Application": "Concreting",
      "Shape": "Cubical",
      "Color": "Grey",
      "Compliant With": "IS 383"
    },
    description: "20mm and 40mm aggregates are crushed stone sizes used in construction.",
    features: ["IS 383 compliant", "Granite material", "Cubical shape"],
  }),

  // Construction River Sand Bulk
  build("Construction River Sand Bulk", 100, "Cubic Feet", "river-sand", {
    color: "Brown",
    material: "River Sand",
    moq: "200 Cubic Feet",
    specs: {
      "Application": "t",
      "Source": "Vellore",
      "Sand Zone (IS 383)": "t",
      "Color": "Brown",
      "Packaging Size": "50 kg",
      "Country of Origin": "Made in India",
      "Grade": "Plastering",
      "Usage/Application": "Construction"
    },
    description: "River sand is a naturally occurring, granular material found in riverbeds and riverbanks.",
    features: ["Natural river sand", "Ideal for plastering", "Vellore source"],
  }),

  // River Sand in Thiruvallur
  build("River Sand in Thiruvallur", 100, "Cubic Feet", "river-sand", {
    color: "Brown",
    material: "River Sand",
    moq: "Not specified",
    specs: {
      "Grade": "Concreting",
      "Source": "Andhra",
      "Color": "Brown",
      "Form": "Loose",
      "Silt Content": "3% - 5%",
      "IS Grading Zone": "Zone I",
      "Washing Type": "Double Washed"
    },
    description: "River sand is a natural, fine-grained material sourced from riverbeds and banks.",
    features: ["Double washed", "IS Zone I", "Premium river sand"],
  }),

  // Quarry Stone Dust Premium
  build("Quarry Stone Dust Premium", 950, "Ton", "stone-dust", {
    color: "Gray",
    material: "Stone Dust",
    moq: "50 Ton",
    specs: {
      "Type/Grade": "M-Sand (Concrete)",
      "Usage": "Construction",
      "Packaging Type": "Loose",
      "Usage/Application": "Construction",
      "Type": "Stone Dust",
      "Color": "Gray",
      "Density": "1500 Kg/m3",
      "Yield": "89%"
    },
    description: "We are engaged in offering a wide range of Quarry Stone Dust to our clients. Our range of all products is widely appreciated by our clients.",
    features: ["M-Sand grade", "High yield", "Premium quarry dust"],
  }),

  // Construction Stone Dust Fine
  build("Construction Stone Dust Fine", 850, "Ton", "stone-dust", {
    color: "Gray",
    material: "Stone Dust",
    moq: "50 Ton",
    specs: {
      "Type/Grade": "Crusher Dust",
      "Color": "Gray",
      "Usage": "Construction",
      "Usage/Application": "Construction",
      "Type": "Stone Dust",
      "Standard": "A",
      "Form": "Powder",
      "Density": "1680 Kg/m3."
    },
    description: "We are engaged in offering a wide range of Construction Stone Dust to our clients. Our range of all products is widely appreciated by our clients.",
    features: ["Crusher dust", "A Standard", "Premium quality"],
  }),

  // Red Soil and Red Mud
  build("Red Soil And Red Mud", 900, "Tonne", "red-soil", {
    color: "Red",
    material: "Red Soil / Mud",
    moq: "15 Tonne",
    specs: {
      "Form": "Used for Gardening purpose",
      "Packaging Size": "UNIT",
      "Moisture Percentage": "<20 %",
      "Fe2O3 Percentage": "20–25 %",
      "Usage/Application": "Gardening",
      "Country of Origin": "Made in India",
      "Material": "Garden Material"
    },
    description: "Red sand, often found in gardening contexts, is characterized by its reddish-brown to reddish-yellow color, primarily due to high iron oxide content.",
    additionalInfo: "Packaging Details: Tarus",
    features: ["Rich in iron oxide", "Ideal for gardening", "Premium red soil"],
  }),

  // Red Mud in Thiruvallur
  build("Red Mud in Thiruvallur", 45, "Cubic Feet", "red-soil", {
    color: "Deep Red",
    material: "Red Mud",
    moq: "100 Cft",
    specs: {
      "Form": "Dry Powder",
      "Packaging Type": "Truck Load"
    },
    description: "Red sand is a distinctively colored, iron-oxide rich, fine-to-coarse soil material often associated with arid landscapes.",
    features: ["Iron-oxide rich", "Excellent binding properties", "Ideal for landscaping"],
  }),

  // Crushed Stone Aggregate Fine
  build("Crushed Stone Aggregate Fine", 1100, "Tonne", "crushed-stone", {
    color: "Black",
    material: "Crushed Stone",
    moq: "30 Tonne",
    specs: {
      "Size": "6 mm",
      "Product Form": "Aggregate",
      "Form": "Solid",
      "Usage/Application": "Construction",
      "Color": "Black",
      "Type": "solid"
    },
    description: "Crushed stone is a construction aggregate formed by breaking rocks into smaller pieces, typically at quarries.",
    features: ["6mm size", "Premium crushed stone", "Versatile application"],
  }),

  // Earth Filling Sand
  build("Earth Filling Sand", 25, "Cubic Feet", "construction-sand", {
    color: "Brown",
    material: "Earth Fill",
    moq: "700 Cubic Feet",
    specs: {
      "Sand Type": "FILLING SAND",
      "Type": "Filling sand",
      "Color": "Brown",
      "Application": "Filling",
      "IS Standard Compliance": "IS 383",
      "Usage/Application": "FILLING",
      "Standard": "A"
    },
    description: "Earth filling sand, often referred to as fill sand or backfill sand, is a coarse, granular material primarily used for filling voids and leveling surfaces.",
    additionalInfo: "Packaging Details: TIPPER LORRY",
    applications: ["Plot filling", "Land leveling", "Foundation backfill"],
    features: ["IS 383 compliant", "A Standard", "Ideal for filling"],
  }),

  // Red Soil for Gardening
  build("Red Soil for Gardening", 950, "Bag", "garden-soil", {
    color: "Deep Red",
    material: "Red Soil",
    moq: "35 Bag",
    specs: {
      "Soil Type": "Red soil",
      "Packaging Size": "TON",
      "Application": "Gardening",
      "Material": "Red Soil",
      "Usage/Application": "Gardening",
      "Usage Area": "Farmhouse, Nursery, Terrace garden, Home garden, Public garden",
      "Country of Origin": "Made in India"
    },
    description: "Red sand, often found in gardening contexts, is characterized by its reddish-brown to reddish-yellow color, primarily due to high iron oxide content.",
    additionalInfo: "Packaging Details: LORRY TIPPER",
    applications: ["Home gardens", "Nurseries", "Rooftop gardening", "Landscaping"],
    features: ["Rich in nutrients", "Ideal for gardening", "Premium red soil"],
  }),

  // Sea Sand for Children Playground
  build("Sea Sand for Children Playground", 90, "Kg", "playground-sand", {
    color: "Golden White",
    material: "Sea Sand",
    moq: "700 Kg",
    rating: 4.9,
    specs: {
      "Grain Size": "0.3–0.8 mm",
      "Safety Grade": "Dust Free, Washed Sand",
      "Packaging Size": "ton",
      "Usage/Application": "Construction",
      "Color": "Brown",
      "Country of Origin": "Made in India",
      "Type": "Sea Sand",
      "Sand Type": "White Sand"
    },
    description: "Playground sand is a specialized type of sand designed for children's play areas, focusing on safety and recreation.",
    applications: ["School playgrounds", "Kids play areas", "Sandpits", "Beach volleyball courts"],
    features: ["Dust free", "Washed sand", "Safety grade", "Soft and smooth"],
  }),
];

// Helper functions
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const getRelated = (p: Product, n = 4) =>
  products.filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, n);

// Get unique products by name (removing duplicates)
export const getUniqueProducts = () => {
  const seen = new Set();
  return products.filter((p) => {
    const key = p.name.toLowerCase().trim();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

// Get products by category
export const getProductsByCategory = (category: CategoryKey) => {
  return products.filter((p) => p.category === category);
};

// Get featured products
export const getFeaturedProducts = (limit = 8) => {
  return products
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
};