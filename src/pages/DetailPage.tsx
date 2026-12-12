import React from "react";
import { Link, useParams } from "react-router-dom";
import { PageLayout } from "../templates/PageLayout";
import { DomainDetailTemplate } from "../templates/DomainDetailTemplate";
import { CATALOG_ENTRIES } from "../data/catalogData";

interface DetailPageProps {
    category: "services" | "solutions" | "industries";
    backPath: "/services" | "/solutions" | "/industries";
}

export const DetailPage: React.FC<DetailPageProps> = ({
    category,
    backPath,
}) => {
    const { slug } = useParams<{ slug: string }>();
    const entry = CATALOG_ENTRIES.find(
        (item) => item.category === category && item.slug === slug
    );

    return (
        <PageLayout>
            {entry ? (
                <DomainDetailTemplate entry={entry} />
            ) : (
                <div className="max-w-4xl mx-auto px-6 py-16 text-center space-y-4">
                    <h1 className="text-2xl font-bold text-slate-900">Page Not Found</h1>
                    <p className="text-sm text-slate-600">
                        The requested {category} item was not found.
                    </p>
                    <Link
                        to={backPath}
                        className="inline-block text-sm font-semibold text-sky-700 hover:underline"
                    >
                        Back to {category}
                    </Link>
                </div>
            )}
        </PageLayout>
    );
};