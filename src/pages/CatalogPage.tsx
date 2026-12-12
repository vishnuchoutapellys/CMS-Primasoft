import React from "react";
import { PageLayout } from "../templates/PageLayout";
import { CatalogHubTemplate } from "../templates/CatalogHubTemplate";
import { CATALOG_ENTRIES } from "../data/catalogData";

interface CatalogPageProps {
    category: "services" | "solutions" | "industries";
    title: string;
    subtitle: string;
    basePath: "/services" | "/solutions" | "/industries";
}

export const CatalogPage: React.FC<CatalogPageProps> = ({
    category,
    title,
    subtitle,
    basePath,
}) => {
    const filtered = CATALOG_ENTRIES.filter((entry) => entry.category === category);

    return (
        <PageLayout>
            <CatalogHubTemplate
                title={title}
                subtitle={subtitle}
                basePath={basePath}
                items={filtered}
            />
        </PageLayout>
    );
};