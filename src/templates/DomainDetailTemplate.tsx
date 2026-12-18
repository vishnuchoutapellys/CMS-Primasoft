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
        "application-development": "PrimaSubpages/services/applicationDevelopement.png",
        "business-intelligence": "PrimaSubpages/services/businessIntelligence.png",
        "product-development": "PrimaSubpages/services/productDevelopment.png",
        "corporate-training": "PrimaSubpages/services/corporateTrainings.png",
        "testing-services": "SubPages/Testing_Services.jpg",
        consulting: "SubPages/Consulting.jpg",
        "data-warehousing": "SubPages/Data_Warehousing.jpg",
        staffing: "SubPages/Staffing.jpg",
        "mobile-services": "SubPages/Mobile_Services.jpg",
    },
    solutions: {
        "erp-solutions": "PrimaSubpages/solutions/ERP.png",
        "microsoft-practice": "PrimaSubpages/solutions/microsoftPractice.png",
        "cloud-solutions": "PrimaSubpages/solutions/cloudSolutions.png",
        "portals-and-collaboration": "PrimaSubpages/solutions/portalsCollaboration.png",
        "big-data-hadoop": "PrimaSubpages/solutions/bigDataHadoop.png",
        "content-management": "PrimaSubpages/solutions/contentManagement.png",
        "value-chain-management": "PrimaSubpages/solutions/valueChainManagement.png",
        "customer-relationship-management": "PrimaSubpages/solutions/customerRelationshipManagement.png",
    },
    industries: {
        "banking-financial-services": "PrimaSubpages/industries/buildingBankableFuture.png",
        "health-care": "PrimaSubpages/industries/healthCare.png",
        insurance: "PrimaSubpages/industries/insurance.png",
        media: "PrimaSubpages/industries/media.png",
        "pharmaceutical-life-sciences": "PrimaSubpages/industries/pharmaceuticalsLifeSciences.png",
        retail: "PrimaSubpages/industries/retail.png",
        technology: "PrimaSubpages/industries/technology.png",
        "public-sector": "PrimaSubpages/industries/publicSector.png",
        manufacturing: "PrimaSubpages/industries/manufacturing.png",
        government: "PrimaSubpages/industries/government.png",
        telecom: "PrimaSubpages/industries/telecom.png",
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
                {!heroImage && <div className="border-b border-slate-200 pb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-sky-700">
                        {entry.category}
                    </span>
                    <h1 className="text-3xl font-bold text-slate-900 mt-1">
                        {entry.title}
                    </h1>
                </div>}

                <p className="text-slate-700 leading-relaxed">{entry.overview}</p>

                {entry.highlights.length > 0 && (
                    <div className="bg-slate-50 rounded-xl border border-slate-200 p-5">
                        <h2 className="font-bold text-slate-900 mb-3">Key Focus Areas</h2>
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
                            Capabilities & Roles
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
                    <h3 className="font-bold text-slate-900">Get in Touch</h3>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                        Connect with {contactInfo.companyName} regarding {entry.title.toLowerCase()},
                        consulting engagements, or staffing requirements.
                    </p>
                    <Link
                        to="/contact"
                        className="mt-4 inline-block bg-sky-700 hover:bg-sky-600 text-white text-xs font-semibold px-4 py-2 rounded-lg"
                    >
                        Contact Us
                    </Link>
                </div>
            </aside>
        </div>
    );

    return heroImage ? (
        <div className="page-banner-layout">
            <PageBanner image={heroImage} eyebrow={entry.category} title={entry.title} />
            {detailContent}
        </div>
    ) : detailContent;
};