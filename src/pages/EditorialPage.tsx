import React from "react";
import { Link } from "react-router-dom";
import { PageLayout } from "../templates/PageLayout";
import { EditorialPageTemplate } from "../templates/EditorialPageTemplate";
import { useSiteContent } from "../context/SiteContentContext";

interface EditorialPageProps {
    routeKey: string;
}

const HERO_IMAGES: Record<string, string | undefined> = {
    "/about/company-profile": "PrimaSubpages/aboutUs/companyProfile.png",
    "/about/mission-vision": "PrimaSubpages/aboutUs/ourMission.png",
    "/about/culture": "PrimaSubpages/aboutUs/culture (2).png",
    "/careers": "PrimaSubpages/careers/jobPostings.png",
    "/careers/lca": "SubPages/LCA.jpg",
};

export const EditorialPage: React.FC<EditorialPageProps> = ({ routeKey }) => {
    const { content } = useSiteContent();
    const record = content.editorialPages[routeKey];

    return (
        <PageLayout>
            {record ? (
                <EditorialPageTemplate
                    page={record}
                    heroImage={HERO_IMAGES[routeKey]}
                />
            ) : (
                <div className="max-w-4xl mx-auto px-6 py-16 text-center space-y-4">
                    <h1 className="text-2xl font-bold text-slate-900">Page Not Found</h1>
                    <Link
                        to="/"
                        className="inline-block text-sm font-semibold text-sky-700 hover:underline"
                    >
                        Return to Home
                    </Link>
                </div>
            )}
        </PageLayout>
    );
};