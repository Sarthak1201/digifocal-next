// Long-form copy for the service and industry pages, rendered by
// src/components/content/DetailSections.tsx.
//
// Rule for editing: only describe services, products and locations Digifocal
// actually offers (as listed elsewhere on the site). Do not add client names,
// statistics, prices, certifications or delivery-time promises here unless
// they are verified — add case studies as their own pages instead.

export interface PageContent {
  overviewHeading: string;
  overview: string[];
  audience: string[];
  deliverHeading: string;
  deliver: { title: string; text: string }[];
  process: { title: string; text: string }[];
  faqs: { question: string; answer: string }[];
  related: { label: string; href: string }[];
}

const STANDARD_PROCESS = {
  discovery: {
    title: "Discovery call",
    text: "We start with a free conversation about the problem you want solved, the systems you use today and what a good result looks like for your team.",
  },
  scope: {
    title: "Scope and proposal",
    text: "We map the work in writing: what is in scope, what is not, the deliverables, the people involved from both sides and how progress will be reported.",
  },
};

export const SERVICE_CONTENT: Record<string, PageContent> = {
  automation: {
    overviewHeading: "Business automation and RPA, built around your real processes",
    overview: [
      "Digifocal IT Solutions helps companies in Mumbai, Thane, Navi Mumbai and across India find the repetitive, rule-based work that slows their teams down, and replace it with reliable automated workflows. Typical examples are copying data between systems, preparing the same reports every week, chasing approvals over email, reconciling spreadsheets and sending routine customer or vendor updates.",
      "We use robotic process automation (RPA) where a task has to be done through existing screens and applications, and workflow automation or system integration where applications can talk to each other directly. The aim is not automation for its own sake: it is to free your people for work that needs judgement, reduce manual errors and make the process easier to track.",
      "Every automation is documented so your team knows what it does, when it runs and what happens when something unusual comes in. We prefer starting with one well-chosen process, proving it works in your environment, and then expanding to the next.",
    ],
    audience: [
      "Operations, finance and HR teams handling high-volume, repetitive tasks",
      "Businesses moving data by hand between ERP, CRM, email and spreadsheets",
      "Growing companies that want to scale without adding the same manual work",
      "Teams that need an audit trail for routine approvals and updates",
    ],
    deliverHeading: "What we deliver",
    deliver: [
      {
        title: "Process assessment",
        text: "A review of candidate processes to find the ones that are repetitive, rule-based and high-volume enough to be worth automating, and the ones that are not.",
      },
      {
        title: "Robotic process automation (RPA)",
        text: "Software robots that work through the same screens your staff use today, for tasks such as data entry, report generation and record updates across applications.",
      },
      {
        title: "Workflow automation and integration",
        text: "Connected workflows between the tools you already use, so information moves automatically between forms, databases, email and business applications.",
      },
      {
        title: "Process optimisation",
        text: "Simplifying a process before automating it, so you are not automating unnecessary steps. Sometimes the best fix is a better process rather than a robot.",
      },
      {
        title: "Monitoring and exception handling",
        text: "Clear rules for what the automation does when data is missing or unusual, and who is notified, so problems surface instead of failing silently.",
      },
      {
        title: "Documentation and handover",
        text: "Plain-language documentation of each automation, plus support and changes as your processes evolve.",
      },
    ],
    process: [
      STANDARD_PROCESS.discovery,
      {
        title: "Process mapping",
        text: "We walk through the current process step by step with the people who do it, and agree which steps will be automated and which stay with your team.",
      },
      {
        title: "Build and test",
        text: "We build the automation, test it against real examples from your process, including the awkward cases, and refine it with your team.",
      },
      {
        title: "Go-live and support",
        text: "We switch it on, watch it closely in the first weeks, and stay available for fixes and the next process you want to automate.",
      },
    ],
    faqs: [
      {
        question: "Which processes are good candidates for automation?",
        answer: "Processes that are repetitive, follow clear rules, use structured information and happen often. Data entry between systems, routine reports, invoice and record updates and standard notifications are common examples. Work that needs frequent human judgement is usually better kept with your team.",
      },
      {
        question: "What is the difference between RPA and workflow automation?",
        answer: "RPA uses software robots to operate existing applications through their user interface, the way a person would. Workflow automation connects applications directly, usually through their integrations or APIs. We recommend whichever is more reliable for your systems, and often a mix of both.",
      },
      {
        question: "How much does an automation project cost?",
        answer: "It depends on the number of steps, the systems involved and how many exceptions the process has. We give a written scope and quote after the discovery call, before any work starts.",
      },
      {
        question: "Will automation replace my staff?",
        answer: "The goal is to remove repetitive work from your team's day so they can focus on higher-value tasks such as customer conversations, analysis and decisions. Your team stays in control of the process and its exceptions.",
      },
      {
        question: "Do you work with companies outside Mumbai and Thane?",
        answer: "Yes. Our office is in Thane (West), and we work with clients across India and international clients remotely.",
      },
    ],
    related: [
      { label: "Custom software development", href: "/services/software-solutions" },
      { label: "IT and management consulting", href: "/services/consulting" },
      { label: "Recruit AI: automated CV screening", href: "/products/recruit-ai" },
      { label: "Talk to us", href: "/contact" },
    ],
  },

  software: {
    overviewHeading: "Custom software development for web and mobile",
    overview: [
      "Digifocal IT Solutions designs and builds custom software for businesses in Mumbai, Thane and across India: web applications, mobile apps, e-commerce stores, billing and CRM platforms, and internal tools that fit the way your team actually works. When off-the-shelf software forces you into workarounds, a focused custom application can remove them.",
      "We handle the full lifecycle: understanding requirements, planning the architecture, design, development, testing, deployment and ongoing support. Applications are built to be responsive across devices and operating systems, and to grow with your business rather than needing a rebuild in a year.",
      "We also build and maintain WordPress and Shopify websites when a proven platform is the better choice than custom code. Part of our job is telling you honestly which route makes more sense for your budget and goals.",
    ],
    audience: [
      "Businesses that have outgrown spreadsheets or generic software",
      "Companies that need a customer portal, booking system or internal tool",
      "Brands launching or improving an e-commerce store",
      "Teams that want one platform instead of several disconnected tools",
    ],
    deliverHeading: "What we build",
    deliver: [
      {
        title: "Custom web applications",
        text: "Secure, scalable web applications built around your workflows, with user roles, dashboards and integrations with the systems you already use.",
      },
      {
        title: "Mobile and full-stack apps",
        text: "Applications for web and mobile with payment gateways, real-time features and a backend designed to scale as usage grows.",
      },
      {
        title: "Billing and CRM platforms",
        text: "Systems for subscriptions, invoicing and tracking the full customer lifecycle, so your team sees every customer in one place.",
      },
      {
        title: "WordPress websites",
        text: "Fast, conversion-focused WordPress sites with custom designs that non-technical teams can update themselves.",
      },
      {
        title: "Shopify e-commerce",
        text: "Shopify storefronts with custom design, payment integration and the store setup your operations need.",
      },
      {
        title: "Support and enhancements",
        text: "Maintenance, monitoring, updates and new features after launch, so the software keeps up with your business.",
      },
    ],
    process: [
      STANDARD_PROCESS.discovery,
      STANDARD_PROCESS.scope,
      {
        title: "Design and build",
        text: "We design the screens and data model, then build in short iterations so you can see working software early and steer it.",
      },
      {
        title: "Launch and support",
        text: "We test, deploy and hand over documentation, then stay on for support, fixes and the next set of improvements.",
      },
    ],
    faqs: [
      {
        question: "Should I build custom software or buy an off-the-shelf product?",
        answer: "If an existing product fits most of your process, it is usually faster and cheaper to adopt it. Custom software makes sense when your process is a competitive advantage, when you are stitching together several tools with manual work, or when licence costs and workarounds keep growing. We will tell you which applies in your case.",
      },
      {
        question: "How long does custom software development take?",
        answer: "It depends on the scope: a focused internal tool is very different from a multi-role platform with integrations. We agree milestones in the written scope and show working software at each stage.",
      },
      {
        question: "Do you build mobile apps as well as web applications?",
        answer: "Yes. We build responsive web applications and mobile apps, and can share one backend between them.",
      },
      {
        question: "Can you work on an existing application?",
        answer: "Yes. We can review an existing codebase, fix issues, add features or plan a gradual modernisation.",
      },
      {
        question: "Who owns the software you build?",
        answer: "Ownership, source code access and hosting are agreed in the contract before work starts.",
      },
    ],
    related: [
      { label: "Business automation and RPA", href: "/services/automation" },
      { label: "Clinic OS for clinics", href: "/products/clinic-os" },
      { label: "Startups and MVP development", href: "/industries/startups" },
      { label: "Talk to us", href: "/contact" },
    ],
  },

  consulting: {
    overviewHeading: "Consulting that connects business goals and technology",
    overview: [
      "Digifocal IT Solutions provides IT and management consulting for growing companies in Mumbai, Thane and across India. We help leaders work out where technology, process changes or organisational changes will make the biggest difference, and then plan a realistic path to get there.",
      "Our consulting covers business strategy, operating model and organisational design, change management, risk and compliance, and process optimisation. On the technology side, that includes reviewing your current systems, identifying gaps and duplication, and shaping a digital transformation roadmap your team can actually deliver.",
      "Because we also build software, run automation projects and provide IT talent, our recommendations stay practical: we look at what it will take to implement each change, not only what looks good on paper.",
    ],
    audience: [
      "Founders and leadership teams planning the next stage of growth",
      "Companies starting a digital transformation or system replacement",
      "Organisations restructuring teams or processes",
      "Businesses that need an outside view on operational risk and efficiency",
    ],
    deliverHeading: "Our consulting capabilities",
    deliver: [
      {
        title: "Business strategy",
        text: "Data-driven strategies to improve performance and long-term growth, with clear priorities and measures of success.",
      },
      {
        title: "IT and digital transformation",
        text: "A review of your current systems and a roadmap for modernising them, including which processes to automate and which tools to keep, replace or connect.",
      },
      {
        title: "Organisational design",
        text: "Efficient operating models, team structures and workflows that match how the business needs to run.",
      },
      {
        title: "Change management",
        text: "Planning and communication that help people adopt new processes and systems smoothly.",
      },
      {
        title: "Risk and compliance",
        text: "Identifying, assessing and reducing operational and regulatory risks in your processes and systems.",
      },
      {
        title: "Process optimisation",
        text: "Streamlining core processes to reduce cost and delay, often as the first step before automation.",
      },
    ],
    process: [
      STANDARD_PROCESS.discovery,
      {
        title: "Assessment",
        text: "We interview stakeholders, review processes and systems, and gather the data needed to understand the current state.",
      },
      {
        title: "Recommendations",
        text: "We present prioritised recommendations with the effort, dependencies and risks of each, so you can decide what to do first.",
      },
      {
        title: "Implementation support",
        text: "If you want, we stay involved to deliver the changes, whether that is automation, software, hiring or change management.",
      },
    ],
    faqs: [
      {
        question: "What is the difference between IT consulting and management consulting?",
        answer: "Management consulting focuses on strategy, organisation and processes. IT consulting focuses on the systems and technology that support them. Most real problems involve both, which is why we offer them together.",
      },
      {
        question: "Do you only give advice, or also implement?",
        answer: "Both. You can engage us for an assessment and roadmap only, or have us implement the recommendations through our automation, software and talent services.",
      },
      {
        question: "How is a consulting engagement priced?",
        answer: "Engagements are scoped after the discovery call, based on the questions to be answered and the depth of analysis needed. You receive a written proposal before work starts.",
      },
      {
        question: "Which industries do you consult for?",
        answer: "We work with finance and fintech, healthcare, retail and e-commerce companies, and startups and SMEs.",
      },
    ],
    related: [
      { label: "Business automation and RPA", href: "/services/automation" },
      { label: "Custom software development", href: "/services/software-solutions" },
      { label: "Industries we serve", href: "/industries" },
      { label: "Talk to us", href: "/contact" },
    ],
  },

  talent: {
    overviewHeading: "IT staffing and recruitment from Thane, for companies across India",
    overview: [
      "Digifocal IT Solutions provides recruitment, contract staffing, executive search and HR consulting for organisations in IT and non-IT sectors. From our office in Thane (West), we help companies in Mumbai, Navi Mumbai, Pune, Bengaluru and other cities find people who fit both the role and the team.",
      "Our recruiters work from a clear brief: the skills that are truly mandatory, the experience range, the location or remote set-up, and the timeline. We screen candidates against that brief before sharing profiles, so your hiring managers spend their time interviewing relevant people rather than sorting CVs.",
      "For flexible needs, contract staffing lets you add skilled professionals for a project or a defined period without a long permanent hiring cycle. For leadership roles, executive search takes a more discreet, research-led approach.",
    ],
    audience: [
      "Companies hiring technical roles such as developers, data, network and cloud engineers",
      "Teams that need contract staff for a project or a peak period",
      "Organisations hiring senior leaders and specialist roles",
      "HR teams that want a recruitment partner for IT and non-IT roles",
    ],
    deliverHeading: "Talent solutions we provide",
    deliver: [
      {
        title: "IT recruitment",
        text: "End-to-end hiring for technical roles: sourcing, screening against your mandatory skills, interview coordination and offer support.",
      },
      {
        title: "Contract staffing",
        text: "Skilled professionals on contract for projects or defined periods, so you can scale your team up or down as work demands.",
      },
      {
        title: "Executive search",
        text: "Research-led search for leadership and senior specialist roles, handled with discretion.",
      },
      {
        title: "Non-IT hiring",
        text: "Recruitment for roles outside technology, such as sales, accounts, purchasing, quality and design.",
      },
      {
        title: "HR consulting",
        text: "Advice on hiring processes, role definitions and HR practices that help you attract and keep good people.",
      },
      {
        title: "Talent management",
        text: "Retention and development programmes that help your team grow with the business.",
      },
    ],
    process: [
      {
        title: "Role brief",
        text: "We agree the role, mandatory and good-to-have skills, experience, location and budget with your hiring manager.",
      },
      {
        title: "Sourcing and screening",
        text: "We search our network and job channels, then screen every candidate against the brief before you see them.",
      },
      {
        title: "Shortlist and interviews",
        text: "You receive consistent candidate profiles and we coordinate interviews, feedback and next steps.",
      },
      {
        title: "Offer and onboarding",
        text: "We support the offer and follow up through joining, so the hire actually starts.",
      },
    ],
    faqs: [
      {
        question: "When should a company choose contract staffing over permanent hiring?",
        answer: "Contract staffing suits project-based work, short-term peaks, or roles where you want to evaluate fit before a permanent commitment. Permanent hiring suits long-term, core roles. We can help you decide based on the work and timeline.",
      },
      {
        question: "Do you recruit for non-IT roles?",
        answer: "Yes. Alongside IT and technical roles, we recruit for non-IT roles such as sales, accounts, purchasing, quality assurance and design.",
      },
      {
        question: "Which locations do you hire for?",
        answer: "We recruit for roles in Mumbai, Thane, Navi Mumbai, Pune, Bengaluru and other cities across India, as well as remote roles.",
      },
      {
        question: "How do you screen candidates?",
        answer: "Every candidate is checked against the mandatory skills and experience agreed in the role brief before their profile is shared. Our Recruit AI product supports this screening for high-volume roles.",
      },
      {
        question: "I am a job seeker. Where can I see open roles?",
        answer: "Current openings are listed on our careers page, where you can apply directly.",
      },
    ],
    related: [
      { label: "Current openings", href: "/careers" },
      { label: "Recruit AI: AI CV screening", href: "/products/recruit-ai" },
      { label: "IT and management consulting", href: "/services/consulting" },
      { label: "Talk to us", href: "/contact" },
    ],
  },
};

export const INDUSTRY_CONTENT: Record<string, PageContent> = {
  finance: {
    overviewHeading: "Technology for banks, NBFCs and fintech companies",
    overview: [
      "Financial services businesses run on accurate data, strict controls and processes that cannot break. Digifocal IT Solutions helps banks, NBFCs, fintech firms and finance teams in Mumbai and across India modernise those processes without putting control at risk.",
      "We combine custom software, process automation, consulting and IT talent. That might mean automating a manual reconciliation or reporting process, building a secure internal platform or customer portal, reviewing how systems fit together, or providing technical specialists for a project.",
      "Security and compliance requirements are agreed at the start of every engagement, so access control, audit trails and data handling are designed in rather than added later.",
    ],
    audience: [
      "Banks and NBFCs modernising internal processes",
      "Fintech companies building or scaling their platforms",
      "Finance teams buried in reconciliation and reporting work",
      "Institutions that need specialist IT talent for projects",
    ],
    deliverHeading: "How we help finance teams",
    deliver: [
      { title: "Process automation", text: "Automating repetitive finance operations such as data entry, reconciliations, report preparation and routine approvals, with clear audit trails." },
      { title: "Secure platforms and portals", text: "Custom web applications and portals with role-based access, built around your security and compliance requirements." },
      { title: "Digital transformation consulting", text: "Reviewing current systems and processes and planning a realistic modernisation roadmap." },
      { title: "IT talent for finance projects", text: "Contract and permanent technical specialists for development, data, infrastructure and support roles." },
    ],
    process: [STANDARD_PROCESS.discovery, STANDARD_PROCESS.scope, { title: "Delivery", text: "We build, automate or staff the work in agreed milestones, with regular reviews." }, { title: "Support", text: "We stay on for monitoring, changes and the next improvement." }],
    faqs: [
      { question: "Can automation work with our existing banking or accounting systems?", answer: "Usually yes. RPA can operate existing applications through their screens, and workflow automation can connect systems that offer integrations. We confirm what is possible with your systems during discovery." },
      { question: "How do you handle sensitive financial data?", answer: "Data access, storage and handling rules are agreed with you before work starts and built into the solution, including role-based access and audit trails where needed." },
      { question: "Do you work with fintech startups as well as established institutions?", answer: "Yes. We work with established financial institutions and with fintech startups building new products." },
    ],
    related: [
      { label: "Business automation and RPA", href: "/services/automation" },
      { label: "Custom software development", href: "/services/software-solutions" },
      { label: "IT staffing", href: "/services/talent" },
      { label: "Talk to us", href: "/contact" },
    ],
  },

  healthcare: {
    overviewHeading: "Software and automation for clinics, hospitals and healthtech",
    overview: [
      "Healthcare teams spend a large share of their day on scheduling, reminders, records, billing and follow-up. Digifocal IT Solutions builds software and automation that take that administrative load off clinicians and front-desk staff, for clinics, hospitals and healthtech companies across India.",
      "For clinics, our own product, Clinic OS, handles appointments, WhatsApp confirmations and reminders, patient follow-up, billing, receipts and reports, with an optional AI voice receptionist. For organisations with more specific needs, we build custom healthcare software, integrate systems such as electronic health records, and automate repetitive workflows.",
      "Patient data is sensitive. Data handling, access control and privacy requirements are agreed at the start of every project and built into the solution.",
    ],
    audience: [
      "Dental, medical and multi-doctor clinics",
      "Hospitals and diagnostic centres with manual admin workflows",
      "Healthtech companies building or scaling a product",
      "Healthcare organisations connecting separate systems",
    ],
    deliverHeading: "How we help healthcare organisations",
    deliver: [
      { title: "Clinic OS", text: "Ready-to-use clinic management software for appointments, WhatsApp reminders, follow-up, billing and reports." },
      { title: "Custom healthcare software", text: "Patient portals, internal tools and dashboards designed around your clinical and administrative workflows." },
      { title: "EHR and system integration", text: "Connecting health records, billing and other systems so information does not have to be re-entered." },
      { title: "Workflow automation", text: "Automating reminders, follow-ups, reports and other repetitive administrative tasks." },
    ],
    process: [STANDARD_PROCESS.discovery, STANDARD_PROCESS.scope, { title: "Build or set up", text: "We configure Clinic OS or build the custom solution, and train your staff." }, { title: "Support", text: "We stay available for support, updates and new requirements." }],
    faqs: [
      { question: "What is Clinic OS?", answer: "Clinic OS is Digifocal's web-based clinic management software for appointments, WhatsApp confirmations and reminders, patient follow-up, billing, receipts and reports, with an optional AI voice receptionist." },
      { question: "Can you build software for a hospital or healthtech product?", answer: "Yes. Beyond Clinic OS, we build custom healthcare software and integrations for hospitals, diagnostic centres and healthtech companies." },
      { question: "How is patient data protected?", answer: "Access control, data storage and privacy requirements are agreed with you before the project starts and built into the solution." },
    ],
    related: [
      { label: "Clinic OS", href: "/products/clinic-os" },
      { label: "Custom software development", href: "/services/software-solutions" },
      { label: "Business automation", href: "/services/automation" },
      { label: "Talk to us", href: "/contact" },
    ],
  },

  retail: {
    overviewHeading: "Technology for retailers and e-commerce brands",
    overview: [
      "Retail and e-commerce businesses juggle stores, online channels, inventory, orders and customer communication at the same time. Digifocal IT Solutions helps retailers and e-commerce brands in India connect those pieces and automate the repetitive work between them.",
      "We build Shopify and custom e-commerce stores, integrate point-of-sale, inventory and order systems, and automate routine tasks such as order updates, stock reports and data syncing between channels. For larger changes, our consulting team helps plan an omnichannel roadmap.",
      "The goal is a smoother experience for customers and fewer manual steps for your team, whether you sell from one store, online only, or across many locations.",
    ],
    audience: [
      "Retailers adding or improving online sales",
      "E-commerce brands scaling order volume",
      "Businesses managing inventory across stores and channels",
      "Teams spending hours on manual order and stock updates",
    ],
    deliverHeading: "How we help retail businesses",
    deliver: [
      { title: "E-commerce stores", text: "Shopify and custom online stores with payment integration, built for your catalogue and operations." },
      { title: "Inventory and POS integration", text: "Connecting point-of-sale, inventory and order systems so stock and orders stay in sync." },
      { title: "Retail automation", text: "Automating order updates, stock reports, data syncing and other repetitive tasks." },
      { title: "Omnichannel consulting", text: "Planning how stores, online channels and back-office systems should work together." },
    ],
    process: [STANDARD_PROCESS.discovery, STANDARD_PROCESS.scope, { title: "Build and integrate", text: "We build the store, integrations or automations in agreed milestones." }, { title: "Launch and support", text: "We launch, monitor and keep improving as your business grows." }],
    faqs: [
      { question: "Do you build Shopify stores?", answer: "Yes. We build Shopify storefronts with custom design and payment integration, as well as custom e-commerce applications when Shopify is not the right fit." },
      { question: "Can you connect our store, inventory and POS systems?", answer: "In most cases, yes. We confirm the integration options for your specific systems during discovery." },
      { question: "Do you work with small retailers?", answer: "Yes. We work with single-store retailers and growing brands as well as larger multi-location businesses." },
    ],
    related: [
      { label: "Custom software and Shopify", href: "/services/software-solutions" },
      { label: "Business automation", href: "/services/automation" },
      { label: "IT and management consulting", href: "/services/consulting" },
      { label: "Talk to us", href: "/contact" },
    ],
  },

  startups: {
    overviewHeading: "A technology partner for startups and SMEs",
    overview: [
      "Startups and small businesses need to move quickly without wasting money on the wrong build. Digifocal IT Solutions helps founders and SME owners in Mumbai, Thane and across India turn ideas into working products, set up scalable technology, and build their tech teams.",
      "We build minimum viable products (MVPs) focused on the few features that prove the idea, on an architecture that can grow if it works. We also automate repetitive operations so a small team can handle more, advise on technology choices, and provide developers and other specialists through team augmentation.",
      "Because we work across software, automation, consulting and hiring, you get one partner for the technical side of growing the business.",
    ],
    audience: [
      "Founders validating a new product idea",
      "Early-stage startups preparing to scale",
      "SMEs replacing manual processes with software",
      "Teams that need extra developers without a long hiring cycle",
    ],
    deliverHeading: "How we help startups and SMEs",
    deliver: [
      { title: "MVP development", text: "A focused first version of your product, built to test the idea with real users quickly." },
      { title: "Scalable architecture", text: "Technology choices and architecture that can grow with your users without an early rebuild." },
      { title: "Automation for small teams", text: "Automating repetitive operations so a small team can serve more customers." },
      { title: "Team augmentation", text: "Developers and other specialists on contract or permanent roles as your team grows." },
    ],
    process: [STANDARD_PROCESS.discovery, STANDARD_PROCESS.scope, { title: "Build in iterations", text: "We build in short cycles so you can test with users and adjust early." }, { title: "Grow", text: "We support you after launch with improvements, scaling and hiring." }],
    faqs: [
      { question: "What is an MVP and why start with one?", answer: "A minimum viable product is the smallest version of your product that real users can try. Starting with one lets you test the idea and learn before investing in a full build." },
      { question: "Can you help us hire developers as well as build the product?", answer: "Yes. Through our talent services we provide developers and other specialists on contract or for permanent roles." },
      { question: "Do you work with businesses that are not tech startups?", answer: "Yes. Many SMEs use us to replace manual processes with software and automation." },
    ],
    related: [
      { label: "Custom software development", href: "/services/software-solutions" },
      { label: "IT staffing and team augmentation", href: "/services/talent" },
      { label: "Business automation", href: "/services/automation" },
      { label: "Talk to us", href: "/contact" },
    ],
  },
};
