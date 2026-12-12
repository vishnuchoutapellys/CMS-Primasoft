import React from "react";
import { Link } from "react-router-dom";
import type { CatalogEntry } from "../types/site";

interface DomainDetailTemplateProps {
    entry: CatalogEntry;
}

export const DomainDetailTemplate: React.FC<DomainDetailTemplateProps> = ({
    entry,
}) => {
    return (
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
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
                        Connect with PrimaSoft Inc regarding {entry.title.toLowerCase()},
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
};