import websiteText from "../data/content/website-text.json";
import React from "react";
import { Link, Navigate, useLocation, useParams } from "react-router-dom";
import { PageLayout } from "../templates/PageLayout";
import { DomainDetailTemplate } from "../templates/DomainDetailTemplate";
import { LEGACY_CATALOG_ROUTES } from "../data/catalogData";
import { FooterPageView } from "../components/FooterPageView";
import { useSiteContent } from "../context/SiteContentContext";

interface DetailPageProps {
    category: "services" | "solutions" | "industries";
    backPath: "/services" | "/solutions" | "/industries";
}

export const DetailPage: React.FC<DetailPageProps> = ({
    category,
    backPath,
}) => {
    const { slug } = useParams<{ slug: string }>();
    const { pathname } = useLocation();
    const { content } = useSiteContent();
    const entry = content.catalogEntries.find(
        (item) => item.category === category && item.slug === slug
    );

    if (!entry && (content.footerPages[pathname] || content.editorialPages[pathname])) {
        return <FooterPageView />;
    }

    if (!entry && LEGACY_CATALOG_ROUTES[pathname]) {
        return <Navigate to={LEGACY_CATALOG_ROUTES[pathname]} replace />;
    }

    return (
        <PageLayout>
            {entry ? (
                <DomainDetailTemplate entry={entry} />
            ) : (
                <div className="max-w-4xl mx-auto px-6 py-16 text-center space-y-4">
                    <h1 className="text-2xl font-bold text-slate-900">{websiteText.notFound.heading}</h1>
                    <p className="text-sm text-slate-600">
                        {websiteText.notFound.missingCatalog.replace("{category}", category)}
                    </p>
                    <Link
                        to={backPath}
                        className="inline-block text-sm font-semibold text-sky-700 hover:underline"
                    >
                        {websiteText.notFound.backToCategory.replace("{category}", category)}
                    </Link>
                </div>
            )}
        </PageLayout>
    );
};