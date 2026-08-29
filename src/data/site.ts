// data/site.ts
export const site = {
  name: "SSR ASSOCIATES",
  tagline: "Trusted Supplier of Construction Sand, Aggregates & Excavation",
  established: 2018,
  gst: "33BJHPS0479L1ZR",
  address: "No.9 Railway Colony 3rd Street, Aminjikarai, Chennai",
  
  // Phone numbers with country code
  phones: [
    "+919840870732",
    "+919884224762",
    "+917550321243",
  ],
  
  whatsapp: "919840870732",
  email: "sales.ssrassociates@gmail.com",
  
  // EmailJS Configuration - Using Environment Variables
  emailjs: {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_853cfmj",
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_f0kz5ok",
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "pMv5sbOVGfZiZ8ga2",
  }
} as const;

// ... rest of your code remains the same

// Tel link formatter - removes spaces and special characters
export const telLink = (phone: string) =>
  `tel:${phone.replace(/\s/g, "")}`;

// WhatsApp link formatter
export const whatsappLink = (
  message = "Hello SSR ASSOCIATES, I would like to enquire about your products."
) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

// Format phone for display
export const formatPhone = (phone: string) => {
  const clean = phone.replace(/\D/g, "");
  if (clean.length === 10) {
    return `+91 ${clean.slice(0, 5)} ${clean.slice(5)}`;
  }
  if (clean.length === 12 && clean.startsWith('91')) {
    const number = clean.slice(2);
    return `+91 ${number.slice(0, 5)} ${number.slice(5)}`;
  }
  return phone;
};