import React from "react";
import { Link } from "react-router-dom";
import { HeroSlider } from "../components/HeroSlider";
import { TestimonialsSection } from "../components/TestimonialsSection";
import { CATALOG_ENTRIES } from "../data/catalogData";
import { useSiteContent } from "../context/SiteContentContext";

export const HomeTemplate: React.FC = () => {
    const { content } = useSiteContent();

    const featuredServices = CATALOG_ENTRIES.filter(
        (c) => c.category === "services"
    ).slice(0, 3);
    const featuredSolutions = CATALOG_ENTRIES.filter(
        (c) => c.category === "solutions"
    ).slice(0, 3);
    const featuredIndustries = CATALOG_ENTRIES.filter(
        (c) => c.category === "industries"
    ).slice(0, 3);

    return (
        <div className="bg-slate-50 text-slate-900">
            <HeroSlider slides={content.slides} />

            {/* Welcome & Core Pillars */}
            <section className="max-w-7xl mx-auto px-6 py-14">
                <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-700 mb-2">
                        <span className="h-2 w-2 rounded-full bg-sky-600" />
                        <span>Overview</span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                        {content.welcome.heading}
                    </h2>

                    <div className="mt-4 space-y-4 text-slate-700 leading-relaxed max-w-4xl">
                        {content.welcome.paragraphs.map((p, idx) => (
                            <p key={idx}>{p}</p>
                        ))}
                    </div>

                    <div className="mt-5">
                        <Link
                            to={content.welcome.ctaTo}
                            className="inline-flex items-center gap-1 text-sm font-semibold text-sky-700 hover:text-sky-800 hover:underline transition"
                        >
                            {content.welcome.ctaLabel}
                        </Link>
                    </div>
                </div>

                {/* Summary Pillars */}
                <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="rounded-2xl border border-slate-200 border-t-4 border-t-sky-600 p-6 bg-white hover:border-slate-300 hover:-translate-y-0.5 hover:shadow-md transition flex flex-col justify-between">
                        <div>
                            <h3 className="font-bold text-slate-900 text-lg">Services</h3>
                            <p className="text-xs text-slate-600 mt-1">
                                End-to-end IT delivery and staffing across technology domains.
                            </p>
                            <ul className="mt-4 space-y-2 text-sm">
                                {featuredServices.map((item) => (
                                    <li key={item.slug}>
                                        <Link
                                            to={`/services/${item.slug}`}
                                            className="text-sky-700 hover:text-sky-800 hover:underline transition"
                                        >
                                            {item.title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <Link
                            to="/services"
                            className="inline-block mt-5 pt-3 border-t border-slate-100 text-xs font-semibold text-slate-800 hover:text-sky-700 transition"
                        >
                            more..
                        </Link>
                    </div>

                    <div className="rounded-2xl border border-slate-200 border-t-4 border-t-cyan-600 p-6 bg-white hover:border-slate-300 hover:-translate-y-0.5 hover:shadow-md transition flex flex-col justify-between">
                        <div>
                            <h3 className="font-bold text-slate-900 text-lg">Solutions</h3>
                            <p className="text-xs text-slate-600 mt-1">
                                Enterprise platforms, data, portals, and business applications.
                            </p>
                            <ul className="mt-4 space-y-2 text-sm">
                                {featuredSolutions.map((item) => (
                                    <li key={item.slug}>
                                        <Link
                                            to={`/solutions/${item.slug}`}
                                            className="text-sky-700 hover:text-sky-800 hover:underline transition"
                                        >
                                            {item.title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <Link
                            to="/solutions"
                            className="inline-block mt-5 pt-3 border-t border-slate-100 text-xs font-semibold text-slate-800 hover:text-sky-700 transition"
                        >
                            more..
                        </Link>
                    </div>

                    <div className="rounded-2xl border border-slate-200 border-t-4 border-t-sky-500 p-6 bg-white hover:border-slate-300 hover:-translate-y-0.5 hover:shadow-md transition flex flex-col justify-between">
                        <div>
                            <h3 className="font-bold text-slate-900 text-lg">Industries</h3>
                            <p className="text-xs text-slate-600 mt-1">
                                Domain-aligned solutions across banking, retail, healthcare, and
                                more.
                            </p>
                            <ul className="mt-4 space-y-2 text-sm">
                                {featuredIndustries.map((item) => (
                                    <li key={item.slug}>
                                        <Link
                                            to={`/industries/${item.slug}`}
                                            className="text-sky-700 hover:text-sky-800 hover:underline transition"
                                        >
                                            {item.title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <Link
                            to="/industries"
                            className="inline-block mt-5 pt-3 border-t border-slate-100 text-xs font-semibold text-slate-800 hover:text-sky-700 transition"
                        >
                            more..
                        </Link>
                    </div>
                </div>

                {/* Optional Dashboard-Added Image / YouTube Showcase Blocks */}
                {content.mediaBlocks.length > 0 && (
                    <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
                        {content.mediaBlocks.map((block) => (
                            <div
                                key={block.id}
                                className="rounded-2xl bg-white border border-slate-200 p-5 shadow-2xs space-y-3"
                            >
                                {block.title && (
                                    <h3 className="font-bold text-slate-900 text-base">
                                        {block.title}
                                    </h3>
                                )}
                                {block.type === "image" ? (
                                    <img
                                        src={block.url}
                                        alt={block.title || "PrimaSoft featured media"}
                                        className="w-full h-60 object-cover rounded-xl border border-slate-100"
                                    />
                                ) : (
                                    block.youtubeId && (
                                        <div className="aspect-video w-full rounded-xl overflow-hidden border border-slate-200 bg-black">
                                            <iframe
                                                className="w-full h-full"
                                                src={`https://www.youtube-nocookie.com/embed/${block.youtubeId}`}
                                                title={block.title || "PrimaSoft Video"}
                                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                allowFullScreen
                                            />
                                        </div>
                                    )
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {content.widgets.testimonialsEnabled && (
                <TestimonialsSection testimonials={content.testimonials} />
            )}
        </div>
    );
};