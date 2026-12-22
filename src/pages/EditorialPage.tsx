import websiteText from "../data/content/website-text.json";
import React from "react";
import { Link } from "react-router-dom";
import { PageLayout } from "../templates/PageLayout";
import { EditorialPageTemplate } from "../templates/EditorialPageTemplate";
import { useSiteContent } from "../context/SiteContentContext";
import { CareerJobPostings } from "../components/CareerJobPostings";

interface EditorialPageProps {
    routeKey: string;
}

const HERO_IMAGES: Record<string, string | undefined> = {
    "/about/company-profile": "SubPages/Cprofile.png",
    "/about/mission-vision": "SubPages/mission.png",
    "/about/culture": "SubPages/culture.png",
    "/careers": "SubPages/Careers.jpg",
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
                    afterSectionId={routeKey === "/careers" ? "careers-join" : undefined}
                    sectionContent={routeKey === "/careers" ? <CareerJobPostings /> : undefined}
                    wideContent={routeKey === "/careers"}
                />
            ) : (
                <div className="max-w-4xl mx-auto px-6 py-16 text-center space-y-4">
                    <h1 className="text-2xl font-bold text-slate-900">{websiteText.notFound.heading}</h1>
                    <Link
                        to="/"
                        className="inline-block text-sm font-semibold text-sky-700 hover:underline"
                    >
                        {websiteText.notFound.returnHome}
                    </Link>
                </div>
            )}
        </PageLayout>
    );
};