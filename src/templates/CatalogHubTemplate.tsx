import websiteText from "../data/content/website-text.json";
import React from "react";
import { Link } from "react-router-dom";
import type { CatalogEntry } from "../types/site";
import { PageBanner } from "../components/PageBanner";

interface CatalogHubTemplateProps {
    title: string;
    subtitle: string;
    basePath: "/services" | "/solutions" | "/industries";
    items: CatalogEntry[];
}

const HERO_IMAGES: Record<CatalogHubTemplateProps["basePath"], string> = {
    "/services": "SubPages/Services.jpg",
    "/solutions": "SubPages/Solutions.jpg",
    "/industries": "SubPages/Industries.jpg",
};

export const CatalogHubTemplate: React.FC<CatalogHubTemplateProps> = ({
    title,
    subtitle,
    basePath,
    items,
}) => {
    return (
        <div className="page-banner-layout">
            <PageBanner image={HERO_IMAGES[basePath]} />
            <div className="page-banner-heading">
                <h1 className="text-3xl font-bold text-slate-900">{title}</h1>
                <p className="text-slate-600 mt-1">{subtitle}</p>
            </div>
            <div className="max-w-7xl mx-auto px-6 pt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((item) => (
                    <div
                        key={item.slug}
                        className="rounded-xl border border-slate-200 p-5 bg-white hover:border-sky-500 transition flex flex-col justify-between"
                    >
                        <div>
                            <h2 className="text-lg font-bold text-slate-900">{item.title}</h2>
                            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                                {item.summary}
                            </p>
                        </div>
                        <Link
                            to={`${basePath}/${item.slug}`}
                            className="mt-4 inline-block text-sm font-semibold text-sky-700 hover:underline"
                        >
                            {websiteText.catalog.moreLink}
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
};