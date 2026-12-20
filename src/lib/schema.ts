// Centralised JSON-LD (schema.org) builders. All schemas are rendered
// SERVER-SIDE so Google and AI crawlers (GPTBot, ClaudeBot, PerplexityBot)
// see them in the initial HTML — client-injected schemas are often missed.

export const SITE_URL = "https://digifocal.in";
export const SITE_NAME = "Digifocal IT Solutions";
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;

export const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  legalName: "Digifocal IT Solutions Pvt. Ltd.",
  alternateName: "Digifocal",
  url: SITE_URL,
  logo: `${SITE_URL}/DigifocalLogo.jpg`,
  image: OG_IMAGE,
  description:
    "Digifocal IT Solutions is a business automation and custom software solutions company in Thane, Mumbai, India. We deliver RPA, workflow automation, AI-driven automation, custom software development, IT consulting, and IT talent solutions for enterprises and startups.",
  slogan: "Automation and software solutions that help businesses grow",
  email: "alliance@digifocal.in",
  telephone: "+91-9892571003",
  address: {
    "@type": "PostalAddress",
    streetAddress: "233, Swastik Plaza, Pokhran Road 2, Subhash Nagar, Near Voltas",
    addressLocality: "Thane",
    addressRegion: "Maharashtra",
    postalCode: "400601",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 19.1943,
    longitude: 72.9702,
  },
  hasMap:
    "https://www.google.com/maps/search/?api=1&query=Swastik+Plaza+Pokhran+Road+2+Thane+West+400601",
  // Office hours as shown in the site footer and on /contact.
  // (2nd and 4th Saturdays are closed; mirror those as special hours on GBP.)
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "19:00",
    },
  ],
  areaServed: [
    { "@type": "City", name: "Mumbai" },
    { "@type": "City", name: "Thane" },
    { "@type": "City", name: "Navi Mumbai" },
    { "@type": "Country", name: "India" },
  ],
  sameAs: [
    "https://www.linkedin.com/company/digifocal-it-solutions/",
    "https://www.instagram.com/digifocal.it",
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      email: "alliance@digifocal.in",
      telephone: "+91-9892571003",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi", "Marathi"],
    },
  ],
  knowsAbout: [
    "Business Process Automation",
    "Robotic Process Automation (RPA)",
    "Workflow Automation",
    "AI Automation",
    "Custom Software Development",
    "Web Application Development",
    "Mobile App Development",
    "IT Consulting",
    "Digital Transformation",
    "IT Staffing and Recruitment",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Digifocal Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Business Automation Services",
          url: `${SITE_URL}/services/automation`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Custom Software Solutions",
          url: `${SITE_URL}/services/software-solutions`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "IT & Management Consulting",
          url: `${SITE_URL}/services/consulting`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "IT Talent Solutions",
          url: `${SITE_URL}/services/talent`,
        },
      },
    ],
  },
  // References only: the full WebApplication nodes live on the product pages
  // under these @ids, so they are not redefined (and contradicted) here.
  owns: [
    { "@id": `${SITE_URL}/products/recruit-ai#software` },
    { "@id": `${SITE_URL}/products/clinic-os#software` },
  ],
};

export const WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  alternateName: "Digifocal",
  url: SITE_URL,
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en-IN",
};

export function buildServiceSchema(opts: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}${opts.path}#service`,
    name: opts.name,
    serviceType: opts.serviceType,
    description: opts.description,
    url: `${SITE_URL}${opts.path}`,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: [
      { "@type": "City", name: "Mumbai" },
      { "@type": "City", name: "Thane" },
      { "@type": "Country", name: "India" },
    ],
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildArticleSchema(opts: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: opts.title,
    description: opts.description,
    url: `${SITE_URL}${opts.path}`,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}${opts.path}` },
    image: OG_IMAGE,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified ?? opts.datePublished,
    author: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: { "@id": `${SITE_URL}/#organization` },
    inLanguage: "en-IN",
  };
}

export function buildFaqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

// Homepage FAQs — the visible FAQ section and the FAQPage schema must show
// the same content (Google requirement), so both read from this list.
export const HOME_FAQS = [
  {
    question: "What does Digifocal IT Solutions do?",
    answer:
      "Digifocal IT Solutions is a business automation and custom software solutions company based in Thane, Mumbai, India. We help businesses automate manual processes with RPA, workflow automation, and AI-driven automation, and build custom web and mobile software. We also provide IT consulting and IT talent solutions.",
  },
  {
    question: "What automation services does Digifocal provide?",
    answer:
      "Digifocal provides robotic process automation (RPA), business workflow automation, AI-powered automation, and system integration services. We identify repetitive manual tasks in your operations and replace them with reliable automated workflows that cut costs and eliminate errors.",
  },
  {
    question: "Does Digifocal build custom software?",
    answer:
      "Yes. Digifocal designs and develops custom software including web applications, mobile apps, internal tools, and unified digital platforms. We handle the full lifecycle — requirements, architecture, development, deployment, and ongoing support.",
  },
  {
    question: "Which industries does Digifocal serve?",
    answer:
      "Digifocal serves finance and fintech, healthcare, retail and e-commerce, and startups. We deliver industry-specific automation and software solutions such as secure banking platforms, EHR integrations, omnichannel commerce, and MVP development.",
  },
  {
    question: "Where is Digifocal located and which areas do you serve?",
    answer:
      "Digifocal is headquartered at Swastik Plaza, Pokhran Road 2, Thane (West), Maharashtra, India. We serve clients across Mumbai, Thane, Navi Mumbai, and the rest of India, and work with international clients remotely.",
  },
  {
    question: "How do I get a quote from Digifocal?",
    answer:
      "You can reach Digifocal at alliance@digifocal.in, call +91-9892571003, or use the contact form on digifocal.in/contact. We typically respond within one business day with a free consultation to scope your automation or software project.",
  },
];
