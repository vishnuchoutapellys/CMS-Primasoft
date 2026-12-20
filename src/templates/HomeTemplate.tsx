import websiteText from "../data/content/website-text.json";
import React from "react";
import { Link } from "react-router-dom";
import { HeroSlider } from "../components/HeroSlider";
import { TestimonialsSection } from "../components/TestimonialsSection";
import { ClientsSection } from "../components/ClientsSection";
import { EVerifySection } from "../components/EVerifySection";
import { useSiteContent } from "../context/SiteContentContext";

export const HomeTemplate: React.FC = () => {
    const { content } = useSiteContent();

    const featuredServices = content.catalogEntries.filter(
        (c) => c.category === "services"
    ).slice(0, 3);
    const featuredSolutions = content.catalogEntries.filter(
        (c) => c.category === "solutions"
    ).slice(0, 3);
    const featuredIndustries = content.catalogEntries.filter(
        (c) => c.category === "industries"
    ).slice(0, 3);

    return (
        <div className="bg-slate-50 text-slate-900">
            <HeroSlider slides={content.slides} marqueeMessage={content.marqueeMessage} />

            {/* Welcome & Core Pillars */}
            <section className="home-overview max-w-7xl mx-auto px-6 py-14">
                <div className="home-welcome-card rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-700 mb-2">
                        {/* <span className="h-2 w-2 rounded-full bg-sky-600" /> */}
                        <span>{websiteText.home.overviewLabel}</span>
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
                <div className="home-pillars mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="home-pillar-card home-pillar-card--services rounded-2xl border border-slate-200 border-t-4 border-t-sky-600 p-6 bg-white hover:border-slate-300 hover:-translate-y-0.5 hover:shadow-md transition flex flex-col justify-between">
                        <div>
                            <div className="home-pillar-card__top">
                                <span className="home-pillar-card__icon" aria-hidden="true">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="m12 3 8 4.5-8 4.5-8-4.5L12 3Z" />
                                        <path d="m4 12 8 4.5 8-4.5M4 16.5l8 4.5 8-4.5" />
                                    </svg>
                                </span>
                                <h3 className="font-bold text-slate-900 text-lg">{websiteText.home.servicesHeading}</h3>
                            </div>
                            <p className="text-xs text-slate-600 mt-1">
                                {websiteText.home.servicesDescription}
                            </p>
                            <ul className="mt-4 space-y-1.5 text-sm">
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
                            className="home-pillar-card__more inline-block mt-5 pt-3 border-t border-slate-100 text-xs font-semibold text-slate-800 hover:text-sky-700 transition"
                        >
                            {websiteText.home.servicesLink}
                        </Link>
                    </div>

                    <div className="home-pillar-card home-pillar-card--solutions rounded-2xl border border-slate-200 border-t-4 border-t-cyan-600 p-6 bg-white hover:border-slate-300 hover:-translate-y-0.5 hover:shadow-md transition flex flex-col justify-between">
                        <div>
                            <div className="home-pillar-card__top">
                                <span className="home-pillar-card__icon" aria-hidden="true">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="3" y="3" width="7" height="7" rx="1.5" />
                                        <rect x="14" y="3" width="7" height="7" rx="1.5" />
                                        <rect x="3" y="14" width="7" height="7" rx="1.5" />
                                        <path d="M17.5 14v7M14 17.5h7" />
                                    </svg>
                                </span>
                                <h3 className="font-bold text-slate-900 text-lg">{websiteText.home.solutionsHeading}</h3>
                            </div>
                            <p className="text-xs text-slate-600 mt-1">
                                {websiteText.home.solutionsDescription}
                            </p>
                            <ul className="mt-4 space-y-1.5 text-sm">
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
                            className="home-pillar-card__more inline-block mt-5 pt-3 border-t border-slate-100 text-xs font-semibold text-slate-800 hover:text-sky-700 transition"
                        >
                            {websiteText.home.solutionsLink}
                        </Link>
                    </div>

                    <div className="home-pillar-card home-pillar-card--industries rounded-2xl border border-slate-200 border-t-4 border-t-sky-500 p-6 bg-white hover:border-slate-300 hover:-translate-y-0.5 hover:shadow-md transition flex flex-col justify-between">
                        <div>
                            <div className="home-pillar-card__top">
                                <span className="home-pillar-card__icon" aria-hidden="true">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M4 21V8l8-5v18M12 10l8-3v14M2 21h20" />
                                        <path d="M7.5 10v.01M7.5 13.5v.01M7.5 17v.01M15.5 12v.01M15.5 15.5v.01" />
                                    </svg>
                                </span>
                                <h3 className="font-bold text-slate-900 text-lg">{websiteText.home.industriesHeading}</h3>
                            </div>
                            <p className="text-xs text-slate-600 mt-1">
                                {websiteText.home.industriesDescription}
                            </p>
                            <ul className="mt-4 space-y-1.5 text-sm">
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
                            className="home-pillar-card__more inline-block mt-5 pt-3 border-t border-slate-100 text-xs font-semibold text-slate-800 hover:text-sky-700 transition"
                        >
                            {websiteText.home.industriesLink}
                        </Link>
                    </div>
                </div>

                {/* Optional Dashboard-Added Image / YouTube Showcase Blocks */}
                {content.mediaBlocks.length > 0 && (
                    <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
                        {content.mediaBlocks.map((block) => (
                            <div
                                key={block.id}
                                className="home-media-card rounded-2xl bg-white border border-slate-200 p-5 shadow-2xs space-y-3"
                            >
                                {block.title && (
                                    <h3 className="font-bold text-slate-900 text-base">
                                        {block.title}
                                    </h3>
                                )}
                                {block.type === "image" ? (
                                    <img
                                        src={block.url}
                                        alt={block.title || websiteText.home.imageFallback}
                                        className="w-full h-60 object-cover rounded-xl border border-slate-100"
                                    />
                                ) : (
                                    block.youtubeId && (
                                        <div className="aspect-video w-full rounded-xl overflow-hidden border border-slate-200 bg-black">
                                            <iframe
                                                className="w-full h-full"
                                                src={`https://www.youtube-nocookie.com/embed/${block.youtubeId}`}
                                                title={block.title || websiteText.home.videoFallback}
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
            <ClientsSection />
            <EVerifySection />
        </div>
    );
};