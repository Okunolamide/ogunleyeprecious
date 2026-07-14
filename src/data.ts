import { Project, Pillar, Metric, Client } from './types';

export const portfolioMetrics: Metric[] = [
  { value: "250+", label: "Happy customer" },
  { value: "600+", label: "Completed projects" },
  { value: "1.8K+", label: "Available Resources" },
  { value: "11K+", label: "Subscribers" }
];

export const philosophyPillars: Pillar[] = [
  {
    id: "identity-frameworks",
    num: "01",
    title: "Unified Identity Frameworks",
    description: "Every brochure layout, slide design, banner graphic, or vector asset must reflect the exact same premium corporate narrative. Consistency across spatial and digital channels is absolute design law."
  },
  {
    id: "kinetic-storytelling",
    num: "02",
    title: "Kinetic Storytelling",
    description: "By bridging static assets with dynamic layouts and micro-animations, we convert structured, heavy data and corporate metrics into deep, memorable brand narratives that capture modern client attention."
  },
  {
    id: "architectural-honesty",
    num: "03",
    title: "Tactile Typography & Negative Space",
    description: "We utilize extreme typographic contrasts paired with architectural grid structures. By reducing unnecessary background clutter, the message gains a heavy, undeniable presence."
  },
  {
    id: "strategic-insight",
    num: "04",
    title: "Cross-Disciplinary Art Direction",
    description: "Combining high-culture editorial design with performant digital architectures allows the brand experience to translate seamlessly from heavy matte-printed lookbooks to responsive digital portals."
  }
];

export const clientPartners: Client[] = [
  { name: "Verdi Group", sector: "Luxury & Heritage Artistry" },
  { name: "Synapse Corp", sector: "Decentralized AI Infrastructure" },
  { name: "Atlas Real Estate", sector: "Premium Architectural Venues" },
  { name: "Elysian Wellness", sector: "High-End Cosmetic Science" },
  { name: "Moderna Labs", sector: "Computational Pharmacology" },
  { name: "Vanguard Partners", sector: "Venture Capitals & Equity" },
  { name: "Nova Aerospace", sector: "Next-Gen Commercial Avionics" }
];

export const portfolioProjects: Project[] = [
  {
    id: "rekay-artist",
    category: "art-direction",
    title: "Rekay Artist Space",
    tagline: "An immersive digital showcase and visual identity designed for artist Rekay.",
    badge: "ART DIRECTION / MOTION",
    iconName: "music",
    description: "A tailored, high-culture visual platform created for Rekay, focusing on kinetic layouts, heavy typographic structure, and fluid media presentation.",
    challenge: "Developing a visual language that matches the raw aesthetic and pacing of modern musical and visual art.",
    solution: "Built a sleek, video-forward grid layout using high-contrast slate containers and custom typography.",
    deliverables: [
      "Core Visual Identity System",
      "Responsive Media Performance Grid",
      "Motion Direction & Video Framework",
      "Interactive Digital Showcase"
    ],
    metrics: [
      { label: "Visual Cohesion", value: "10/10" },
      { label: "Engagement Rate", value: "+210%" }
    ],
    client: "Rekay",
    year: "2026",
    videoUrl: "https://videotourl.com/videos/1783963763509-723428b6-5bf5-4c42-96f8-66cf44c0b291.mp4"
  },
  {
    id: "great-man-artist",
    category: "brand-identity",
    title: "Great Man Brand Identity",
    tagline: "A bold and cohesive physical-to-digital system crafted to project the sonic authority of Great Man.",
    badge: "BRAND SYSTEM / DIGITAL",
    iconName: "crown",
    description: "An uncompromising identity framework, custom presentation, and layout templates designed for artist Great Man, built on pure typographic contrast.",
    challenge: "Translating monumental performance energy and musical narratives into a fast, fluid digital medium.",
    solution: "Engineered high-contrast, minimalist interfaces emphasizing direct statements, tactile details, and raw video loops.",
    deliverables: [
      "Unified Brand Architecture",
      "Responsive Portfolio Showcase",
      "Editorial Asset Guidelines",
      "Social Presentation Motion Kit"
    ],
    metrics: [
      { label: "Design Fidelity", value: "99.8%" },
      { label: "Audience Reach", value: "+340%" }
    ],
    client: "Great Man",
    year: "2026",
    videoUrl: "https://videotourl.com/videos/1783964057494-e8343be1-7397-4677-8c83-3e4f2add61dd.mp4"
  }
];
