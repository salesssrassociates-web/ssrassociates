import p1 from "@/assets/project1.jpg";
import p2 from "@/assets/project2.jpg";
import p3 from "@/assets/project7.jpg";
import p4 from "@/assets/project4.jpg";
import p5 from "@/assets/project5.jpg";
import p6 from "@/assets/project6.jpg";

export interface ProjectItem {
  title: string;
  location: string;
  completed: string;
  description: string;
  image: string;
  materials: string[];
}

export const projects: ProjectItem[] = [
  {
    title: "Residential Tower Foundation",
    location: "OMR, Chennai",
    completed: "January 2026",
    description:
      "Supplied 4,200 tonnes of M sand, 20mm aggregate and GSB for the foundation and basement of a 14-storey residential tower.",
    image: p4,
    materials: ["Gray M Sand", "20mm Aggregate", "GSB", "Basement Filling Sand"],
  },
  {
    title: "State Highway Widening",
    location: "Thiruvallur District",
    completed: "November 2025",
    description:
      "Delivered WMM, GSB and 40mm crushed stone for a 12 km road widening project completed on schedule.",
    image: p2,
    materials: ["WMM Wet Mix", "GSB Granular Sub Base", "40mm Crushed Stone"],
  },
  {
    title: "Apartment Block Construction",
    location: "Aminjikarai, Chennai",
    completed: "August 2025",
    description:
      "Continuous supply of plastering M sand, P sand and blue metal for a premium 9-floor apartment block.",
    image: p6,
    materials: ["Plastering M Sand", "Gray P Sand", "Blue Metal 20mm"],
  },
  {
    title: "IT Park Site Preparation",
    location: "Sriperumbudur",
    completed: "May 2025",
    description:
      "Large-scale earth filling and excavation for a 12-acre IT park site including compaction and levelling.",
    image: p3,
    materials: ["Earth Filling Sand", "Excavation Service", "Red Gravel Sand"],
  },
  {
    title: "School Playground Development",
    location: "Anna Nagar, Chennai",
    completed: "February 2025",
    description:
      "Supplied triple-washed sea sand for a large children's playground with sandpits and play zones.",
    image: p1,
    materials: ["Sea Sand for Children Playground", "Red Soil for Gardening"],
  },
  {
    title: "Landscape & Garden Project",
    location: "ECR, Chennai",
    completed: "December 2024",
    description:
      "Delivered enriched red soil and red mud for a 2-acre luxury villa landscape and organic garden design.",
    image: p5,
    materials: ["Garden Red Soil", "Red Mud", "Playground Sand"],
  },
];
