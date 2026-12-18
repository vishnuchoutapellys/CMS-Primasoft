import type { ContactInfo, SliderSlide, TestimonialEntry } from "../types/site";

export const HERO_MARQUEE_MESSAGE =
    "IT Consulting & Staffing  •  Application Development  •  Cloud & Data Solutions  •  Partner with PrimaSoft to build what's next";

export const HERO_SLIDES: SliderSlide[] = [
    {
        id: "slide-1",
        imageUrl:
            "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80",
        alt: "IT consulting and staffing team collaborating",
        badge: "01 / 05",
        headline:
            "Most Successful and Fastest-growing IT Staffing and Management Consultancies.",
        caption:
            "Partnering with clients across technology and manpower staffing with experienced, enthusiastic people.",
        ctaLabel: "Explore Consulting",
        ctaTo: "/services/consulting",
    },
    {
        id: "slide-2",
        imageUrl:
            "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80",
        alt: "Enterprise technology and data solutions",
        badge: "02 / 05",
        headline: "End-to-End Technology & Staffing Solutions",
        caption:
            "Differentiated by unsurpassed technology expertise, a strong track record of delivery, and nationwide client and employee satisfaction.",
        ctaLabel: "View Services",
        ctaTo: "/services",
    },
    {
        id: "slide-3",
        imageUrl:
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80",
        alt: "Business intelligence and analytics workspace",
        badge: "03 / 05",
        headline: "Enterprise Solutions Across Core Platforms",
        caption:
            "ERP, Microsoft Practice, Cloud Solutions, Portals and Collaboration, Big Data / Hadoop, CMS, VCM, and CRM.",
        ctaLabel: "View Solutions",
        ctaTo: "/solutions",
    },
    {
        id: "slide-4",
        imageUrl:
            "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80",
        alt: "Corporate buildings representing multi-industry coverage",
        badge: "04 / 05",
        headline: "Domain Expertise Across 11 Key Industries",
        caption:
            "Serving Banking & Financial Services, Health Care, Insurance, Media, Pharma & Life Sciences, Retail, Technology, Public Sector, Manufacturing, Government, and Telecom.",
        ctaLabel: "Browse Industries",
        ctaTo: "/industries",
    },
    {
        id: "slide-5",
        imageUrl:
            "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=80",
        alt: "Consultants and client delivery leadership",
        badge: "05 / 05",
        headline: "Client & Consultant Success Nationwide",
        caption:
            "Tried and tested problem-solving approaches that maximize client value and support consultants throughout engagements.",
        ctaLabel: "Contact PrimaSoft",
        ctaTo: "/contact",
    },
];

export const WELCOME_SECTION = {
    heading: "Welcome to PrimaSoft inc",
    paragraphs: [
        "PRIMASOFT is an IT and Management consulting firm that offers a broad portfolio of technology and manpower staffing solutions. PRIMASOFT is differentiated by its tradition of unsurpassed technology expertise; its strong track record of delivery; and its experienced, enthusiastic people. PRIMASOFT's leadership in client and employee satisfaction has been recognized nationwide today.",
        "A leader in partnering with clients to deliver right manpower and technology solutions. Just give a call and see what makes us one of the most successful and fastest-growing IT Staffing and Management Consultancies. PRIMASOFT's indepth knowledge of various technology and services domain enables us to provide the best end-to-end solutions and services to our clients. With our tried and tested problem solving approach we maximize the benefits of our clients.",
    ],
    ctaLabel: "more Info..",
    ctaTo: "/about/company-profile",
};

export const TESTIMONIALS_LIST: TestimonialEntry[] = [
    {
        id: "t-1",
        quote:
            "PrimaSoft has always bent over backwards to meet the needs of our staffing requirements, no matter how different or complex they may be. They are definitely a preferred supplier for our consulting needs.",
        audience: "Staffing & Consulting Client",
    },
    {
        id: "t-2",
        quote:
            "PrimaSoft has always been great at taking care of their consultants. When I first started consulting, I was kind of nervous about the process but I was very glad that I went with PrimaSoft. They made me feel very comfortable and assisted me throughout my contract with the client. PrimaSoft makes you feel like you are working with your family!",
        audience: "Placed IT Consultant",
    },
    {
        id: "t-3",
        quote:
            "I like the professionalism PrimaSoft has and the companies attentive nature. I like dealing with PrimaSoft a lot.",
        audience: "Partner Feedback",
    },
    {
        id: "t-4",
        quote:
            "I would personally like to thank the staff at PrimaSoft for their diligence in filing my Green Card application. The process was made smooth and I never had a doubt from start to finish. Thank you so very much.",
        audience: "Consultant Immigration Support",
    },
    {
        id: "t-5",
        quote:
            "Thanks for prompt response always! It was a great experience working with PrimaSoft. I am very grateful for your effort and your company's professional attitude. Thanks a lot.",
        audience: "Client & Team Feedback",
    },
    {
        id: "t-6",
        quote:
            "PrimaSoft have proven to be an extremely cost effective and professional resource and we see the company as our long-term technology partner.",
        audience: "Long-Term Technology Partner",
    },
];

export const CONTACT_INFO: ContactInfo = {
    companyName: "PrimaSoft Inc",
    addressLines: [
        "10701 Corporate Drive,",
        "Suite 132,",
        "Stafford, TX 77477",
        "USA.",
    ],
    phone: "281-940-2800",
    fax: "281-940-2810",
    email: "info@primasoftus.com",
    copyright: "© 2013 PrimaSoftUS | Privacy | Terms of Use",
};