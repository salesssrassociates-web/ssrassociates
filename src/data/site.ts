// data/site.ts
export const site = {
  name: "SSR ASSOCIATES",
  tagline: "Trusted Supplier of Construction Sand, Aggregates & Excavation",
  established: 2018,
  gst: "33BJHPS0479L1ZR",
  address: "No.9 Railway Colony 3rd Street, Aminjikarai, Chennai",
  phones: ["9040870732", "9884224762"], // Removed incomplete number
  email: "sales.ssrassociates@gmail.com",
  whatsapp: "919040870732", // Fixed: Added country code
} as const;

export const whatsappLink = (message = "Hello SSR ASSOCIATES, I would like to enquire about your products.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const telLink = (phone: string) => `tel:+91${phone.replace(/\D/g, "")}`;