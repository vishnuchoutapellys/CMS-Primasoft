import type { CatalogEntry } from "../types/site";

export const LEGACY_CATALOG_ROUTES: Record<string, string> = {
    "/services/app-development": "/services/application-development",
    "/solutions/portals": "/solutions/portals-and-collaboration",
    "/solutions/big-data": "/solutions/big-data-hadoop",
    "/solutions/cms": "/solutions/content-management",
    "/solutions/vc-management": "/solutions/value-chain-management",
    "/solutions/crm": "/solutions/customer-relationship-management",
    "/industries/banking-financial": "/industries/banking-financial-services",
    "/industries/financial-services": "/industries/banking-financial-services",
    "/industries/healthcare": "/industries/health-care",
    "/industries/pharmaceutical": "/industries/pharmaceutical-life-sciences",
};

export const CATALOG_ENTRIES: CatalogEntry[] = [
    // --- SERVICES ---
    {
        slug: "consulting",
        category: "services",
        title: "Consulting",
        shortLabel: "Consulting",
        summary:
            "Transforming technology infrastructure from business to e-Business with lifecycle delivery.",
        overview:
            "The e-World has created innumerable opportunities for organizations to exploit their core business competencies by transforming their technology infrastructure from business to e-Business. It is imperative that organizations define the right strategy, adopt a viable business model, and choose wisely among the varied technology options. PrimaSoft's comprehensive e-Business consulting offerings help clients strategize, architect, build and operate their business in the e-World.",
        highlights: [
            "Provides solutions to global and Fortune 500 clients.",
            "Forms long-term relationships with end-to-end complete lifecycle solutions.",
            "Broad-based, integrated capabilities across skills, engagement types, and delivery models.",
        ],
        rolesOrFocus: [
            "Project Managers",
            "Business Analysts",
            "Systems Architects",
            "QA Testers",
            "Programmer Analysts",
            "Systems Analysts",
            "Web Developers",
            "Data warehouse Consultants",
            "DBA's",
            "Architects",
            "Software Developers",
        ],
    },
    {
        slug: "application-development",
        category: "services",
        title: "Application Development",
        shortLabel: "App Development",
        summary:
            "Custom software application development built on budget and schedule to gain a competitive edge.",
        overview:
            "The development of new software applications is a key component in the quest to gain a competitive edge, ensuring projects are delivered right within budget and time requirements.",
        highlights: [
            "Full lifecycle design, build, integration, and support.",
            "Agile and flexible delivery aligned with evolving business expectations.",
        ],
        rolesOrFocus: ["Software Developers", "Systems Architects", "Programmer Analysts", "QA Testers"],
    },
    {
        slug: "business-intelligence",
        category: "services",
        title: "Business Intelligence",
        shortLabel: "Intelligence",
        summary:
            "Reporting, analytics, and decision-support capabilities across enterprise data.",
        overview:
            "Helps organizations turn operational and transactional data into actionable reporting and analytics.",
        highlights: [
            "Supports executive visibility and operational performance tracking.",
            "Pairs data warehousing expertise with analytical reporting.",
        ],
        rolesOrFocus: ["Data warehouse Consultants", "Business Analysts", "DBA's"],
    },
    {
        slug: "product-development",
        category: "services",
        title: "Product Development",
        shortLabel: "Prod Development",
        summary:
            "Engineering and lifecycle delivery for commercial and enterprise software products.",
        overview:
            "Supports product roadmaps from architecture and build through quality assurance and release.",
        highlights: [
            "Structured engineering practices across development and testing.",
            "Scalable delivery models for growing technology teams.",
        ],
        rolesOrFocus: ["Architects", "Software Developers", "QA Testers", "Project Managers"],
    },
    {
        slug: "corporate-training",
        category: "services",
        title: "Corporate Training",
        shortLabel: "Corp Training",
        summary:
            "Technical enablement and skill development for enterprise teams.",
        overview:
            "Equips technical and business staff with practical skills across modern platforms and workflows.",
        highlights: [
            "Tailored to enterprise delivery standards and domain needs.",
            "Supports onboarding and capability uplift.",
        ],
        rolesOrFocus: ["Systems Analysts", "Software Developers", "Project Managers"],
    },
    {
        slug: "testing-services",
        category: "services",
        title: "Testing Services",
        shortLabel: "Testing Services",
        summary:
            "Quality assurance and verification across business applications and enterprise systems.",
        overview:
            "Ensures software reliability, functional accuracy, and readiness before production rollout.",
        highlights: [
            "Dedicated QA specialists integrated into project lifecycles.",
            "Reduces defect risk across complex enterprise releases.",
        ],
        rolesOrFocus: ["QA Testers", "Systems Analysts", "Test Leads"],
    },
    {
        slug: "data-warehousing",
        category: "services",
        title: "Data Warehousing",
        shortLabel: "Data Warehousing",
        summary:
            "Centralized enterprise data architecture, warehousing, and database administration.",
        overview:
            "Consolidates enterprise information to support reliable reporting, analytics, and data governance.",
        highlights: [
            "Experienced data warehouse consultants and database administrators.",
            "Designed for performance, consistency, and growth.",
        ],
        rolesOrFocus: ["Data warehouse Consultants", "DBA's", "Systems Architects"],
    },
    {
        slug: "staffing",
        category: "services",
        title: "Staffing",
        shortLabel: "Staffing",
        summary:
            "Technology and manpower staffing solutions with strong client and consultant support.",
        overview:
            "Connects clients with qualified IT and consulting professionals across diverse domain and technical needs.",
        highlights: [
            "Recognized nationwide for client and employee satisfaction.",
            "Hands-on support for consultants throughout client engagements.",
        ],
        rolesOrFocus: ["Project Managers", "Business Analysts", "Software Developers", "QA Testers", "DBA's"],
    },
    {
        slug: "mobile-services",
        category: "services",
        title: "Mobile Services",
        shortLabel: "Mobile Services",
        summary:
            "Mobile application and multi-channel engagement capabilities across devices.",
        overview:
            "Supports continuous customer and workforce participation across smartphones, tablets, and connected channels.",
        highlights: [
            "Aligned with modern multi-channel user expectations.",
            "Integrated with backend applications and enterprise data.",
        ],
        rolesOrFocus: ["Mobile Developers", "Software Developers", "QA Testers"],
    },

    // --- SOLUTIONS ---
    {
        slug: "erp-solutions",
        category: "solutions",
        title: "ERP Solutions",
        shortLabel: "ERP Solutions",
        summary:
            "Enterprise resource planning implementation, integration, and operational support.",
        overview:
            "Helps organizations streamline core business operations, financials, and resource planning.",
        highlights: [
            "Improves process consistency across departments.",
            "Supports enterprise modernization and integration.",
        ],
        rolesOrFocus: ["Business Analysts", "Project Managers", "ERP Specialists"],
    },
    {
        slug: "microsoft-practice",
        category: "solutions",
        title: "Microsoft Practice",
        shortLabel: "Microsoft Practice",
        summary:
            "Enterprise solutions and application delivery built on Microsoft technologies.",
        overview:
            "Delivers business applications, collaboration, and data solutions across the Microsoft ecosystem.",
        highlights: [
            "Fits enterprise IT environments and governance standards.",
            "Backed by experienced developers, architects, and administrators.",
        ],
        rolesOrFocus: ["Software Developers", "Systems Architects", "DBA's"],
    },
    {
        slug: "cloud-solutions",
        category: "solutions",
        title: "Cloud Solutions",
        shortLabel: "Cloud Solutions",
        summary:
            "Cloud adoption, infrastructure agility, and scalable service delivery.",
        overview:
            "Enables organizations to modernize infrastructure and respond faster to shifting business demands.",
        highlights: [
            "Supports agile and flexible IT operations.",
            "Balances performance, cost efficiency, and reliability.",
        ],
        rolesOrFocus: ["Systems Architects", "DBA's", "Software Developers"],
    },
    {
        slug: "portals-and-collaboration",
        category: "solutions",
        title: "Portals and Collaboration",
        shortLabel: "Portals",
        summary:
            "Connected portals and collaboration platforms for teams, partners, and customers.",
        overview:
            "Centralizes information access, workflows, and team coordination across distributed organizations.",
        highlights: [
            "Improves visibility across stakeholders and projects.",
            "Integrates with enterprise applications and content.",
        ],
        rolesOrFocus: ["Web Developers", "Business Analysts", "Project Managers"],
    },
    {
        slug: "big-data-hadoop",
        category: "solutions",
        title: "Big Data / Hadoop",
        shortLabel: "Big Data",
        summary:
            "Large-scale data processing, analytics, and modern data architecture.",
        overview:
            "Helps organizations handle high-volume data and advanced analytical workloads.",
        highlights: [
            "Supports data-driven decision making at scale.",
            "Complements traditional data warehousing and BI.",
        ],
        rolesOrFocus: ["Data warehouse Consultants", "Architects", "DBA's"],
    },
    {
        slug: "content-management",
        category: "solutions",
        title: "Content Management",
        shortLabel: "CMS",
        summary:
            "Structured management of digital content, web pages, and organizational information.",
        overview:
            "Enables teams to organize, publish, and maintain digital content efficiently.",
        highlights: [
            "Reduces bottlenecks when updating web and portal content.",
            "Supports consistent brand and information presentation.",
        ],
        rolesOrFocus: ["Web Developers", "Business Analysts", "QA Testers"],
    },
    {
        slug: "value-chain-management",
        category: "solutions",
        title: "Value Chain Management",
        shortLabel: "V C Management",
        summary:
            "End-to-end coordination across supply, operations, and customer delivery workflows.",
        overview:
            "Aligns operational processes so organizations deliver greater value with lower friction.",
        highlights: [
            "Connects operational execution with business outcomes.",
            "Supports agility across multi-step workflows.",
        ],
        rolesOrFocus: ["Business Analysts", "Project Managers", "Systems Analysts"],
    },
    {
        slug: "customer-relationship-management",
        category: "solutions",
        title: "Customer Relationship Management",
        shortLabel: "CRM",
        summary:
            "Customer engagement, relationship tracking, and service delivery workflows.",
        overview:
            "Helps organizations manage interactions, responsiveness, and long-term customer relationships.",
        highlights: [
            "Supports attentive, consistent client service.",
            "Aligns customer data with sales and support teams.",
        ],
        rolesOrFocus: ["Business Analysts", "Software Developers", "QA Testers"],
    },

    // --- INDUSTRIES ---
    {
        slug: "banking-financial-services",
        category: "industries",
        title: "Banking & Financial Services",
        shortLabel: "Banking & Financial Services",
        summary:
            "Building the bankable future through modernization, compliance readiness, and interactive customer experience.",
        overview:
            "The global banking landscape has experienced tectonic shifts in the aftermath of the financial meltdown. Regulatory norms have tightened across global markets, increasing the compliance burden of banks. Customer experience is fast becoming the real differentiator in banking. To build loyalty and drive profitability, banks will need to offer a non-stop interactive banking environment. Primasoft works with banks across the globe to usher in transformational changes through modernization of their products, services and processes.",
        highlights: [
            "Addresses competition, compliance (including mandates like Basel III), and cost pressures.",
            "Re-engineers business processes to comply with new regulations.",
            "Revamps legacy online banking platforms and revisits data center infrastructures.",
            "Helps prevent cyber attacks that tarnish reputations and cause massive investment losses.",
        ],
        rolesOrFocus: ["Compliant, Agile, Profitable Organizations", "Systems Architects", "QA Testers", "DBA's"],
    },
    {
        slug: "retail",
        category: "industries",
        title: "Retail",
        shortLabel: "Retail",
        summary:
            "Driving growth and profits in the age of customer participation across channels.",
        overview:
            "Shoppers habits are evolving and their expectations of experience and personalization are rising faster than many retailers can react. In the past the customer's path to purchase was linear. Now this journey is dynamic and continuous across smartphones, tablets, or PCs. PrimaSoft helps global retailers deliver a 'greater than' experience that engages customers, enhances value and relevance, and builds a competitive advantage.",
        highlights: [
            "Big Data and Advanced Analytics",
            "Digital and Multichannel Excellence",
            "Emerging Markets & Merchandising",
            "Marketing Operations, Organization Strategy, and Technology",
        ],
        rolesOrFocus: ["B2B & B2C Retail Formats", "Business Analysts", "Data warehouse Consultants", "Web Developers"],
    },
    {
        slug: "health-care",
        category: "industries",
        title: "Health Care",
        shortLabel: "Health Care",
        summary: "Technology and staffing support for healthcare organizations and systems.",
        overview:
            "Supports healthcare providers and organizations with reliable IT delivery, data management, and skilled technical talent.",
        highlights: ["Focus on reliability, security, and operational continuity.", "Experienced consulting and engineering teams."],
        rolesOrFocus: ["Business Analysts", "QA Testers", "Systems Analysts"],
    },
    {
        slug: "insurance",
        category: "industries",
        title: "Insurance",
        shortLabel: "Insurance",
        summary: "Application, analytics, and consulting support for insurance carriers.",
        overview:
            "Helps insurance organizations modernize workflows, manage data, and scale technical delivery.",
        highlights: ["Supports policy, claims, and reporting modernization.", "Flexible staffing and project delivery models."],
        rolesOrFocus: ["Programmer Analysts", "Data warehouse Consultants", "QA Testers"],
    },
    {
        slug: "media",
        category: "industries",
        title: "Media",
        shortLabel: "Media",
        summary: "Digital content delivery, portals, and engineering support for media companies.",
        overview:
            "Assists media enterprises with digital platforms, content workflows, and technical talent.",
        highlights: ["Supports multi-channel content distribution.", "Agile engineering and testing support."],
        rolesOrFocus: ["Web Developers", "Software Developers", "QA Testers"],
    },
    {
        slug: "pharmaceutical-life-sciences",
        category: "industries",
        title: "Pharmaceutical & Life Sciences",
        shortLabel: "Pharmaceutical & Life Sciences",
        summary: "Structured IT and data solutions for life sciences and pharma enterprises.",
        overview:
            "Provides disciplined engineering, data handling, and technical staffing for regulated life sciences environments.",
        highlights: ["Emphasis on quality, documentation discipline, and reliability.", "Skilled analysts, developers, and QA specialists."],
        rolesOrFocus: ["Business Analysts", "QA Testers", "Data warehouse Consultants"],
    },
    {
        slug: "technology",
        category: "industries",
        title: "Technology",
        shortLabel: "Technology",
        summary: "Product engineering, testing, and specialized staffing for technology firms.",
        overview:
            "Partners with technology companies to accelerate application delivery, QA, and specialized engineering capacity.",
        highlights: ["Fast ramp-up with experienced technical professionals.", "End-to-end software development lifecycle coverage."],
        rolesOrFocus: ["Software Developers", "Architects", "QA Testers", "Project Managers"],
    },
    {
        slug: "public-sector",
        category: "industries",
        title: "Public Sector",
        shortLabel: "Public Sector",
        summary: "Dependable IT services and staffing for public-sector initiatives.",
        overview:
            "Supports public-sector programs with structured delivery, reporting, and qualified technical personnel.",
        highlights: ["Clear governance and reliable project execution.", "Multi-disciplinary IT consulting teams."],
        rolesOrFocus: ["Project Managers", "Systems Analysts", "DBA's"],
    },
    {
        slug: "manufacturing",
        category: "industries",
        title: "Manufacturing",
        shortLabel: "Manufacturing",
        summary: "Operations, supply/value-chain, and enterprise systems support for manufacturers.",
        overview:
            "Helps manufacturers improve operational visibility, application support, and data workflows.",
        highlights: ["Aligns IT systems with plant and enterprise operations.", "Supports reporting and process efficiency."],
        rolesOrFocus: ["Business Analysts", "ERP Specialists", "Systems Analysts"],
    },
    {
        slug: "government",
        category: "industries",
        title: "Government",
        shortLabel: "Government",
        summary: "Structured technology and staffing support for government environments.",
        overview:
            "Delivers dependable technical talent and lifecycle support aligned with formal compliance standards.",
        highlights: ["Experienced professionals across development, QA, and data.", "Consistent delivery and accountability."],
        rolesOrFocus: ["Systems Analysts", "QA Testers", "DBA's"],
    },
    {
        slug: "telecom",
        category: "industries",
        title: "Telecom",
        shortLabel: "Telecom",
        summary: "High-volume data, portal, and application delivery for telecommunications.",
        overview:
            "Supports telecom organizations with scalable engineering, analytics, and technical staffing.",
        highlights: ["Built for high-throughput systems and customer touchpoints.", "Experienced architects, developers, and testers."],
        rolesOrFocus: ["Systems Architects", "Data warehouse Consultants", "Software Developers"],
    },
];