import websiteText from "../data/content/website-text.json";
import React, { useState } from "react";
import type { TestimonialEntry } from "../types/site";

interface TestimonialsSectionProps {
    testimonials: TestimonialEntry[];
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
    testimonials,
}) => {
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

    if (testimonials.length === 0) return null;

    return (
        <section className="testimonials-section bg-slate-100/90 border-t border-slate-200 py-14">
            <div className="max-w-7xl mx-auto px-6">
                <div className="mb-7">
                    <span className="text-xs font-semibold uppercase tracking-wider text-sky-700">
                        {websiteText.home.testimonialsEyebrow}
                    </span>
                    <h2 className="text-2xl font-bold text-slate-900 mt-0.5">
                        {websiteText.home.testimonialsHeading}
                    </h2>
                </div>

                <div className="testimonials-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {testimonials.map((t, idx) => {
                        const isHighlighted = selectedIndex === idx;
                        const isDimmed = selectedIndex !== null && !isHighlighted;

                        return (
                            <article
                                key={t.id}
                                role="button"
                                tabIndex={0}
                                aria-pressed={isHighlighted}
                                onClick={() => setSelectedIndex(isHighlighted ? null : idx)}
                                onKeyDown={(event) => {
                                    if (event.key === "Enter" || event.key === " ") {
                                        event.preventDefault();
                                        setSelectedIndex(isHighlighted ? null : idx);
                                    }
                                }}
                                className={`testimonial-card rounded-2xl p-6 border transition flex flex-col cursor-pointer ${isHighlighted
                                    ? "is-highlighted bg-white border-sky-600 ring-2 ring-sky-200 shadow-md"
                                    : isDimmed
                                        ? "bg-white/70 border-slate-200 opacity-65 hover:opacity-100"
                                        : "bg-white border-slate-200 hover:border-slate-300 hover:-translate-y-0.5 shadow-2xs"
                                    }`}
                            >
                                <h3 className="testimonial-card__heading">{t.audience}</h3>
                                <p className="text-sm text-slate-700 leading-relaxed">
                                    {t.quote}
                                </p>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};