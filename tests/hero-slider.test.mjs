import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { createServer } from "vite";

let server;
let HeroSlider;
let slides;
let marqueeMessage;
let resolveHeroSlides;
let websiteText;
const originalWindow = globalThis.window;

before(async () => {
    server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: "custom" });
    ({ HeroSlider } = await server.ssrLoadModule("/src/components/HeroSlider.tsx"));
    const homeData = await server.ssrLoadModule("/src/data/homeData.ts");
    const { HERO_SLIDES, HERO_MARQUEE_MESSAGE } = homeData;
    resolveHeroSlides = homeData.resolveHeroSlides;
    ({ default: websiteText } = await server.ssrLoadModule("/src/data/content/website-text.json"));
    slides = HERO_SLIDES.slice(0, 2);
    marqueeMessage = HERO_MARQUEE_MESSAGE;
});

after(async () => {
    globalThis.window = originalWindow;
    await server?.close();
});

function render(slideList, reducedMotion) {
    globalThis.window = { matchMedia: () => ({ matches: reducedMotion }) };
    return renderToStaticMarkup(
        React.createElement(MemoryRouter, null,
            React.createElement(HeroSlider, { slides: slideList, marqueeMessage })
        )
    );
}

test("carousel starts paused and announces slides for reduced motion", () => {
    const html = render(slides, true);
    assert.match(html, /aria-label="Play slideshow" class="hero-carousel__play"><svg aria-hidden="true"[^>]*><path/);
    assert.match(html, /aria-live="polite"/);
    assert.match(html, /aria-current="true"/);
});

test("carousel starts playing normally and handles an empty slide list", () => {
    const html = render(slides, false);
    assert.match(html, /aria-label="Pause slideshow" class="hero-carousel__play"><svg aria-hidden="true"[^>]*><rect/);
    assert.match(html, /aria-live="off"/);
    assert.equal(render([], false), "");
});

test("a single slide does not show controls that cannot change slides", () => {
    const html = render(slides.slice(0, 1), false);
    assert.match(html, /aria-label="1 of 1"/);
    assert.doesNotMatch(html, /aria-label="(?:Pause slideshow|Next slide|Choose a slide)"/);
});

test("carousel includes a pausable services message without repeating it to assistive technology", () => {
    const html = render(slides, false);

    assert.match(html, /IT Consulting &amp; Staffing/);
    assert.match(html, /hero-marquee__message hero-marquee__copy" aria-hidden="true"/);
    assert.match(html, /aria-label="Pause scrolling message"><svg aria-hidden="true"[^>]*><rect[^>]*><\/rect><rect[^>]*><\/rect><\/svg><\/button>/);
});

test("uploaded slide images override existing URLs without losing the fallback", () => {
    const original = slides[0];
    const resolved = resolveHeroSlides([
        original,
        { ...original, imageUpload: "/uploads/replacement.jpg" },
        { ...original, imageUpload: "" },
    ]);

    assert.equal(resolved[0].imageUrl, original.imageUrl);
    assert.equal(resolved[1].imageUrl, "/uploads/replacement.jpg");
    assert.equal(resolved[2].imageUrl, original.imageUrl);
    assert.match(render([resolved[1]], false), /\/uploads\/replacement\.jpg/);
});

test("carousel accessibility labels use editable text and slide values", () => {
    const position = websiteText.accessibility.slidePosition;
    const goToSlide = websiteText.accessibility.goToSlide;
    try {
        websiteText.accessibility.slidePosition = "Slide {number} out of {total}";
        websiteText.accessibility.goToSlide = "Open {number}: {headline}";
        const html = render(slides, false);
        assert.match(html, /aria-label="Slide 1 out of 2"/);
        assert.match(html, /aria-label="Open 1: Most Successful/);
    } finally {
        websiteText.accessibility.slidePosition = position;
        websiteText.accessibility.goToSlide = goToSlide;
    }
});
