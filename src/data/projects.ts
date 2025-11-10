
export type Project = {
  slug: string;
  title: string;
  shortDesc: string;
  tags: string[];
  status?: string;
  category: string;
};

export const projects: Project[] = [
  {
    slug: "martian-fluvial-structures",
    title: "Martian Fluvial Structures and Determination of their Age using Relative Dating",
    shortDesc:
      "Research focused on analyzing Martian fluvial structures and determining their geological age through relative dating techniques.",
  tags: ["Planetary Science", "Geology", "Remote Sensing", "Physics"],
  status: "Ongoing",
  category: "Planetary Science"
  },
  {
    slug: "interplanetary-hazards",
    title: "Interplanetary Factors and their Hazards on Earth and its Environment",
    shortDesc:
      "Examining the impact of interplanetary factors on Earth's environment and potential hazards they pose to our planet.",
  tags: ["Physics", "Planetary Science"],
  status: "Ongoing",
  category: "Physics"
  },
  {
    slug: "particle-accelerator-model",
    title: "Working Model of Small-Scale Particle Accelerator with AI for simulations",
    shortDesc:
      "A functional, small-scale particle accelerator model integrated with AI-driven remote sensing capabilities, showcased at the city-level science expo conducted by the National Council of Science Museums.",
  tags: ["Physics", "AI & ML"],
  status: "Completed",
  category: "Physics"
  },
  {
    slug: "gravitational-waves-model",
    title: "Model for Demonstration of Gravitational Waves",
    shortDesc:
      "An illustrative model designed to visually demonstrate the concept of gravitational waves, showcased at the city-level science expo.",
  tags: ["Physics"],
  status: "Completed",
  category: "Physics"
  },
  {
    slug: "ai-soil-analysis",
    title: "Scientific Analysis of soil using AI & Remote Sensing",
    shortDesc:
      "A platform that utilizes artificial intelligence and machine learning algorithms to analyze soil data and predict a near-accurate soil health report for specific geographical locations.",
  tags: ["Planetary Science", "Remote Sensing", "AI & ML", "Simulations"],
  status: "Ongoing",
  category: "AI & ML"
  },
];
