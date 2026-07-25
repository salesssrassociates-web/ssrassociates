// components/chat/botResponses.ts

// WhatsApp number (change this to your number)
const WHATSAPP_NUMBER = "919040870732";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

// Helper function to create WhatsApp link in Markdown format
function createWhatsAppLink(text: string = "Chat on WhatsApp"): string {
  return `[${text}](${WHATSAPP_URL})`;
}

// Helper function to create phone link in Markdown format
function createPhoneLink(text: string = "+91 9040870732"): string {
  return `[${text}](tel:${WHATSAPP_NUMBER})`;
}

// Helper function to create email link in Markdown format
function createEmailLink(text: string = "sales.ssrassociates@gmail.com"): string {
  return `[${text}](mailto:sales.ssrassociates@gmail.com)`;
}

// Product Database
const products = {
  sand: {
    name: "Sand",
    subTypes: ["M Sand", "P Sand", "River Sand", "Plastering Sand", "Filling Sand", "Earth Filling Sand"]
  },
  aggregate: {
    name: "Aggregate",
    subTypes: ["20mm", "30mm", "40mm", "50mm", "Blue Metal", "Gravel", "Rubble Stone"]
  },
  dust: {
    name: "Stone Dust",
    subTypes: ["Stone Dust", "Quarry Dust", "Crusher Dust"]
  },
  soil: {
    name: "Soil",
    subTypes: ["Red Soil", "Garden Soil", "Red Mud"]
  },
  silica: {
    name: "Silica Sand",
    subTypes: ["Washed Silica Sand"]
  },
  road: {
    name: "Road Materials",
    subTypes: ["WMM Wet Mix", "GSB Material"]
  }
};

// Price Database
const prices = {
  "m sand": "₹1050/Tonne",
  "p sand": "₹1200/Tonne",
  "plastering sand": "₹1200/Tonne",
  "river sand natural": "₹1800/Ton",
  "river sand construction": "₹1500/Ton",
  "river sand brown": "₹1500/Ton",
  "river sand black": "₹1050/Ton",
  "filling sand": "₹600/Ton",
  "earth filling sand": "₹550/Ton",
  "basement filling sand": "₹600/Ton",
  "20mm aggregate": "₹950/Ton",
  "30mm aggregate": "₹1050/Ton",
  "40mm aggregate": "₹1000/Ton",
  "50mm aggregate": "₹1050/Ton",
  "blue metal": "₹1000/Tonne",
  "construction gravel": "₹950/Ton",
  "stone dust": "₹950/Tonne",
  "quarry dust": "₹1000/Tonne",
  "crusher dust": "₹1000/Tonne",
  "silica sand": "₹3500/Tonne",
  "garden red soil": "₹40/Kg",
  "red soil": "₹950/Bag",
  "playground sand": "₹90/Kg",
  "red mud": "₹950/Bag",
  "wmm wet mix": "Contact for pricing",
  "gsb material": "Contact for pricing"
};

// Keywords for intent detection
const keywords = {
  greeting: ["hello", "hi", "hey", "good morning", "good afternoon", "good evening", "namaste", "vanakkam"],
  product: ["product", "products", "supply", "supplies", "material", "materials", "what do you sell"],
  price: ["price", "rate", "cost", "quotation", "quote", "estimate", "pricing", "how much"],
  availability: ["available", "stock", "in stock", "availability", "have stock", "quantity"],
  delivery: ["delivery", "deliver", "transport", "shipping", "supply", "lorry", "vehicle"],
  location: ["location", "address", "map", "where", "located", "office", "near"],
  contact: ["contact", "phone", "mobile", "call", "number", "email", "reach"],
  about: ["about", "company", "established", "since", "history", "background", "who"],
  hours: ["hours", "timing", "open", "close", "working", "business hours", "time"],
  whatsapp: ["whatsapp", "whats app", "wa"],
  bulk: ["bulk", "large order", "project", "contractor", "builder", "construction", "bulk order"],
  booking: ["book", "order", "purchase", "buy", "place order", "book order"]
};

// Function to extract product from message
function extractProduct(message: string): string | null {
  const lowerMsg = message.toLowerCase();
  
  for (const [product, data] of Object.entries(products)) {
    if (lowerMsg.includes(product)) return data.name;
    for (const sub of data.subTypes) {
      if (lowerMsg.includes(sub.toLowerCase())) return sub;
    }
  }
  return null;
}

// Function to check if message is asking about price
function isPriceQuery(message: string): boolean {
  const lowerMsg = message.toLowerCase();
  return keywords.price.some(k => lowerMsg.includes(k));
}

// Function to check if message is asking about availability
function isAvailabilityQuery(message: string): boolean {
  const lowerMsg = message.toLowerCase();
  return keywords.availability.some(k => lowerMsg.includes(k));
}

// Function to detect intent
function detectIntent(message: string): string {
  const lowerMsg = message.toLowerCase();
  
  for (const [key, data] of Object.entries(products)) {
    if (lowerMsg.includes(key)) return "product";
    for (const sub of data.subTypes) {
      if (lowerMsg.includes(sub.toLowerCase())) return "product";
    }
  }
  
  if (keywords.price.some(k => lowerMsg.includes(k))) return "price";
  
  for (const [intent, words] of Object.entries(keywords)) {
    if (words.some(k => lowerMsg.includes(k))) return intent;
  }
  
  return "unknown";
}

// Main response function
export function getBotResponse(query: string): string {
  if (!query || query.trim().length === 0) {
    return `👋 **Hello! I'm SSR Assistant**

I am the official AI Sales Assistant for SSR ASSOCIATES.

I can help you with:
• Product Information
• Pricing & Quotations
• Delivery Details
• Bulk Orders
• Company Information

**How can I assist you today?**

💬 ${createWhatsAppLink("Chat with us on WhatsApp")}`;
  }

  const normalizedQuery = query.toLowerCase().trim();
  const intent = detectIntent(query);
  const product = extractProduct(query);

  // --- Product Specific Responses ---
  if (product) {
    let priceInfo = "";
    let productInfo = "";
    
    for (const [key, value] of Object.entries(prices)) {
      if (product.toLowerCase().includes(key) || key.includes(product.toLowerCase())) {
        priceInfo = `**Price:** ${value}`;
        break;
      }
    }
    
    for (const [cat, data] of Object.entries(products)) {
      if (data.subTypes.some(s => s.toLowerCase() === product.toLowerCase())) {
        productInfo = getProductDescription(product);
        break;
      }
    }
    
    if (isPriceQuery(query) && priceInfo) {
      return `💰 **${product} - Pricing**

${priceInfo}

✅ Premium Quality
✅ Construction Grade
✅ Bulk Supply Available

**Minimum Order:** 50 Ton

💬 ${createWhatsAppLink("Chat on WhatsApp for bulk discount")}`;
    }
    
    if (isAvailabilityQuery(query)) {
      return `📦 **${product} - Availability**

✅ Currently in Stock
✅ Bulk Quantity Available
✅ Immediate Dispatch Available

**Contact us for exact quantity:**
💬 ${createWhatsAppLink("Chat on WhatsApp")}
📞 ${createPhoneLink()}`;
    }
    
    return `🏗 **${product}**

${getProductDescription(product)}

${priceInfo || "Contact us for pricing"}

✅ Premium Quality
✅ Construction Grade
✅ Bulk Supply Available

💬 ${createWhatsAppLink("Chat on WhatsApp for details")}`;
  }

  // --- Intent based responses ---

  // Greeting
  if (intent === "greeting") {
    return `👋 **Hello! Welcome to SSR ASSOCIATES**

How can I help you today?

I can assist you with:
• Product Information & Pricing
• Availability & Stock
• Delivery & Transport
• Bulk Orders
• Company Information

💬 ${createWhatsAppLink("Chat with us on WhatsApp")}`;
  }

  // Products
  if (intent === "product") {
    return `🏗 **Products We Supply**

**Construction Sand**
• M Sand (Construction Grade) - ₹1050/Tonne
• P Sand (Plastering) - ₹1200/Tonne
• River Sand - ₹1500-1800/Ton
• Plastering Sand - ₹1200/Tonne
• Filling Sand - ₹600/Ton
• Earth Filling Sand - ₹550/Ton

**Aggregates**
• 20mm Aggregate - ₹950/Ton
• 30mm Aggregate - ₹1050/Ton
• 40mm Aggregate - ₹1000/Ton
• 50mm Aggregate - ₹1050/Ton
• Blue Metal - ₹1000/Tonne

**Other Materials**
• Stone Dust - ₹950/Tonne
• Quarry Dust - ₹1000/Tonne
• Silica Sand - ₹3500/Tonne
• Red Soil - ₹950/Bag
• Garden Soil - ₹40/Kg

Want specific product details? Ask me about any product!

💬 ${createWhatsAppLink("Chat on WhatsApp for pricing")}`;
  }

  // Price
  if (intent === "price") {
    const productName = extractProduct(query);
    if (productName) {
      let priceInfo = "";
      for (const [key, value] of Object.entries(prices)) {
        if (productName.toLowerCase().includes(key) || key.includes(productName.toLowerCase())) {
          priceInfo = `**${productName} Price:** ${value}`;
          break;
        }
      }
      if (priceInfo) {
        return `💰 **Price Information**

${priceInfo}

✅ Competitive Rates
✅ Bulk Discount Available
✅ GST Invoice Provided

💬 ${createWhatsAppLink("Chat on WhatsApp for best price")}`;
      }
    }
    
    return `💰 **Price Enquiry**

Prices vary based on:
• Order Quantity
• Delivery Location
• Market Rates
• Product Specifications

**For accurate pricing and quotation:**

💬 ${createWhatsAppLink("Chat on WhatsApp")}
📞 ${createPhoneLink()}
📧 ${createEmailLink()}

**Click the WhatsApp link above for a quick quote!**`;
  }

  // Availability
  if (intent === "availability") {
    return `📦 **Stock Availability**

✅ Wide range of products in stock
✅ Bulk quantity available
✅ Ready for dispatch

**To check specific product availability:**
💬 ${createWhatsAppLink("Chat on WhatsApp")}
📞 ${createPhoneLink()}

We'll respond within minutes!`;
  }

  // Delivery
  if (intent === "delivery") {
    return `🚚 **Delivery Information**

✅ Delivery across Chennai & Tamil Nadu
✅ Bulk Orders & Lorry Supply
✅ Site Delivery Available
✅ On-Time Guarantee

**Delivery charges depend on:**
• Quantity
• Distance
• Location

💬 ${createWhatsAppLink("Chat on WhatsApp for delivery schedule")}`;
  }

  // Location
  if (intent === "location") {
    return `📍 **Our Office**

**SSR ASSOCIATES**
No.9 Railway Colony 3rd Street,
Aminjikarai,
Chennai - 600029,
Tamil Nadu

📞 ${createPhoneLink()}
💬 ${createWhatsAppLink("Chat on WhatsApp")}
📧 ${createEmailLink()}

**Directions available on request!**`;
  }

  // Contact
  if (intent === "contact") {
    return `📞 **Contact Us**

**Phone:** ${createPhoneLink()}
**WhatsApp:** ${createWhatsAppLink("Click to chat")}
**Email:** ${createEmailLink()}

**Business Hours:**
Monday - Sunday: 8:00 AM - 8:00 PM

💬 ${createWhatsAppLink("Chat with us instantly on WhatsApp")}`;
  }

  // About
  if (intent === "about") {
    return `🏢 **About SSR ASSOCIATES**

Established in 2018, SSR ASSOCIATES is a trusted supplier of premium construction materials in Chennai, Tamil Nadu.

**Our Specialties:**
• Premium Quality Materials
• Competitive & Honest Pricing
• Timely Delivery
• Customer Satisfaction

**Trusted by:**
Builders • Contractors • Engineers • Industries

💬 ${createWhatsAppLink("Chat on WhatsApp for more details")}`;
  }

  // Hours
  if (intent === "hours") {
    return `🕐 **Business Hours**

**Monday - Sunday**
8:00 AM - 8:00 PM

For urgent inquiries, ${createWhatsAppLink("chat with us on WhatsApp")} anytime!`;
  }

  // WhatsApp
  if (intent === "whatsapp") {
    return `💬 **Chat with us on WhatsApp**

${createWhatsAppLink("Click here to chat on WhatsApp")}

We respond within minutes! 

📱 WhatsApp: +91 9040870732

Click the link above to start chatting now!`;
  }

  // Bulk
  if (intent === "bulk") {
    return `🏗 **Bulk & Project Supply**

We specialize in bulk construction material supply for:
✅ Builders
✅ Contractors
✅ Engineers
✅ Industries
✅ Large Construction Projects

**Minimum Order:** 50 Ton

💬 ${createWhatsAppLink("Chat on WhatsApp for bulk rates")}`;
  }

  // Booking / Order
  if (intent === "booking") {
    return `📋 **Booking & Orders**

To place an order or book materials:
💬 ${createWhatsAppLink("Chat on WhatsApp")}
📞 ${createPhoneLink()}
📧 ${createEmailLink()}

We'll assist with:
• Product Selection
• Pricing
• Delivery Schedule
• Order Confirmation

Click the WhatsApp link above to place your order!`;
  }

  // --- Generic / Unknown Response ---
  return `🤔 **I'm not sure I understand fully**

I can help you with:
• Product Information
• Pricing & Quotations
• Delivery Details
• Bulk Orders
• Company Information

**Try asking me about:**
"M Sand price"
"River Sand delivery"
"Bulk order for construction"
"Where is your office"

💬 ${createWhatsAppLink("Chat with us on WhatsApp for immediate assistance")}`;
}

// Helper function to get product description
function getProductDescription(product: string): string {
  const descriptions: Record<string, string> = {
    "M Sand": "✅ Construction Grade\n✅ Double Washed\n✅ High Strength",
    "P Sand": "✅ Gray Color\n✅ Fine Quality\n✅ Perfect for Plastering",
    "River Sand": "✅ Fine Quality\n✅ Construction Grade\n✅ Washed & Screened",
    "Plastering Sand": "✅ Fine Quality\n✅ Perfect for Plastering\n✅ Construction Grade",
    "Filling Sand": "✅ Construction Filling\n✅ Bulk Supply\n✅ Site Delivery",
    "Earth Filling Sand": "✅ Construction Filling\n✅ Bulk Supply\n✅ Site Delivery",
    "20mm Aggregate": "✅ IS Certified\n✅ Construction Grade\n✅ Bulk Supply",
    "30mm Aggregate": "✅ IS Certified\n✅ Construction Grade\n✅ Bulk Supply",
    "40mm Aggregate": "✅ IS Certified\n✅ Construction Grade\n✅ Bulk Supply",
    "50mm Aggregate": "✅ IS Certified\n✅ Construction Grade\n✅ Bulk Supply",
    "Blue Metal": "✅ IS Certified\n✅ Construction Grade\n✅ Bulk Supply",
    "Construction Gravel": "✅ IS Certified\n✅ Construction Grade\n✅ Bulk Supply",
    "Stone Dust": "✅ Fine Quality\n✅ Construction Use\n✅ Land Filling",
    "Quarry Dust": "✅ Fine Quality\n✅ Construction Use\n✅ Land Filling",
    "Crusher Dust": "✅ Fine Quality\n✅ Construction Use\n✅ Land Filling",
    "Silica Sand": "✅ Washed & Processed\n✅ High Purity\n✅ Industrial Grade",
    "Red Soil": "✅ Premium Quality\n✅ Garden & Landscaping\n✅ Bulk Supply",
    "Garden Soil": "✅ Premium Quality\n✅ Garden & Landscaping\n✅ Bulk Supply",
    "Red Mud": "✅ Premium Quality\n✅ Garden & Landscaping\n✅ Bulk Supply",
    "WMM Wet Mix": "✅ Road Work\n✅ Construction Grade\n✅ Bulk Supply",
    "GSB Material": "✅ Road Work\n✅ Construction Grade\n✅ Bulk Supply"
  };
  
  return descriptions[product] || "✅ Premium Quality\n✅ Construction Grade\n✅ Bulk Supply Available";
}