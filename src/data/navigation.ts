import type { NavGroupItem } from "../types/site";

export const NAV_GROUPS: NavGroupItem[] = [
    { label: "Home", to: "/" },
    {
        label: "About Us",
        to: "/about/company-profile",
        children: [
            { label: "Company Profile", to: "/about/company-profile" },
            { label: "Our Mission & Vision", to: "/about/mission-vision" },
            { label: "PRIMASOFT Culture", to: "/about/culture" },
        ],
    },
    {
        label: "Services",
        to: "/services",
        children: [
            { label: "Application Development", to: "/services/application-development" },
            { label: "Business Intelligence", to: "/services/business-intelligence" },
            { label: "Product Development", to: "/services/product-development" },
            { label: "Corporate Training", to: "/services/corporate-training" },
            { label: "Testing Services", to: "/services/testing-services" },
            { label: "Consulting", to: "/services/consulting" },
            { label: "Data Warehousing", to: "/services/data-warehousing" },
            { label: "Staffing", to: "/services/staffing" },
            { label: "Mobile Services", to: "/services/mobile-services" },
        ],
    },
    {
        label: "Solutions",
        to: "/solutions",
        children: [
            { label: "ERP Solutions", to: "/solutions/erp-solutions" },
            { label: "Microsoft Practice", to: "/solutions/microsoft-practice" },
            { label: "Cloud Solutions", to: "/solutions/cloud-solutions" },
            { label: "Portals and Collaboration", to: "/solutions/portals-and-collaboration" },
            { label: "Big Data / Hadoop", to: "/solutions/big-data-hadoop" },
            { label: "Content Management", to: "/solutions/content-management" },
            { label: "Value Chain Management", to: "/solutions/value-chain-management" },
            { label: "Customer Relationship Management", to: "/solutions/customer-relationship-management" },
        ],
    },
    {
        label: "Industries",
        to: "/industries",
        children: [
            { label: "Banking & Financial Services", to: "/industries/banking-financial-services" },
            { label: "Health Care", to: "/industries/health-care" },
            { label: "Insurance", to: "/industries/insurance" },
            { label: "Media", to: "/industries/media" },
            { label: "Pharmaceutical & Life Sciences", to: "/industries/pharmaceutical-life-sciences" },
            { label: "Retail", to: "/industries/retail" },
            { label: "Technology", to: "/industries/technology" },
            { label: "Public Sector", to: "/industries/public-sector" },
            { label: "Manufacturing", to: "/industries/manufacturing" },
            { label: "Government", to: "/industries/government" },
            { label: "Telecom", to: "/industries/telecom" },
        ],
    },
    {
        label: "Careers",
        to: "/careers",
        children: [
            { label: "Job Postings", to: "/careers" },
            { label: "LCA", to: "/careers/lca" },
        ],
    },
    { label: "Contact Us", to: "/contact" },
    { label: "Login", to: "/login" },
    { label: "Dashboard", to: "/dashboard" },
];