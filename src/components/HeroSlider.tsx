import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { SliderSlide } from "../types/site";

interface HeroSliderProps {
    slides: SliderSlide[];
    autoPlayMs?: number;
}

const FALLBACK_SLIDE_IMAGE =
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80";

export const HeroSlider: React.FC<HeroSliderProps> = ({
    slides,
    autoPlayMs = 4500,
}) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(true);

    useEffect(() => {
        if (slides.length === 0) {
            setActiveIndex(0);
            return;
        }
        if (activeIndex >= slides.length) {
            setActiveIndex(0);
        }
    }, [slides.length, activeIndex]);

    useEffect(() => {
        if (slides.length <= 1 || !isPlaying) return;

        const timer = window.setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % slides.length);
        }, autoPlayMs);

        return () => window.clearInterval(timer);
    }, [slides.length, autoPlayMs, isPlaying]);

    if (slides.length === 0) return null;

    const current = slides[activeIndex] ?? slides[0];

    const prevSlide = () =>
        setActiveIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    const nextSlide = () =>
        setActiveIndex((prev) => (prev + 1) % slides.length);

    return (
        <section className="relative bg-slate-950 text-white overflow-hidden border-b border-slate-800">
            <div className="relative min-h-[440px] md:min-h-[500px] w-full flex items-center">
                {/* Background Image pinned behind overlay */}
                <img
                    key={current.id}
                    src={current.imageUrl}
                    alt={current.alt}
                    onError={(e) => {
                        if (e.currentTarget.src !== FALLBACK_SLIDE_IMAGE) {
                            e.currentTarget.src = FALLBACK_SLIDE_IMAGE;
                        }
                    }}
                    className="absolute inset-0 z-0 h-full w-full object-cover object-center opacity-60 transition-opacity duration-500"
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 z-10 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/40" />

                {/* Foreground Content & Controls */}
                <div className="relative z-20 max-w-7xl w-full mx-auto px-6 py-10">
                    <div className="max-w-3xl rounded-2xl bg-slate-950/75 border border-slate-800 p-6 sm:p-8 shadow-2xl">
                        <div className="flex items-center justify-between gap-3 mb-3">
                            <span className="inline-block text-xs font-semibold uppercase tracking-wider bg-sky-600 text-white px-3 py-1 rounded-full">
                                {current.badge}
                            </span>
                            <span className="text-xs font-medium text-sky-300">
                                {isPlaying ? "Auto-Playing" : "Paused"}
                            </span>
                        </div>

                        <h1 className="text-2xl sm:text-4xl font-bold text-white leading-tight tracking-tight">
                            {current.headline}
                        </h1>

                        <p className="mt-3 text-slate-200 text-sm sm:text-base leading-relaxed">
                            {current.caption}
                        </p>

                        {/* Primary CTA + Prev / Play-Pause / Next Controls */}
                        <div className="mt-6 flex flex-wrap items-center gap-3">
                            <Link
                                to={current.ctaTo}
                                className="bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition"
                            >
                                {current.ctaLabel}
                            </Link>

                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={prevSlide}
                                    aria-label="Previous slide"
                                    className="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 hover:border-sky-500 text-xs font-semibold transition cursor-pointer"
                                >
                                    ◀ Prev
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setIsPlaying((prev) => !prev)}
                                    aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
                                    className="px-3.5 py-2 rounded-lg bg-sky-700 hover:bg-sky-600 text-white border border-sky-500/60 text-xs font-semibold transition cursor-pointer"
                                >
                                    {isPlaying ? "❚❚ Pause" : "▶ Play"}
                                </button>

                                <button
                                    type="button"
                                    onClick={nextSlide}
                                    aria-label="Next slide"
                                    className="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 hover:border-sky-500 text-xs font-semibold transition cursor-pointer"
                                >
                                    Next ▶
                                </button>
                            </div>
                        </div>

                        {/* Slide Number Indicators */}
                        <div className="mt-6 pt-4 border-t border-slate-800 flex items-center gap-2">
                            {slides.map((slide, idx) => (
                                <button
                                    key={slide.id}
                                    type="button"
                                    onClick={() => setActiveIndex(idx)}
                                    aria-label={`Go to slide ${idx + 1}`}
                                    className={`px-2.5 py-1 rounded-md text-xs font-semibold transition cursor-pointer ${idx === activeIndex
                                        ? "bg-sky-500 text-slate-950"
                                        : "bg-slate-900 text-slate-300 border border-slate-700 hover:border-sky-500 hover:text-white"
                                        }`}
                                >
                                    {idx + 1}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};