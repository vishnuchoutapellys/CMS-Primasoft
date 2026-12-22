import React from "react";
import type { PageRecord } from "../types/site";
import { PageBanner } from "../components/PageBanner";

interface EditorialPageTemplateProps {
    page: PageRecord;
    heroImage?: string;
    afterSectionId?: string;
    sectionContent?: React.ReactNode;
    wideContent?: boolean;
}

export const EditorialPageTemplate: React.FC<EditorialPageTemplateProps> = ({
    page,
    heroImage,
    afterSectionId,
    sectionContent,
    wideContent,
}) => {
    return (
        <div
            className={`max-w-5xl mx-auto px-6 py-12 space-y-8${heroImage ? " page-banner-layout" : ""}`}
            style={heroImage ? undefined : { marginLeft: "1%" }}
        >
            {heroImage ? (
                <>
                    <PageBanner image={heroImage} />
                    <div className={`border-b border-slate-200 pb-5 editorial-banner-content page-banner-heading${wideContent ? " careers-banner-content" : ""}`}>
                        <span className="text-xs font-bold uppercase tracking-wider text-sky-700">
                            {page.menuGroup}
                        </span>
                        <h1 className="text-3xl font-bold text-slate-900 mt-1">{page.title}</h1>
                        <p className="text-slate-600 mt-1">{page.subtitle}</p>
                    </div>
                </>
            ) : (
                <div className="border-b border-slate-200 pb-5">
                    <span className="text-xs font-bold uppercase tracking-wider text-sky-700">
                        {page.menuGroup}
                    </span>
                    <h1 className="text-3xl font-bold text-slate-900 mt-1">{page.title}</h1>
                    <p className="text-slate-600 mt-1">{page.subtitle}</p>
                </div>
            )}

            <div className={`space-y-8${heroImage ? " editorial-banner-content" : ""}${wideContent ? " careers-banner-content" : ""}`}>
                {page.sections.map((sec, index) => (
                    <React.Fragment key={sec.id ?? index}>
                    <section className="space-y-3">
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
                    {sec.id === afterSectionId && afterSectionId && sectionContent}
                    </React.Fragment>
                ))}
                {afterSectionId && !page.sections.some((section) => section.id === afterSectionId) && sectionContent}
            </div>
        </div>
    );
};