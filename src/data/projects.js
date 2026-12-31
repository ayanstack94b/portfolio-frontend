export const projects = [
  {
    id: "dxm-india",
    title: "DXM India",
    slug: "dxm-india",
    shortDescription:
      "An event platform and admin dashboard for an extreme music organisation.",

    thumbnail: null,
    coverImage: null,

    categories: ["UX/UI Design", "Development"],
    workCategory: "web-platforms",
    services: [],
    technologies: [],

    projectType: "Website & Admin Dashboard",
    featured: true,
    displayOrder: 1,
    publicationStatus: "published",
    caseStudyAvailability: "planned",
  },

  {
    id: "vengeance-house",
    title: "Vengeance House",
    slug: "vengeance-house",
    shortDescription:
      "A print-on-demand shop concept for musicians and independent artists.",

    thumbnail: null,
    coverImage: null,

    categories: ["Commerce Concept", "Business Development"],
    workCategory: "commerce",
    services: [],
    technologies: [],

    projectType: "E-commerce Concept",
    featured: true,
    displayOrder: 2,
    publicationStatus: "published",
    caseStudyAvailability: "planned",
  },

  {
    id: "product-experiments",
    title: "Product Experiments",
    slug: "product-experiments",
    shortDescription:
      "A space for future experiments in interface design, AI and web development.",

    thumbnail: null,
    coverImage: null,

    categories: ["UX/UI Design", "AI", "Development"],
    workCategory: "experiments",
    services: [],
    technologies: [],

    projectType: "Experimental Projects",
    featured: true,
    displayOrder: 3,
    publicationStatus: "published",
    caseStudyAvailability: "overview",
  },
];

export const featuredProjects = projects
  .filter(
    (project) => project.featured && project.publicationStatus === "published",
  )
  .sort((a, b) => a.displayOrder - b.displayOrder);
