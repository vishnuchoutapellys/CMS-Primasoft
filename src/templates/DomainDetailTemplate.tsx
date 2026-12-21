import websiteText from "../data/content/website-text.json";
import React from "react";
import { Link } from "react-router-dom";
import type { CatalogEntry } from "../types/site";
import { useSiteContent } from "../context/SiteContentContext";
import { PageBanner } from "../components/PageBanner";

interface DomainDetailTemplateProps {
    entry: CatalogEntry;
}

const HERO_IMAGES: Partial<Record<CatalogEntry["category"], Record<string, string | undefined>>> = {
    services: {
        "application-development": "SubPages/Application_Development.jpg",
        "business-intelligence": "SubPages/Business_Intelligence.jpg",
        "product-development": "SubPages/Product_Development.jpg",
        "corporate-training": "SubPages/Corporate_Training.jpg",
        "testing-services": "SubPages/Testing_Services.jpg",
        consulting: "SubPages/Consulting.jpg",
        "data-warehousing": "SubPages/Data_Warehousing.jpg",
        staffing: "SubPages/Staffing.jpg",
        "mobile-services": "SubPages/Mobile_Services.jpg",
    },
    solutions: {
        "erp-solutions": "SubPages/ERP Solutions.jpg",
        "microsoft-practice": "SubPages/Microsoft Practice.jpg",
        "cloud-solutions": "SubPages/Cloud Solutions.jpg",
        "portals-and-collaboration": "SubPages/Portals and Collaboration.jpg",
        "big-data-hadoop": "SubPages/Big Data - Hadoop.jpg",
        "content-management": "SubPages/Content Management.jpg",
        "value-chain-management": "SubPages/Value Chain Management.jpg",
        "customer-relationship-management": "SubPages/Customer Relationship Management.jpg",
    },
    industries: {
        "banking-financial-services": "SubPages/Banking & Financial Services.jpg",
        "health-care": "SubPages/Health Care.jpg",
        insurance: "SubPages/Insurance.jpg",
        media: "SubPages/Media.jpg",
        "pharmaceutical-life-sciences": "SubPages/Pharmaceutical & Life Sciences.jpg",
        retail: "SubPages/Retail.jpg",
        technology: "SubPages/Technology.jpg",
        "public-sector": "SubPages/Public Sector.jpg",
        manufacturing: "SubPages/Manufacturing.jpg",
        government: "SubPages/Government.jpg",
        telecom: "SubPages/Telecom.jpg",
    },
};

export const DomainDetailTemplate: React.FC<DomainDetailTemplateProps> = ({
    entry,
}) => {
    const { content: { contactInfo } } = useSiteContent();
    const heroImage = HERO_IMAGES[entry.category]?.[entry.slug];
    const detailContent = (
        <div className={`max-w-7xl mx-auto px-6 ${heroImage ? "pt-12" : "py-12"} grid grid-cols-1 lg:grid-cols-12 gap-8`}>
            <div className="lg:col-span-8 space-y-6">
                <div className="border-b border-slate-200 pb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-sky-700">
                        {entry.category}
                    </span>
                    <h1 className="text-3xl font-bold text-slate-900 mt-1">
                        {entry.title}
                    </h1>
                </div>

                <p className="text-slate-700 leading-relaxed">{entry.overview}</p>

                {entry.sections?.map((section, index) => (
                    <section key={index} className="space-y-3">
                        {section.heading && (
                            <h2 className="text-xl font-bold text-slate-900">{section.heading}</h2>
                        )}
                        {section.paragraphs.map((paragraph, paragraphIndex) => (
                            <p key={paragraphIndex} className="text-slate-700 leading-relaxed">
                                {paragraph}
                            </p>
                        ))}
                        {section.bullets && section.bullets.length > 0 && (
                            <ul className="list-disc list-inside space-y-1.5 text-sm text-slate-700">
                                {section.bullets.map((bullet, bulletIndex) => (
                                    <li key={bulletIndex}>{bullet}</li>
                                ))}
                            </ul>
                        )}
                    </section>
                ))}

                {entry.highlights.length > 0 && (
                    <div className="bg-slate-50 rounded-xl border border-slate-200 p-5">
                        <h2 className="font-bold text-slate-900 mb-3">{entry.highlightsHeading || websiteText.catalog.highlightsHeading}</h2>
                        <ul className="list-disc list-inside space-y-1.5 text-sm text-slate-700">
                            {entry.highlights.map((point) => (
                                <li key={point}>{point}</li>
                            ))}
                        </ul>
                    </div>
                )}

                {entry.rolesOrFocus.length > 0 && (
                    <div>
                        <h2 className="font-bold text-slate-900 mb-3">
                            {entry.rolesHeading || websiteText.catalog.rolesHeading}
                        </h2>
                        <div className="flex flex-wrap gap-2">
                            {entry.rolesOrFocus.map((role) => (
                                <span
                                    key={role}
                                    className="text-xs font-medium bg-sky-50 text-sky-800 border border-sky-200 px-3 py-1 rounded-full"
                                >
                                    {role}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            <aside className="lg:col-span-4 space-y-4">
                <div className="rounded-xl border border-slate-200 p-5 bg-slate-50">
                    <h3 className="font-bold text-slate-900">{websiteText.catalog.contactHeading}</h3>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                        {websiteText.catalog.contactDescription
                            .replace("{companyName}", contactInfo.companyName)
                            .replace("{title}", entry.title.toLowerCase())}
                    </p>
                    <Link
                        to="/contact"
                        className="mt-4 inline-block bg-sky-700 hover:bg-sky-600 text-white text-xs font-semibold px-4 py-2 rounded-lg"
                    >
                        {websiteText.catalog.contactLink}
                    </Link>
                </div>
            </aside>
        </div>
    );

    return heroImage ? (
        <div className="page-banner-layout">
            <PageBanner image={heroImage} />
            {detailContent}
        </div>
    ) : detailContent;
};