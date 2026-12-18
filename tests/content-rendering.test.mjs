import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { after, before, test } from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { createServer } from "vite";

let server;
let SiteContentProvider;
let CatalogPage;
let DetailPage;
let EditorialPage;
let HomePage;
let ContactPage;
let TestimonialsSection;
let Navbar;
let Footer;
let LoginPage;
let savedContent;
const originalWindow = globalThis.window;

before(async () => {
    server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: "custom" });
    ({ SiteContentProvider } = await server.ssrLoadModule("/src/context/SiteContentContext.tsx"));
    ({ CatalogPage } = await server.ssrLoadModule("/src/pages/CatalogPage.tsx"));
    ({ DetailPage } = await server.ssrLoadModule("/src/pages/DetailPage.tsx"));
    ({ EditorialPage } = await server.ssrLoadModule("/src/pages/EditorialPage.tsx"));
    ({ HomePage } = await server.ssrLoadModule("/src/pages/HomePage.tsx"));
    ({ ContactPage } = await server.ssrLoadModule("/src/pages/ContactPage.tsx"));
    ({ TestimonialsSection } = await server.ssrLoadModule("/src/components/TestimonialsSection.tsx"));
    ({ Navbar } = await server.ssrLoadModule("/src/components/Navbar.tsx"));
    ({ Footer } = await server.ssrLoadModule("/src/components/Footer.tsx"));
    ({ LoginPage } = await server.ssrLoadModule("/src/pages/LoginPage.tsx"));
    const { CATALOG_ENTRIES } = await server.ssrLoadModule("/src/data/catalogData.ts");
    const { EDITORIAL_PAGES } = await server.ssrLoadModule("/src/data/pagesData.ts");

    savedContent = {
        catalogEntries: CATALOG_ENTRIES.map((entry) => entry.slug === "consulting"
            ? { ...entry, title: "Saved consulting title", summary: "Saved card summary", overview: "Saved detail overview" }
            : entry),
        editorialPages: {
            "/about/company-profile": {
                ...EDITORIAL_PAGES["/about/company-profile"],
                title: "Saved company title",
            },
        },
        contactInfo: {
            companyName: "Saved company name",
            phone: "555-0101",
            email: "saved@example.test",
            copyright: "Saved copyright",
        },
    };
    globalThis.window = {
        localStorage: { getItem: () => JSON.stringify(savedContent) },
    };
});

after(async () => {
    globalThis.window = originalWindow;
    await server?.close();
});

function render(path, route, element) {
    return renderToStaticMarkup(
        React.createElement(MemoryRouter, { initialEntries: [path] },
            React.createElement(SiteContentProvider, null,
                React.createElement(Routes, null,
                    React.createElement(Route, { path: route, element })
                )
            )
        )
    );
}

function assertHeadingBelowBanner(markup) {
    const bannerStart = markup.indexOf('class="page-banner"');
    const bannerEnd = markup.indexOf("</div>", bannerStart);
    const headingStart = markup.indexOf("<h1", bannerEnd);

    assert.ok(bannerStart >= 0 && bannerEnd > bannerStart && headingStart > bannerEnd);
    assert.doesNotMatch(markup.slice(bannerStart, bannerEnd), /<h1|linear-gradient/);
}

test("saved catalog changes appear on the home, catalog and detail pages", () => {
    const home = render("/", "/", React.createElement(HomePage));
    const catalog = render("/services", "/services", React.createElement(CatalogPage, {
        category: "services", title: "Services", subtitle: "", basePath: "/services",
    }));
    const detail = render("/services/consulting", "/services/:slug", React.createElement(DetailPage, {
        category: "services", backPath: "/services",
    }));

    assert.match(home, /Saved consulting title/);
    assert.match(home, /IT Consulting &amp; Staffing/);
    assert.match(catalog, /Saved consulting title/);
    assert.match(catalog, /Saved card summary/);
    assert.match(detail, /Saved consulting title/);
    assert.match(detail, /Saved detail overview/);
});

test("saved marquee text appears on the homepage", () => {
    savedContent.marqueeMessage = "A custom client announcement";
    try {
        const home = render("/", "/", React.createElement(HomePage));
        assert.match(home, /A custom client announcement/);
        assert.doesNotMatch(home, /IT Consulting &amp; Staffing/);
    } finally {
        delete savedContent.marqueeMessage;
    }
});

test("about pages use supplied banners and keep headings in content", () => {
    const profile = render("/about/company-profile", "/about/company-profile",
        React.createElement(EditorialPage, { routeKey: "/about/company-profile" }));
    const mission = render("/about/mission-vision", "/about/mission-vision",
        React.createElement(EditorialPage, { routeKey: "/about/mission-vision" }));
    const culture = render("/about/culture", "/about/culture",
        React.createElement(EditorialPage, { routeKey: "/about/culture" }));
    assert.ok(profile.includes("PrimaSubpages/aboutUs/companyProfile.png"));
    assert.match(profile, /Saved company title/);
    assertHeadingBelowBanner(profile);
    assert.ok(mission.includes("PrimaSubpages/aboutUs/ourMission.png"));
    assert.ok(culture.includes("PrimaSubpages/aboutUs/culture (2).png"));
});

test("careers pages use supplied banners and keep headings in content", () => {
    const jobs = render("/careers", "/careers",
        React.createElement(EditorialPage, { routeKey: "/careers" }));
    const lca = render("/careers/lca", "/careers/lca",
        React.createElement(EditorialPage, { routeKey: "/careers/lca" }));

    assert.ok(jobs.includes("PrimaSubpages/careers/jobPostings.png"));
    assert.match(jobs, /Job Postings/);
    assertHeadingBelowBanner(jobs);
    assert.match(lca, /src="\/SubPages\/LCA\.jpg"/);
    assert.match(lca, /class="page-banner__image"/);
    assert.match(lca, /Labor Condition Application Information/);
});

test("main catalog pages and contact keep headings below their banners", () => {
    const categories = [
        ["services", "Services.jpg"],
        ["solutions", "Solutions.jpg"],
        ["industries", "Industries.jpg"],
    ];
    for (const [category, image] of categories) {
        const path = `/${category}`;
        const markup = render(path, path, React.createElement(CatalogPage, {
            category, title: category, subtitle: "Catalog subtitle", basePath: path,
        }));
        assert.ok(markup.includes(`SubPages/${image}`));
        assert.match(markup, /Catalog subtitle/);
        assert.match(markup, /more\.\./);
        assertHeadingBelowBanner(markup);
    }

    const contact = render("/contact", "/contact", React.createElement(ContactPage));
    assert.ok(contact.includes("PrimaSubpages/contactUs/contactUs.png"));
    assert.match(contact, /Reach out to Saved company name/);
    assert.match(contact, /Submit Inquiry/);
    assertHeadingBelowBanner(contact);
});

test("service pages use their corresponding banner images", () => {
    const services = {
        "application-development": "PrimaSubpages/services/applicationDevelopement.png",
        "business-intelligence": "PrimaSubpages/services/businessIntelligence.png",
        "product-development": "PrimaSubpages/services/productDevelopment.png",
        "corporate-training": "PrimaSubpages/services/corporateTrainings.png",
        "testing-services": "SubPages/Testing_Services.jpg",
        consulting: "SubPages/Consulting.jpg",
        "data-warehousing": "SubPages/Data_Warehousing.jpg",
        staffing: "SubPages/Staffing.jpg",
        "mobile-services": "SubPages/Mobile_Services.jpg",
    };
    for (const [slug, image] of Object.entries(services)) {
        const detail = render(`/services/${slug}`, "/services/:slug", React.createElement(DetailPage, {
            category: "services", backPath: "/services",
        }));
        assert.ok(existsSync(join(process.cwd(), "public", ...image.split("/"))));
        assert.ok(detail.includes(image.replaceAll("&", "&amp;")));
        assert.equal((detail.match(/<h1\b/g) ?? []).length, 1);
        assertHeadingBelowBanner(detail);
        assert.match(detail, /Get in Touch/);
    }

});

test("solution pages use their corresponding banner images", () => {
    const solutions = {
        "erp-solutions": "PrimaSubpages/solutions/ERP.png",
        "microsoft-practice": "PrimaSubpages/solutions/microsoftPractice.png",
        "cloud-solutions": "PrimaSubpages/solutions/cloudSolutions.png",
        "portals-and-collaboration": "PrimaSubpages/solutions/portalsCollaboration.png",
        "big-data-hadoop": "PrimaSubpages/solutions/bigDataHadoop.png",
        "content-management": "PrimaSubpages/solutions/contentManagement.png",
        "value-chain-management": "PrimaSubpages/solutions/valueChainManagement.png",
        "customer-relationship-management": "PrimaSubpages/solutions/customerRelationshipManagement.png",
    };
    for (const [slug, image] of Object.entries(solutions)) {
        const detail = render(`/solutions/${slug}`, "/solutions/:slug", React.createElement(DetailPage, {
            category: "solutions", backPath: "/solutions",
        }));
        assert.ok(existsSync(join(process.cwd(), "public", ...image.split("/"))));
        assert.ok(detail.includes(image.replaceAll("&", "&amp;")));
        assert.equal((detail.match(/<h1\b/g) ?? []).length, 1);
        assertHeadingBelowBanner(detail);
        assert.match(detail, /Get in Touch/);
    }

});

test("industry pages use their corresponding banner images", () => {
    const industries = {
        "banking-financial-services": "PrimaSubpages/industries/buildingBankableFuture.png",
        "health-care": "PrimaSubpages/industries/healthCare.png",
        insurance: "PrimaSubpages/industries/insurance.png",
        media: "PrimaSubpages/industries/media.png",
        "pharmaceutical-life-sciences": "PrimaSubpages/industries/pharmaceuticalsLifeSciences.png",
        retail: "PrimaSubpages/industries/retail.png",
        technology: "PrimaSubpages/industries/technology.png",
        "public-sector": "PrimaSubpages/industries/publicSector.png",
        manufacturing: "PrimaSubpages/industries/manufacturing.png",
        government: "PrimaSubpages/industries/government.png",
        telecom: "PrimaSubpages/industries/telecom.png",
    };
    for (const [slug, image] of Object.entries(industries)) {
        const detail = render(`/industries/${slug}`, "/industries/:slug", React.createElement(DetailPage, {
            category: "industries", backPath: "/industries",
        }));
        assert.ok(existsSync(join(process.cwd(), "public", ...image.split("/"))));
        assert.ok(detail.includes(image.replaceAll("&", "&amp;")));
        assert.equal((detail.match(/<h1\b/g) ?? []).length, 1);
        assertHeadingBelowBanner(detail);
        assert.match(detail, /Get in Touch/);
    }
});

test("homepage shows all supplied client logos once to assistive technology", () => {
    const home = render("/", "/", React.createElement(HomePage));
    const clients = home.match(/<section class="clients-section".*?<\/section>/)?.[0];
    const everify = home.match(/<section class="everify-section".*?<\/section>/)?.[0];
    assert.ok(clients);
    assert.ok(everify);
    assert.ok(home.indexOf(clients) < home.indexOf(everify));
    assert.match(clients, /<h2 id="clients-heading">Our Clients<\/h2>/);
    assert.match(clients, /aria-label="Pause client logo scrolling"><svg aria-hidden="true"/);
    const visibleImages = [...clients.matchAll(/src="\/clients\/([^"]+)" alt="([^"]*)"/g)]
        .filter((match) => match[2]);
    assert.deepEqual(
        visibleImages.map((match) => match[1]).sort(),
        readdirSync(join(process.cwd(), "public", "clients")).filter((name) => name.endsWith(".png")).sort()
    );
    assert.equal(visibleImages.length, 15);
    assert.match(everify, /aria-label="E-Verify"/);
    assert.match(everify, /src="\/everify\.gif" alt="E-Verify" width="240" height="150"/);
});

test("saved editorial and contact changes appear on public pages", () => {
    const editorial = render("/about/company-profile", "/about/company-profile",
        React.createElement(EditorialPage, { routeKey: "/about/company-profile" }));
    const contact = render("/contact", "/contact", React.createElement(ContactPage));

    assert.match(editorial, /Saved company title/);
    assert.match(contact, /Saved company name/);
    assert.match(contact, /555-0101/);
    assert.match(contact, /saved@example\.test/);
    assert.match(contact, /Saved copyright/);
});

test("testimonials show audience headings without numbered controls", () => {
    const markup = renderToStaticMarkup(React.createElement(TestimonialsSection, {
        testimonials: [
            { id: "one", audience: "Client feedback", quote: "A thoughtful response." },
            { id: "two", audience: "Consultant feedback", quote: "A helpful team." },
        ],
    }));

    assert.match(markup, /<h3 class="testimonial-card__heading">Client feedback<\/h3>/);
    assert.match(markup, /Consultant feedback/);
    assert.match(markup, /A thoughtful response\./);
    assert.doesNotMatch(markup, /testimonials-controls|testimonial-card__quote-mark|#1|#2/);
    assert.equal((markup.match(/aria-pressed="false"/g) ?? []).length, 2);
});

test("mobile navigation exposes collapsed menu and submenu controls", () => {
    const markup = render("/", "/", React.createElement(Navbar));

    assert.match(markup, /href="\/"[^>]*><img[^>]*src="\/pslogo\.png"[^>]*alt="PrimaSoft"/);
    assert.match(markup, /aria-label="Open navigation menu" aria-expanded="false" aria-controls="primary-navigation"/);
    assert.match(markup, /aria-label="Show Services submenu" aria-expanded="false" aria-controls="submenu-services"/);
    assert.match(markup, /id="submenu-services"[^>]*>.*href="\/services\/consulting"/);
    assert.match(markup, /href="\/dashboard"[^>]*>Dashboard<\/a>/);
});

test("footer preserves saved copyright and links alongside developer credit", () => {
    const markup = render("/", "/", React.createElement(Footer));

    assert.match(markup, /<img[^>]*src="\/pslogo\.png"[^>]*alt="PrimaSoft"/);
    assert.match(markup, /Saved copyright/);
    assert.match(markup, /href="\/privacy-policy"/);
    assert.match(markup, /href="\/terms-of-use"/);
    assert.match(markup, /href="https:\/\/www\.vrcoders\.in\/"[^>]*>VRCoders<\/a>/);
});

test("login displays the same PrimaSoft logo and retains the home link", () => {
    const markup = render("/login", "/login", React.createElement(LoginPage));

    assert.match(markup, /<img[^>]*src="\/pslogo\.png"[^>]*alt="PrimaSoft"/);
    assert.match(markup, /href="\/"[^>]*>← Back to Website<\/a>/);
    assert.match(markup, /SubPages\/Login\.jpg/);
});
