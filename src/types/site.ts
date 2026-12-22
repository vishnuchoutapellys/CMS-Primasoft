export interface NavSubItem {
    label: string;
    to: string;
}

export interface NavGroupItem {
    label: string;
    to: string;
    children?: NavSubItem[];
}

export interface SliderSlide {
    id: string;
    imageUrl: string;
    alt: string;
    badge: string;
    headline: string;
    caption: string;
    ctaLabel: string;
    ctaTo: string;
}

export interface TestimonialEntry {
    id: string;
    quote: string;
    audience: string;
}

export interface CatalogEntry {
    slug: string;
    category: "services" | "solutions" | "industries";
    title: string;
    shortLabel: string;
    summary: string;
    overview: string;
    sections?: EditorialSection[];
    highlights: string[];
    highlightsHeading?: string;
    rolesOrFocus: string[];
    rolesHeading?: string;
}

export interface EditorialSection {
    id?: string;
    heading: string;
    paragraphs: string[];
    bullets?: string[];
}

export interface JobPosting {
    jobId: string;
    createdDate: string;
    location: string;
    description: string;
}

export interface PageRecord {
    slug: string;
    title: string;
    subtitle: string;
    menuGroup: "About Us" | "Services" | "Solutions" | "Industries" | "Careers" | "Contact Us";
    sections: EditorialSection[];
}

export interface ContactInfo {
    companyName: string;
    addressLines: string[];
    phone: string;
    fax: string;
    email: string;
    copyright: string;
}