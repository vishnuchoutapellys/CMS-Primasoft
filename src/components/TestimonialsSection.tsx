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
        <section className="bg-slate-100/90 border-t border-slate-200 py-14">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
                    <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-sky-700">
                            Client & Consultant Voices
                        </span>
                        <h2 className="text-2xl font-bold text-slate-900 mt-0.5">
                            Testimonials
                        </h2>
                    </div>

                    <div className="flex items-center gap-1.5 flex-wrap">
                        {testimonials.map((item, index) => (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() =>
                                    setSelectedIndex(selectedIndex === index ? null : index)
                                }
                                aria-label={`Highlight testimonial ${index + 1}`}
                                className={`h-8 w-8 rounded-lg text-xs font-bold transition cursor-pointer ${selectedIndex === index
                                    ? "bg-sky-700 text-white shadow-xs"
                                    : "bg-white text-slate-700 border border-slate-300 hover:border-sky-500 hover:text-sky-800"
                                    }`}
                            >
                                {index + 1}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {testimonials.map((t, idx) => {
                        const isHighlighted = selectedIndex === idx;
                        const isDimmed = selectedIndex !== null && !isHighlighted;

                        return (
                            <article
                                key={t.id}
                                onClick={() =>
                                    setSelectedIndex(selectedIndex === idx ? null : idx)
                                }
                                className={`rounded-2xl p-6 border transition flex flex-col justify-between cursor-pointer ${isHighlighted
                                    ? "bg-white border-sky-600 ring-2 ring-sky-200 shadow-md"
                                    : isDimmed
                                        ? "bg-white/70 border-slate-200 opacity-65 hover:opacity-100"
                                        : "bg-white border-slate-200 hover:border-slate-300 hover:-translate-y-0.5 shadow-2xs"
                                    }`}
                            >
                                <p className="text-sm text-slate-700 leading-relaxed">
                                    “{t.quote}”
                                </p>
                                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                                    <span>{t.audience}</span>
                                    <span className="font-semibold text-sky-700">#{idx + 1}</span>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};