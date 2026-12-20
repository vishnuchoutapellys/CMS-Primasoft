import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { test } from "node:test";

const contentPath = (name) => join(process.cwd(), "src", "data", "content", name);

async function readContent(name) {
    return JSON.parse(await readFile(contentPath(name), "utf8"));
}

test("committed JSON keeps the homepage content and stable slide IDs", async () => {
    const home = await readContent("home.json");

    assert.equal(home.welcome.heading, "Welcome to PrimaSoft inc");
    assert.equal(home.welcome.ctaTo, "/about/company-profile");
    assert.deepEqual(
        home.slides.map((slide) => slide.id),
        ["slide-1", "slide-2", "slide-3", "slide-4", "slide-5"]
    );
    assert.match(home.marqueeMessage, /IT Consulting & Staffing/);
});

test("committed JSON preserves every catalog route and editorial route", async () => {
    const catalog = await readContent("catalog.json");
    const editorial = await readContent("editorial-pages.json");
    const routes = catalog.entries.map((entry) => `/${entry.category}/${entry.slug}`);

    assert.equal(catalog.entries.length, 28);
    assert.ok(routes.includes("/services/consulting"));
    assert.ok(routes.includes("/solutions/customer-relationship-management"));
    assert.ok(routes.includes("/industries/pharmaceutical-life-sciences"));
    assert.deepEqual(
        editorial.pages.map((page) => page.slug),
        ["/about/company-profile", "/about/mission-vision", "/about/culture", "/careers", "/careers/lca"]
    );
});

test("committed JSON exposes footer links, contact details, widgets, and media blocks", async () => {
    const home = await readContent("home.json");
    const footer = await readContent("footer.json");
    const settings = await readContent("site-settings.json");

    assert.equal(home.contactInfo.email, "info@primasoftus.com");
    assert.ok(footer.menus.every((menu) => menu.links.length > 0));
    assert.deepEqual(settings.mediaBlocks, []);
    assert.deepEqual(settings.widgets, {
        testimonialsEnabled: true,
        newsEnabled: true,
        eventsEnabled: false,
    });
});
