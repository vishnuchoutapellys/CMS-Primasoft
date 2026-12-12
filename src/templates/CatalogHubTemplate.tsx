import React from "react";
import { Link } from "react-router-dom";
import type { CatalogEntry } from "../types/site";

interface CatalogHubTemplateProps {
    title: string;
    subtitle: string;
    basePath: "/services" | "/solutions" | "/industries";
    items: CatalogEntry[];
}

export const CatalogHubTemplate: React.FC<CatalogHubTemplateProps> = ({
    title,
    subtitle,
    basePath,
    items,
}) => {
    return (
        <div className="max-w-7xl mx-auto px-6 py-12">
            <div className="border-b border-slate-200 pb-6 mb-8">
                <h1 className="text-3xl font-bold text-slate-900">{title}</h1>
                <p className="text-slate-600 mt-2 max-w-3xl">{subtitle}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                            more..
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
};