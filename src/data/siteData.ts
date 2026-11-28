export interface Project {
  slug: string;
  title: string;
  summary: string;
  location: string;
  year: string;
  category: string;
  area: string;
  client: string;
  image: string;
  secondaryImage: string;
  description: string[];
  details: { label: string; value: string }[];
}

export interface Service {
  slug: string;
  title: string;
  metric: string;
  subtitle: string;
  image: string;
  description: string;
  deliverables: string[];
}

export interface Discipline {
  slug: string;
  eyebrow: string;
  title: string;
  summary: string;
  image: string;
  description: string;
  pillars: string[];
}

export interface JournalPost {
  slug: string;
  category: string;
  categorySlug: string;
  title: string;
  date: string;
  readTime: string;
  image: string;
  excerpt: string;
  content: string[];
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  image: string;
}

export const STUDIO_INFO = {
  name: "ZEMA",
  fullName: "Zema Architecture Studio",
  tagline: "Architecture and interior design studio",
  founder: "Dawit Tadesse",
  founderRole: "Founder & Principal Architect",
  address: "Cameroon St, Bole Sub-City, Addis Ababa",
  email: "studio@zema-arch.com",
  phone: "+251 11 667 4200",
  foundedYear: "2012",
  recognitions: [
    "Aga Khan Architecture Shortlist",
    "Architizer A+ Award",
    "East Africa Design Prize",
  ],
};

export const HERO_MEDIA = {
  videoMp4: "/assets/bg-video-1.mp4",
  videoWebm: "/assets/bg-video-1.webm",
  poster: "/assets/bg-video-poster.jpg",
};

export const ACHIEVEMENTS = [
  { value: "96%", label: "Satisfaction", image: "/assets/sunlight-interior-1.avif", alt: "Countries" },
  { value: "48+", label: "Awards", image: "/assets/homestaging-6.avif", alt: "Awards won" },
  { value: "2012", label: "Since", image: "/assets/interior-service-2.avif", alt: "Years in practice" },
  { value: "180+", label: "Projects", image: "/assets/interior-service-37.avif", alt: "Completed projects" },
  { value: "12", label: "Countries", image: "/assets/architecture-sketching-10.avif", alt: "Client satisfaction" },
];

export const DISCIPLINES: Discipline[] = [
  {
    slug: "architecture",
    eyebrow: "Concept to completion",
    title: "Architecture",
    summary: "Considered architecture for the way people live and work today",
    image: "/assets/interior-design-16.avif",
    description:
      "From highland residential villas in Entoto to cultural and commercial pavilions in Addis Ababa, our architectural practice balances daylight, natural stone, and timber with quiet structural clarity.",
    pillars: [
      "Site topography, solar orientation & passive highland ventilation",
      "Bespoke residential, hospitality, and civic commissions",
      "End-to-end supervision from schematic sketch to site handover",
    ],
  },
  {
    slug: "interior-design",
    eyebrow: "Tailored to context",
    title: "Interior Design",
    summary: "Interior architecture that gives every space a sense of place",
    image: "/assets/interior-service-30.avif",
    description:
      "We craft calm, tactile interiors rooted in honest materials—hand-finished lime plaster, Ethiopian highland timber, brushed bronze, and woven natural textiles.",
    pillars: [
      "Spatial flow, custom millwork, and bespoke furniture curation",
      "Tactile material palettes grounded in local craft",
      "Daylight modulation and warm architectural lighting",
    ],
  },
  {
    slug: "renovation",
    eyebrow: "Sensitive intervention",
    title: "Renovation",
    summary: "Heritage architecture and sensitive modern intervention",
    image: "/assets/interior-design-4.avif",
    description:
      "Historic structures carry irreplaceable memory and embodied craft. We restore and adapt early-20th-century stone and timber buildings with contemporary precision while honoring their original proportions.",
    pillars: [
      "Structural conservation of historic stone and masonry",
      "Discreet integration of modern building systems",
      "Adaptive reuse for boutique hospitality and cultural spaces",
    ],
  },
];

export const SERVICES: Service[] = [
  {
    slug: "residential-architecture",
    title: "Residential Architecture",
    metric: "48+ houses",
    subtitle: "Private residences & courtyard homes",
    image: "/assets/interior-shot-6.avif",
    description:
      "Custom single-family homes and multi-generational compounds designed around natural light, courtyard privacy, and enduring local stone and timber.",
    deliverables: ["Feasibility & site study", "Architectural design & 3D modeling", "Construction documentation", "On-site contract administration"],
  },
  {
    slug: "interior-architecture",
    title: "Interior Architecture",
    metric: "62+ interiors",
    subtitle: "Full interior spatial planning & joinery",
    image: "/assets/template-img-3.avif",
    description:
      "Complete interior architecture including structural partitions, custom cabinetry, stone surfaces, and lighting choreography.",
    deliverables: ["Interior spatial layout", "Bespoke millwork drawings", "Lighting & acoustic design", "FF&E procurement"],
  },
  {
    slug: "heritage-renovation-service",
    title: "Heritage Renovation",
    metric: "38+ listed",
    subtitle: "Conservation & adaptive reuse",
    image: "/assets/interior-design-4.avif",
    description:
      "Sensitive restoration and contemporary adaptation of historic residences, embassies, and commercial buildings across Addis Ababa and the Horn of Africa.",
    deliverables: ["Heritage condition survey", "Conservation strategy", "Structural reinforcement", "Period-appropriate detailing"],
  },
  {
    slug: "hospitality-interiors",
    title: "Hospitality Interiors",
    metric: "Avg. 14 months",
    subtitle: "Boutique hotels & dining spaces",
    image: "/assets/exterior-through-window-6.avif",
    description:
      "Atmospheric boutique hotels, coffee houses, and restaurants that translate Ethiopian hospitality into serene spatial experiences.",
    deliverables: ["Guest journey & zoning", "Custom furniture & fixture design", "Brand-aligned materiality", "Turnkey art direction"],
  },
  {
    slug: "home-staging",
    title: "Home Staging",
    metric: "Avg. 5 days",
    subtitle: "Editorial styling & spatial curation",
    image: "/assets/homestaging-6.avif",
    description:
      "Rapid, architectural-grade styling for completed residences, private collections, and showcase properties.",
    deliverables: ["Spatial editing & flow", "Curated furniture & object placement", "Art & textile styling", "Architectural photography prep"],
  },
  {
    slug: "material-consultation",
    title: "Material Consultation",
    metric: "120+ palettes",
    subtitle: "Stone, timber & finish specification",
    image: "/assets/template-default-img-4.avif",
    description:
      "Dedicated material research and specification—pairing local basalt, travertine, and sustainably harvested timber with timeless hardware.",
    deliverables: ["Custom material boards", "Local artisan & quarry sourcing", "Durability & patina testing", "Specification schedules"],
  },
];

export const PROJECTS: Project[] = [
  {
    slug: "entoto-ridge-residence",
    title: "Entoto Ridge Residence",
    summary:
      "A 420 m² family residence on a forested ridge overlooking Entoto, Addis Ababa, completed in 2024",
    location: "Entoto, Addis Ababa, Ethiopia",
    year: "2024",
    category: "Residential Architecture",
    area: "420 m²",
    client: "Private Commission",
    image: "/assets/interior-shot-6.avif",
    secondaryImage: "/assets/template-img-3.avif",
    description: [
      "Set among mature eucalyptus trees on the southern slopes of Entoto, this 420 m² family residence is organized around a sheltered stone courtyard that captures morning sun while shielding living spaces from highland winds.",
      "Deep timber eaves, hand-dressed local basalt, and floor-to-ceiling glazing establish a quiet dialogue between interior warmth and the surrounding forest canopy.",
    ],
    details: [
      { label: "Location", value: "Entoto, Addis Ababa" },
      { label: "Year", value: "2024" },
      { label: "Area", value: "420 m²" },
      { label: "Discipline", value: "Architecture & Interior Design" },
    ],
  },
  {
    slug: "piazza-heritage-hotel",
    title: "Piazza Heritage Hotel",
    summary:
      "A 38-key boutique hotel and ground-floor courtyard restaurant in a restored early-20th-century stone building in Piazza, completed in 2026",
    location: "Piazza, Addis Ababa, Ethiopia",
    year: "2026",
    category: "Hospitality & Renovation",
    area: "2,150 m²",
    client: "Abyssinia Estates",
    image: "/assets/exterior-through-window-6.avif",
    secondaryImage: "/assets/interior-design-4.avif",
    description: [
      "Occupying a landmark 1928 masonry building in historic Piazza, this adaptive reuse project transforms former merchant quarters into an intimate 38-key boutique hotel and courtyard dining room.",
      "Original arched colonnades and timber shutters were painstakingly restored, complemented by restrained lime-plaster guest suites and custom Ethiopian walnut joinery.",
    ],
    details: [
      { label: "Location", value: "Piazza, Addis Ababa" },
      { label: "Year", value: "2026" },
      { label: "Area", value: "2,150 m²" },
      { label: "Discipline", value: "Heritage Renovation & Interiors" },
    ],
  },
  {
    slug: "bole-courtyard-office",
    title: "Bole Courtyard Office",
    summary:
      "A serene 950 m² studio and gallery headquarters in Bole, Addis Ababa, completed in 2025",
    location: "Bole, Addis Ababa, Ethiopia",
    year: "2025",
    category: "Commercial Architecture",
    area: "950 m²",
    client: "Rift Valley Properties",
    image: "/assets/interior-design-16.avif",
    secondaryImage: "/assets/sunlight-interior-1.avif",
    description: [
      "Designed as a calm alternative to conventional glass office towers, the Bole Courtyard Office wraps three levels of daylight-filled workspaces around a planted central atrium.",
      "Acoustic timber baffles, honed travertine floors, and generous north-facing clerestories create an atmosphere of focus and understated permanence.",
    ],
    details: [
      { label: "Location", value: "Bole, Addis Ababa" },
      { label: "Year", value: "2025" },
      { label: "Area", value: "950 m²" },
      { label: "Discipline", value: "Architecture & Interior Design" },
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Selamawit Bekele",
    role: "HOMEOWNER",
    quote:
      "From architecture to interior styling, the entire process felt thoughtful and seamless. The atmosphere they created exceeded our expectations.",
    image: "/assets/client-1.avif",
  },
  {
    name: "Yohannes Mekonnen",
    role: "RESIDENCE OWNER",
    quote:
      "Working with Zema felt collaborative from the very beginning. The balance of materials, lighting, and spatial flow completely changed how we experience our home on a daily basis.",
    image: "/assets/client-3.avif",
  },
  {
    name: "Rahel Tesfaye",
    role: "PRIVATE CLIENT",
    quote:
      "The level of refinement throughout the project was exceptional. The spaces feel intentional, balanced, and beautifully composed.",
    image: "/assets/client-2.avif",
  },
];

export const JOURNAL_POSTS: JournalPost[] = [
  {
    slug: "embodied-carbon-in-heritage-buildings",
    category: "Project Stories",
    categorySlug: "project-stories",
    title: "Embodied carbon in heritage buildings: A counterintuitive case",
    date: "October 14, 2025",
    readTime: "6 min read",
    image: "/assets/sunlight-interior-4.avif",
    excerpt:
      "Why preserving and adapting historic stone masonry in Addis Ababa outperforms new construction on both cultural continuity and lifecycle carbon.",
    content: [
      "When evaluating sustainability in architecture, operational energy often dominates the conversation. Yet the carbon already locked inside existing stone, lime mortar, and timber structures represents decades of irreplaceable environmental investment.",
      "During our restoration in Piazza, retaining 85% of the primary masonry shell reduced structural embodied emissions by more than half compared to an equivalent new build—while preserving streetscape character that cannot be fabricated anew.",
      "Adaptive reuse is not nostalgia; it is the most pragmatic form of architectural stewardship available to rapidly growing cities.",
    ],
  },
  {
    slug: "why-we-still-draw-by-hand",
    category: "Design Insights",
    categorySlug: "design-insights",
    title: "Why we still draw by hand before we draw on screen",
    date: "August 28, 2025",
    readTime: "4 min read",
    image: "/assets/sunlight-interior-1.avif",
    excerpt:
      "How graphite, trace paper, and physical scale models keep human proportion and daylight at the center of our studio process.",
    content: [
      "Digital tools offer extraordinary precision, yet premature precision can silence the exploratory questions a site demands at the start of a project.",
      "In our studio, every commission begins with charcoal and ink on trace paper. Drawing by hand slows down the eye, forcing us to test how a threshold feels, how highland afternoon light grazes a wall, and where a room naturally gathers people.",
      "Only once the spatial idea holds together on paper do we translate it into BIM and fabrication drawings.",
    ],
  },
];

export const PARTNERSHIPS = [
  {
    name: "Abyssinia Estates",
    logo: "/assets/logo-6.svg",
    image: "/assets/template-default-img-1.avif",
  },
  {
    name: "Entoto Timber & Stone",
    logo: "/assets/logo-5.svg",
    image: "/assets/template-default-img-2.avif",
  },
  {
    name: "Rift Valley Properties",
    logo: "/assets/logo-7.svg",
    image: "/assets/template-default-img-3.avif",
  },
];

