// components/chat/botResponses.ts
export function getBotResponse(query: string): string {
  const normalizedQuery = query.toLowerCase().trim();

  // Products
  if (normalizedQuery.includes("product") || normalizedQuery.includes("products")) {
    return `🏗 **Products**

We supply premium construction materials:

**Construction Sand**
• M Sand
• River Sand
• P Sand
• Plastering Sand

**Blue Metal**
• 20mm Aggregate
• 40mm Aggregate

**Other Materials**
• Stone Dust
• Quarry Dust
• Red Soil
• Garden Soil
• Earth Filling Sand
• Rubble Stone
• Silica Sand
• Construction Gravel
• Wet Mix
• Road Work Materials

Need specific product details? Ask me about any product!`;
  }

  // M Sand
  if (normalizedQuery.includes("m sand") || normalizedQuery.includes("msand")) {
    return `🏗 **Construction M Sand**

✔ Double Washed
✔ High Strength
✔ Concrete Grade
✔ Construction Use
✔ Bulk Supply

**Price starts from:** ₹1050/Tonne

Need latest price?
Click WhatsApp below.`;
  }

  // River Sand
  if (normalizedQuery.includes("river sand")) {
    return `🏗 **River Sand**

✔ Fine Quality
✔ Construction Grade
✔ Washed & Screened
✔ Bulk Supply Available

**Price starts from:** ₹950/Tonne

Need latest price?
Click WhatsApp below.`;
  }

  // Blue Metal / Aggregate
  if (normalizedQuery.includes("blue metal") || normalizedQuery.includes("aggregate") || normalizedQuery.includes("20mm") || normalizedQuery.includes("40mm")) {
    return `🏗 **Blue Metal / Aggregate**

**20mm Aggregate**
✔ Construction Grade
✔ IS Certified
✔ Bulk Supply

**40mm Aggregate**
✔ Heavy Construction
✔ Road Work
✔ Bulk Supply

**Price starts from:** ₹850/Tonne

Need latest price?
Click WhatsApp below.`;
  }

  // Stone Dust / Quarry Dust
  if (normalizedQuery.includes("stone dust") || normalizedQuery.includes("quarry dust")) {
    return `🏗 **Stone Dust / Quarry Dust**

✔ Fine Quality
✔ Construction Use
✔ Land Filling
✔ Bulk Supply

**Price starts from:** ₹700/Tonne

Need latest price?
Click WhatsApp below.`;
  }

  // Price / Rate / Quotation
  if (
    normalizedQuery.includes("price") ||
    normalizedQuery.includes("rate") ||
    normalizedQuery.includes("quotation") ||
    normalizedQuery.includes("estimate") ||
    normalizedQuery.includes("cost")
  ) {
    return `💰 **Price Enquiry**

Prices change based on:
• Quantity
• Delivery Location
• Market Rates

**Please contact us for today's latest price.**

Click the WhatsApp button below for a quick quote.`;
  }

  // Delivery
  if (
    normalizedQuery.includes("delivery") ||
    normalizedQuery.includes("deliver") ||
    normalizedQuery.includes("supply") ||
    normalizedQuery.includes("transport")
  ) {
    return `🚚 **Delivery Information**

We provide bulk delivery across Tamil Nadu.

✔ Fast Delivery
✔ Bulk Orders
✔ Lorry Supply
✔ Site Delivery
✔ On-Time Guarantee

Contact us for delivery scheduling and rates.`;
  }

  // Location / Address / Map
  if (
    normalizedQuery.includes("location") ||
    normalizedQuery.includes("address") ||
    normalizedQuery.includes("map") ||
    normalizedQuery.includes("where")
  ) {
    return `📍 **Our Office**

SSR ASSOCIATES
No.9 Railway Colony 3rd Street
Aminjikarai
Chennai - 600029

Click the WhatsApp button below to get Google Maps link.`;
  }

  // Contact / Phone / Call
  if (
    normalizedQuery.includes("contact") ||
    normalizedQuery.includes("phone") ||
    normalizedQuery.includes("mobile") ||
    normalizedQuery.includes("call") ||
    normalizedQuery.includes("number") ||
    normalizedQuery.includes("email")
  ) {
    return `📞 **Contact Us**

Phone: +91 90408 70732
Email: sales.ssrassociates@gmail.com

WhatsApp: +91 90408 70732

**Business Hours:**
Monday - Saturday: 8:00 AM - 8:00 PM
Sunday: Closed

Click WhatsApp below to chat instantly!`;
  }

  // About / Company
  if (
    normalizedQuery.includes("about") ||
    normalizedQuery.includes("company") ||
    normalizedQuery.includes("who") ||
    normalizedQuery.includes("established")
  ) {
    return `🏢 **About SSR ASSOCIATES**

Established in 2018, SSR ASSOCIATES is a trusted supplier of premium construction materials in Tamil Nadu.

**We Specialize In:**
• Construction Sand
• Aggregates
• Blue Metal
• River Sand
• M Sand
• Stone Dust
• Road Work Materials
• Bulk Construction Supplies

**Our Commitment:**
✓ Quality Materials
✓ Honest Pricing
✓ Timely Delivery
✓ Customer Satisfaction

Need more details? WhatsApp us!`;
  }

  // WhatsApp
  if (normalizedQuery.includes("whatsapp")) {
    return `💬 **Chat with us on WhatsApp**

Click the button below to start a chat.

We respond within minutes!`;
  }

  // Default / Unknown response
  return `Sorry, I couldn't find that information. 😅

Please contact our team on WhatsApp for immediate assistance.

Our team will help you with:
• Product Details
• Pricing
• Delivery
• Bulk Orders
• Any other queries

Click the WhatsApp button below!`;
}