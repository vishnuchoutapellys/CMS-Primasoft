import type { PageRecord } from "../types/site";

export const EDITORIAL_PAGES: Record<string, PageRecord> = {
    "/about/company-profile": {
        slug: "/about/company-profile",
        title: "Company Profile",
        subtitle: "IT and Management Consulting • Technology & Manpower Staffing",
        menuGroup: "About Us",
        sections: [
            {
                heading: "Who We Are",
                paragraphs: [
                    "PRIMASOFT is an IT and Management consulting firm that offers a broad portfolio of technology and manpower staffing solutions. PRIMASOFT is differentiated by its tradition of unsurpassed technology expertise; its strong track record of delivery; and its experienced, enthusiastic people.",
                    "PRIMASOFT's leadership in client and employee satisfaction has been recognized nationwide today.",
                ],
            },
            {
                heading: "Our Approach",
                paragraphs: [
                    "A leader in partnering with clients to deliver right manpower and technology solutions. PRIMASOFT's indepth knowledge of various technology and services domain enables us to provide the best end-to-end solutions and services to our clients. With our tried and tested problem solving approach we maximize the benefits of our clients.",
                ],
            },
        ],
    },
    "/about/mission-vision": {
        slug: "/about/mission-vision",
        title: "Our Mission & Vision",
        subtitle: "Long-Term Partnerships & End-to-End Lifecycle Delivery",
        menuGroup: "About Us",
        sections: [
            {
                heading: "Client & Consultant Partnership",
                paragraphs: [
                    "Our strategy is to form long-term relationships with our clients and offer quality end-to-end complete lifecycle solutions.",
                    "We combine technical depth with responsive support so both client teams and placed consultants succeed throughout every engagement.",
                ],
            },
        ],
    },
    "/about/culture": {
        slug: "/about/culture",
        title: "PRIMASOFT Culture",
        subtitle: "Experienced, Enthusiastic People & Attentive Service",
        menuGroup: "About Us",
        sections: [
            {
                heading: "How We Work With Clients & Consultants",
                paragraphs: [
                    "Clients and consultants highlight PrimaSoft's professionalism, prompt responsiveness, attentive nature, and supportive guidance throughout consulting contracts and career milestones.",
                ],
                bullets: [
                    "Dedicated assistance across consulting engagements",
                    "Prompt communication and professional attitude",
                    "Focus on long-term technology partnerships",
                ],
            },
        ],
    },
    "/careers": {
        slug: "/careers",
        title: "Job Postings",
        subtitle: "Careers at PrimaSoft Inc",
        menuGroup: "Careers",
        sections: [
            {
                heading: "Join Our Consulting & Delivery Team",
                paragraphs: [
                    "PrimaSoft Inc recruits technology and consulting professionals across software development, analysis, architecture, quality assurance, data warehousing, and database administration.",
                    "To inquire about openings or send your resume, reach out to info@primasoftus.com or call 281-940-2800.",
                ],
            },
        ],
    },
    "/careers/lca": {
        slug: "/careers/lca",
        title: "LCA",
        subtitle: "Labor Condition Application Information",
        menuGroup: "Careers",
        sections: [
            {
                heading: "LCA Notices & Inquiries",
                paragraphs: [
                    "Labor Condition Application (LCA) postings and compliance inquiries for PrimaSoft Inc (10701 Corporate Drive, Suite 132, Stafford, TX 77477).",
                    "For questions or documentation requests, contact info@primasoftus.com or call 281-940-2800.",
                ],
            },
        ],
    },
};