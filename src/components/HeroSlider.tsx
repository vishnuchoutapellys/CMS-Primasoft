import websiteText from "../data/content/website-text.json";
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import type { SliderSlide } from "../types/site";
import { PlaybackIcon } from "./PlaybackIcon";

interface HeroSliderProps {
    slides: SliderSlide[];
    marqueeMessage: string;
    autoPlayMs?: number;
}

const FALLBACK_SLIDE_IMAGE =
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80";
export const HeroSlider: React.FC<HeroSliderProps> = ({
    slides,
    marqueeMessage,
    autoPlayMs = 6500,
}) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(
        () => typeof window === "undefined" ||
            typeof window.matchMedia !== "function" ||
            !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
    const [isHovered, setIsHovered] = useState(false);
    const [isMarqueePlaying, setIsMarqueePlaying] = useState(true);
    // Pointer focus pauses rotation before the click handler runs.
    const playingBeforePointerFocus = useRef<boolean | null>(null);
    const displayedIndex = activeIndex < slides.length ? activeIndex : 0;
    const isRotating = isPlaying && !isHovered && slides.length > 1;

    useEffect(() => {
        if (typeof window.matchMedia !== "function") return;
        const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
        const onPreferenceChange = (event: MediaQueryListEvent) => {
            if (event.matches) setIsPlaying(false);
        };
        preference.addEventListener("change", onPreferenceChange);
        return () => preference.removeEventListener("change", onPreferenceChange);
    }, []);

    useEffect(() => {
        if (!isRotating) return;
        const timer = window.setInterval(() => {
            setActiveIndex((prev) => ((prev < slides.length ? prev : 0) + 1) % slides.length);
        }, autoPlayMs);
        return () => window.clearInterval(timer);
    }, [slides.length, autoPlayMs, isRotating]);

    if (slides.length === 0) return null;

    const current = slides[displayedIndex];

    return (
        <section
            className="hero-carousel"
            aria-label={websiteText.accessibility.featuredContent}
            aria-roledescription="carousel"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onFocusCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                    setIsPlaying(false);
                }
            }}
        >
            <div className="hero-carousel__images">
                {slides.map((slide, index) => (
                    <img
                        key={slide.id}
                        src={slide.imageUrl}
                        alt={index === displayedIndex ? slide.alt : ""}
                        aria-hidden={index !== displayedIndex}
                        className={`hero-carousel__image ${index === displayedIndex ? "is-active" : ""}`}
                        onError={(event) => {
                            if (event.currentTarget.src !== FALLBACK_SLIDE_IMAGE) {
                                event.currentTarget.src = FALLBACK_SLIDE_IMAGE;
                            }
                        }}
                    />
                ))}
            </div>
            <div className="hero-carousel__overlay" aria-hidden="true" />

            <div className="hero-marquee">
                <div className="hero-marquee__viewport">
                    <div className="hero-marquee__track" data-playing={isMarqueePlaying}>
                        <span className="hero-marquee__message">{marqueeMessage}</span>
                        <span className="hero-marquee__message hero-marquee__copy" aria-hidden="true">
                            {marqueeMessage}
                        </span>
                    </div>
                </div>
                <button
                    type="button"
                    className="hero-marquee__toggle"
                    aria-label={isMarqueePlaying ? websiteText.accessibility.pauseMarquee : websiteText.accessibility.resumeMarquee}
                    onClick={() => setIsMarqueePlaying(!isMarqueePlaying)}
                >
                    <PlaybackIcon playing={isMarqueePlaying} />
                </button>
            </div>

            <div className="hero-carousel__inner">
                <div className="hero-carousel__toolbar">
                    <div className="hero-carousel__counter">
                        {/* <span>{String(displayedIndex + 1).padStart(2, "0")}</span>
                        <span aria-hidden="true" className="hero-carousel__counter-line" />
                        <span>{String(slides.length).padStart(2, "0")}</span> */}
                    </div>
                    {slides.length > 1 && <div className="hero-carousel__controls">
                        <button
                            type="button"
                            onPointerDown={() => { playingBeforePointerFocus.current = isPlaying; }}
                            onPointerCancel={() => { playingBeforePointerFocus.current = null; }}
                            onClick={(event) => {
                                const wasPlaying = event.detail > 0
                                    ? playingBeforePointerFocus.current ?? isPlaying
                                    : isPlaying;
                                setIsPlaying(!wasPlaying);
                                playingBeforePointerFocus.current = null;
                            }}
                            aria-label={isPlaying ? websiteText.accessibility.pauseSlideshow : websiteText.accessibility.playSlideshow}
                            className="hero-carousel__play"
                        >
                            <PlaybackIcon playing={isPlaying} />
                        </button>
                        <button
                            type="button"
                            onClick={() => setActiveIndex((displayedIndex - 1 + slides.length) % slides.length)}
                            aria-label={websiteText.accessibility.previousSlide}
                            className="hero-carousel__arrow hero-carousel__arrow--previous"
                        >
                            <span aria-hidden="true">←</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => setActiveIndex((displayedIndex + 1) % slides.length)}
                            aria-label={websiteText.accessibility.nextSlide}
                            className="hero-carousel__arrow hero-carousel__arrow--next"
                        >
                            <span aria-hidden="true">→</span>
                        </button>
                    </div>}
                </div>

                <div className="hero-carousel__content">
                    <div className="hero-carousel__eyebrow">
                        {/* <span className="hero-carousel__eyebrow-line" aria-hidden="true" /> */}
                        <span>{websiteText.home.heroTagline}</span>
                        {/* <span className="hero-carousel__badge">{current.badge}</span> */}
                    </div>

                    <div
                        role="group"
                        aria-roledescription="slide"
                        aria-label={websiteText.accessibility.slidePosition.replace("{number}", String(displayedIndex + 1)).replace("{total}", String(slides.length))}
                        aria-live={isRotating ? "off" : "polite"}
                        aria-atomic="true"
                    >
                        <h1 className="hero-carousel__title">{current.headline}</h1>
                        <p className="hero-carousel__caption">{current.caption}</p>
                    </div>

                    <Link to={current.ctaTo} className="hero-carousel__cta">
                        <span className="hero-carousel__cta-label">{current.ctaLabel}</span>
                        <span className="hero-carousel__cta-arrow" aria-hidden="true">→</span>
                    </Link>
                </div>

                {slides.length > 1 && <div className="hero-carousel__slides" role="group" aria-label={websiteText.accessibility.chooseSlide}>
                    {slides.map((slide, index) => (
                        <button
                            key={slide.id}
                            type="button"
                            onClick={() => setActiveIndex(index)}
                            aria-label={websiteText.accessibility.goToSlide.replace("{number}", String(index + 1)).replace("{headline}", slide.headline)}
                            aria-current={index === displayedIndex ? "true" : undefined}
                            className={`hero-carousel__slide-link ${index === displayedIndex ? "is-active" : ""}`}
                        >
                            <span className="hero-carousel__slide-number">
                                {String(index + 1).padStart(2, "0")}
                            </span>
                            <span className="hero-carousel__slide-title">{slide.headline}</span>
                        </button>
                    ))}
                </div>}
            </div>
        </section>
    );
};
