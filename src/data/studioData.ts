export interface ProjectItem {
  id: string;
  title: string;
  location: string;
  typology: string;
  year: string;
  area: string;
  image: string;
  tileColor: string;
  materials: string[];
  summary: string;
  narrative: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

export interface ProcessStage {
  step: string;
  title: string;
  subtitle: string;
  description: string;
}

export const STUDIO_INFO = {
  brand: "FORME ARCHITECTS",
  tagline: "Spaces that speak. Designs that last.",
  email: "studio@formearchitects.in",
  phone: "+91 22 4890 7320",
  studios: [
    {
      city: "Mumbai",
      address: "4th Floor, Kala Ghoda Chambers, Fort, Mumbai 400001",
    },
    {
      city: "Chennai",
      address: "18 Boat Club Road, RA Puram, Chennai 600028",
    },
  ],
};

export const MANIFESTO_LINES = [
  "Forme Architects is a contemporary",
  "practice rooted in Indian materiality,",
  "climate-responsive geometry, and",
  "quiet, enduring spatial poetics.",
];

export const STUDIO_METRICS = [
  { value: "14+", label: "Years of Practice" },
  { value: "38", label: "Completed Commissions" },
  { value: "09", label: "National Design Honors" },
  { value: "04", label: "Indian Cities" },
];

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "Architectural Design",
    subtitle: "Private Villas & Residences",
    description:
      "Site-specific residential architecture shaped by monsoon winds, solar orientation, and deep shaded verandas. Every volume is proportioned for generational longevity.",
    deliverables: ["Master Planning", "Spatial Massing", "Structural Coordination", "Climate Modeling"],
  },
  {
    number: "02",
    title: "Interior Architecture",
    subtitle: "Tactile & Bespoke Interiors",
    description:
      "Warm ivory lime plasters, hand-cut travertine, and custom Burma teak joinery converge to compose serene interiors where natural light becomes the primary ornament.",
    deliverables: ["Material Curation", "Custom Millwork", "Architectural Lighting", "Art & Object Styling"],
  },
  {
    number: "03",
    title: "Commercial & Hospitality",
    subtitle: "Galleries, Boutiques & Retreats",
    description:
      "Destination hospitality and cultural spaces engineered to evoke calm authority—balancing acoustic intimacy, monumental thresholds, and effortless circulation.",
    deliverables: ["Concept Direction", "Flagship Retail", "Boutique Resorts", "Executive Studios"],
  },
  {
    number: "04",
    title: "Landscape & Courtyards",
    subtitle: "Indoor–Outdoor Continuity",
    description:
      "Water courts, native tropical planting, and laterite stone pathways that dissolve the boundary between built shelter and the living terrain.",
    deliverables: ["Water Courts", "Native Ecology", "Stone Pavilions", "Outdoor Living"],
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    step: "01",
    title: "Site, Sun & Monsoon",
    subtitle: "Listening to the Land",
    description:
      "Before drawing a single line, we study soil strata, prevailing coastal or plateau breezes, and solar angles across seasons so the architecture breathes naturally.",
  },
  {
    step: "02",
    title: "Form & Spatial Massing",
    subtitle: "Proportion & Threshold",
    description:
      "We sculpt interlocking courtyards, double-height volumes, and shadowed colonnades—choreographing how light enters and how stillness is felt in every room.",
  },
  {
    step: "03",
    title: "Materiality & Craft",
    subtitle: "Honest Indian Surfaces",
    description:
      "Agra red sandstone, Kota limestone, hand-troweled chuna plaster, and patinated brass are tested at 1:1 scale so every surface ages with grace.",
  },
  {
    step: "04",
    title: "Execution & Curation",
    subtitle: "Artisan Collaboration",
    description:
      "From structural pour to bespoke furniture placement, our architects remain on site alongside master masons and woodworkers until the final threshold is crossed.",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "villa-vasundhara",
    title: "Villa Vasundhara",
    location: "Alibaug, Maharashtra",
    typology: "Coastal Villa",
    year: "2026",
    area: "11,400 sq ft",
    image: "/images/project-alibaug.jpg",
    tileColor: "#D9C3AE",
    materials: ["Board-formed Concrete", "Kota Limestone", "Burma Teak"],
    summary: "A sea-facing limestone colonnade anchored around a salt-breeze infinity court.",
    narrative:
      "Positioned along a quiet coastal ridge in Alibaug, Villa Vasundhara opens its entire living pavilion to the Arabian Sea through deep cantilevered eaves that shield interiors from harsh glare while welcoming monsoon cross-ventilation.",
  },
  {
    id: "terracotta-courtyard",
    title: "The Terracotta Courtyard",
    location: "Bengaluru, Karnataka",
    typology: "Private Residence",
    year: "2025",
    area: "7,800 sq ft",
    image: "/images/project-chettinad.jpg",
    tileColor: "#C87A5B",
    materials: ["Hand-pressed Brick Jaali", "Polished Kota", "Teak Timber"],
    summary: "Double-height perforated terracotta screens casting shifting sundials across an indoor garden.",
    narrative:
      "Designed for a multi-generational family in Sadashivanagar, this residence wraps around a lush central rain-court. Perforated terracotta jaali walls filter Bengaluru's crisp daylight into living poetry.",
  },
  {
    id: "surya-penthouse",
    title: "Surya Penthouse",
    location: "Worli, Mumbai",
    typology: "Contemporary Apartment",
    year: "2026",
    area: "5,600 sq ft",
    image: "/images/project-mumbai.jpg",
    tileColor: "#DDD6C9",
    materials: ["Warm Microcement", "Honed Travertine", "Brushed Bronze"],
    summary: "A sky-high sanctuary of curved ivory plaster and monolithic stone overlooking the sea link.",
    narrative:
      "Rising above the kinetic energy of Worli, Surya Penthouse strips away visual noise. Seamless microcement walls, sculptural bouclé seating, and bronze-framed glazing frame the ever-changing horizon.",
  },
  {
    id: "kaveri-pavilion",
    title: "Kaveri Pavilion",
    location: "Chettinad, Tamil Nadu",
    typology: "Heritage Villa",
    year: "2025",
    area: "9,200 sq ft",
    image: "/images/project-chettinad.jpg",
    tileColor: "#B85D3E",
    materials: ["Chuna Lime Plaster", "Athangudi Tile", "Reclaimed Teak"],
    summary: "A sensitive restoration pairing century-old Chettinad timber pillars with a tranquil water court.",
    narrative:
      "Honoring Tamil Nadu's architectural lineage, Kaveri Pavilion preserves original carved teak columns and handmade Athangudi terracotta tiles while introducing minimalist ivory lime-plaster living suites.",
  },
  {
    id: "atelier-vayu",
    title: "Atelier Vayu",
    location: "Indiranagar, Bengaluru",
    typology: "Commercial Gallery",
    year: "2025",
    area: "4,300 sq ft",
    image: "/images/project-atelier.jpg",
    tileColor: "#C5B49A",
    materials: ["Vaulted Lime Plaster", "Roman Travertine", "Smoked Oak"],
    summary: "A serene flagship gallery and design studio sculpted under soft vaulted ceilings.",
    narrative:
      "Atelier Vayu reimagines commercial space as a contemplative museum. Indirect cove illumination grazes vaulted plaster ceilings, guiding visitors toward monolithic travertine display plinths.",
  },
  {
    id: "house-of-travertine",
    title: "House of Travertine",
    location: "Jubilee Hills, Hyderabad",
    typology: "Luxury Living",
    year: "2024",
    area: "8,900 sq ft",
    image: "/images/project-mumbai.jpg",
    tileColor: "#B59E84",
    materials: ["Vein-cut Travertine", "Walnut Millwork", "Aged Brass"],
    summary: "A double-height formal living room anchored by a monumental travertine hearth.",
    narrative:
      "Set amidst the granite boulders of Jubilee Hills, the residence celebrates geological weight. Tall louvered timber windows temper the Deccan sun, bathing the walnut and brass interior in warm chiaroscuro.",
  },
  {
    id: "mandovi-cliff-house",
    title: "Mandovi Cliff House",
    location: "Reis Magos, Goa",
    typology: "Resort Villa",
    year: "2026",
    area: "10,200 sq ft",
    image: "/images/project-goa.jpg",
    tileColor: "#D18668",
    materials: ["Goan Laterite", "Limewash", "Cantilevered Teak"],
    summary: "Laterite stone volumes and frangipani-framed plunge pools suspended above the estuary.",
    narrative:
      "Carved into a laterite escarpment overlooking the Mandovi river mouth, this retreat pairs tactile red stone walls with airy timber pergolas that dissolve into the coastal canopy.",
  },
  {
    id: "saffron-and-stone",
    title: "Saffron & Stone",
    location: "Lutyens' Delhi",
    typology: "Private Residence",
    year: "2024",
    area: "12,500 sq ft",
    image: "/images/showreel-monolith.jpg",
    tileColor: "#9E8B76",
    materials: ["Agra Red Sandstone", "Ivory Terrazzo", "Bronze"],
    summary: "Monumental cantilevered sandstone planes nestled within mature neem and amaltas groves.",
    narrative:
      "A contemporary dialogue with New Delhi's modernist heritage, Saffron & Stone balances formal entertaining galleries with intimate, sun-dappled garden pavilions.",
  },
  {
    id: "monolith-lounge",
    title: "The Monolith Lounge",
    location: "BKC, Mumbai",
    typology: "Hospitality & Commercial",
    year: "2025",
    area: "6,100 sq ft",
    image: "/images/project-alibaug.jpg",
    tileColor: "#8C9A84",
    materials: ["Carved Travertine", "Lime Plaster", "Warm Terrazzo"],
    summary: "An executive members' sanctuary inspired by classical Indian stepwells and quiet water courts.",
    narrative:
      "Tucked inside Mumbai's financial district, The Monolith Lounge offers an unexpected oasis of carved arches, acoustic calm, and shallow reflecting pools.",
  },
];
