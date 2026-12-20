import websiteText from "../data/content/website-text.json";
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useSiteContent } from "../context/SiteContentContext";
// Replace with your exact header/layout import from EditorialPage.tsx:
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

interface FooterPageViewProps {
    explicitRoute?: string;
}

export const FooterPageView: React.FC<FooterPageViewProps> = ({
    explicitRoute,
}) => {
    const { pathname } = useLocation();
    const { content } = useSiteContent();

    const routeKey = explicitRoute ?? pathname;
    const page =
        content.footerPages[routeKey] ?? content.editorialPages[routeKey];

    return (
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
            <Navbar />

            <main className="flex-1">
                {!page ? (
                    <section className="max-w-4xl mx-auto px-6 py-16">
                        <div className="rounded-2xl bg-white border border-slate-200 p-8 space-y-4">
                            <h1 className="text-2xl font-bold text-slate-900">
                                {websiteText.notFound.heading}
                            </h1>
                            <p className="text-sm text-slate-600">
                                {websiteText.notFound.missingPage.split("{route}").map((part, index) => (
                                    <React.Fragment key={index}>
                                        {index > 0 && <code className="text-sky-700">{routeKey}</code>}
                                        {part}
                                    </React.Fragment>
                                ))}
                            </p>
                            <Link
                                to="/"
                                className="inline-block rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold px-4 py-2"
                            >
                                {websiteText.notFound.backHome}
                            </Link>
                        </div>
                    </section>
                ) : (
                    <div>
                        {/* Dark Page Banner */}
                        <section className="bg-slate-950 text-white border-b border-slate-800 py-12 px-6">
                            <div className="max-w-5xl mx-auto">
                                <span className="inline-block text-xs font-semibold uppercase tracking-wider text-sky-400">
                                    {page.menuGroup}
                                </span>
                                <h1 className="text-2xl sm:text-4xl font-bold mt-2 tracking-tight">
                                    {page.title}
                                </h1>
                                {page.subtitle && (
                                    <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-3xl">
                                        {page.subtitle}
                                    </p>
                                )}
                            </div>
                        </section>

                        {/* Light Content Body */}
                        <section className="max-w-5xl mx-auto px-6 py-12 space-y-6">
                            {page.sections.map((sec, idx) => (
                                <div
                                    key={idx}
                                    className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-2xs space-y-4"
                                >
                                    {sec.heading && (
                                        <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                                            {sec.heading}
                                        </h2>
                                    )}

                                    {sec.paragraphs.map((para, pIdx) => (
                                        <p
                                            key={pIdx}
                                            className="text-sm sm:text-base text-slate-700 leading-relaxed"
                                        >
                                            {para}
                                        </p>
                                    ))}

                                    {sec.bullets && sec.bullets.length > 0 && (
                                        <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700">
                                            {sec.bullets.map((bullet, bIdx) => (
                                                <li key={bIdx}>{bullet}</li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            ))}
                        </section>
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
};