export interface Review {
  name: string;
  role: string;
  location: string;
  rating: number;
  text: string;
  date: string;
}

export const reviews: Review[] = [
  {
    name: "Ramesh Kumar",
    role: "Civil Contractor",
    location: "Anna Nagar, Chennai",
    rating: 5,
    text: "SSR Associates has been our go-to supplier for M Sand and blue metal for over 3 years. Consistent quality, on-time delivery and honest pricing. Highly recommended.",
    date: "March 2026",
  },
  {
    name: "Priya Venkatesh",
    role: "Homeowner",
    location: "Porur, Chennai",
    rating: 5,
    text: "Ordered river sand and 20mm aggregate for my house construction. Material was delivered the same day and the quality exceeded expectations. Excellent service team.",
    date: "February 2026",
  },
  {
    name: "Suresh Babu",
    role: "Builder",
    location: "OMR, Chennai",
    rating: 4,
    text: "Bulk orders for our apartment project handled smoothly. Their team coordinated multiple tipper loads without a single delay. Will continue working with them.",
    date: "January 2026",
  },
  {
    name: "Anitha Ramanathan",
    role: "Landscape Designer",
    location: "Adyar, Chennai",
    rating: 5,
    text: "The red soil for our garden project was fresh, nutrient-rich and free of stones. They understood exactly what a landscape project needs. Fantastic!",
    date: "December 2025",
  },
  {
    name: "Karthik Iyer",
    role: "Architect",
    location: "Velachery, Chennai",
    rating: 5,
    text: "Plastering M sand from SSR gives us the finish we want every single time. Their material passes site QC tests without any issues.",
    date: "November 2025",
  },
  {
    name: "Mohammed Farooq",
    role: "PMC Consultant",
    location: "Thiruvallur",
    rating: 5,
    text: "GSB and WMM supplied for a road project were IS-compliant and delivered per schedule. Professional operation.",
    date: "October 2025",
  },
];

export const averageRating =
  reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
