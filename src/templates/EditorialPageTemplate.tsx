import React from "react";
import type { PageRecord } from "../types/site";

interface EditorialPageTemplateProps {
    page: PageRecord;
}

export const EditorialPageTemplate: React.FC<EditorialPageTemplateProps> = ({
    page,
}) => {
    return (
        <div className="max-w-5xl mx-auto px-6 py-12 space-y-8">
            <div className="border-b border-slate-200 pb-5">
                <span className="text-xs font-bold uppercase tracking-wider text-sky-700">
                    {page.menuGroup}
                </span>
                <h1 className="text-3xl font-bold text-slate-900 mt-1">{page.title}</h1>
                <p className="text-slate-600 mt-1">{page.subtitle}</p>
            </div>

            <div className="space-y-8">
                {page.sections.map((sec) => (
                    <section key={sec.heading} className="space-y-3">
                        <h2 className="text-xl font-bold text-slate-900">{sec.heading}</h2>
                        {sec.paragraphs.map((para, idx) => (
                            <p key={idx} className="text-slate-700 leading-relaxed">
                                {para}
                            </p>
                        ))}
                        {sec.bullets && sec.bullets.length > 0 && (
                            <ul className="list-disc list-inside space-y-1.5 text-sm text-slate-700 pt-1">
                                {sec.bullets.map((b) => (
                                    <li key={b}>{b}</li>
                                ))}
                            </ul>
                        )}
                    </section>
                ))}
            </div>
        </div>
    );
};