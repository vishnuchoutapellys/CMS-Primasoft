import type { ContactInfo, SliderSlide, TestimonialEntry } from "../types/site";
import content from "./content/home.json";

export const HERO_MARQUEE_MESSAGE: string = content.marqueeMessage;
export function resolveHeroSlides(slides: (SliderSlide & { imageUpload?: string })[]): SliderSlide[] {
    return slides.map(({ imageUpload, ...slide }) => ({
        ...slide,
        imageUrl: imageUpload || slide.imageUrl,
    }));
}

export const HERO_SLIDES: SliderSlide[] = resolveHeroSlides(content.slides);
export const WELCOME_SECTION = content.welcome;
export const TESTIMONIALS_LIST: TestimonialEntry[] = content.testimonials;
export const CONTACT_INFO: ContactInfo = content.contactInfo;