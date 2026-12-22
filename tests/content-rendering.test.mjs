import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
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
let CareerJobPostings;
let JobPostingsView;
let EditorialPageTemplate;
let websiteText;
let navigation;
let editorialPages;
let catalogEntries;
let jobContent;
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
    ({ CareerJobPostings, JobPostingsView } = await server.ssrLoadModule("/src/components/CareerJobPostings.tsx"));
    ({ EditorialPageTemplate } = await server.ssrLoadModule("/src/templates/EditorialPageTemplate.tsx"));
    ({ default: websiteText } = await server.ssrLoadModule("/src/data/content/website-text.json"));
    ({ default: navigation } = await server.ssrLoadModule("/src/data/content/navigation.json"));
    ({ default: jobContent } = await server.ssrLoadModule("/src/data/content/jobs.json"));
    ({ EDITORIAL_PAGES: editorialPages } = await server.ssrLoadModule("/src/data/pagesData.ts"));
    ({ CATALOG_ENTRIES: catalogEntries } = await server.ssrLoadModule("/src/data/catalogData.ts"));
    globalThis.window = {};
});

after(async () => {
    globalThis.window = originalWindow;
    await server?.close();
});

function render(path, route, element, state) {
    return renderToStaticMarkup(
        React.createElement(MemoryRouter, { initialEntries: [{ pathname: path, state }] },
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

test("committed catalog JSON appears on the home, catalog and detail pages", () => {
    const home = render("/", "/", React.createElement(HomePage));
    const catalog = render("/services", "/services", React.createElement(CatalogPage, {
        category: "services", title: "Services", subtitle: "", basePath: "/services",
    }));
    const detail = render("/services/consulting", "/services/:slug", React.createElement(DetailPage, {
        category: "services", backPath: "/services",
    }));

    assert.match(home, /Consulting/);
    assert.match(home, /IT Consulting &amp; Staffing/);
    assert.match(catalog, /Consulting/);
    assert.match(catalog, /Transforming technology infrastructure/);
    assert.match(detail, /Consulting/);
    assert.match(detail, /The e-World has created innumerable opportunities/);
});

test("committed home JSON supplies the marquee text", () => {
    const home = render("/", "/", React.createElement(HomePage));
    assert.match(home, /IT Consulting &amp; Staffing/);
});

test("the HTML browser title comes from the editable content", async () => {
    const source = readFileSync(join(process.cwd(), "index.html"), "utf8");
    const html = await server.transformIndexHtml("/", source);
    const escapedTitle = websiteText.header.browserTitle.replace(/[&<>"']/g, (character) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    })[character]);
    assert.ok(html.includes(`<title>${escapedTitle}</title>`));
    assert.doesNotMatch(html, /%SITE_TITLE%/);
});

test("CMS-edited labels and menu text render across public pages", () => {
    const original = {
        homeHeading: websiteText.home.servicesHeading,
        homeDescription: websiteText.home.servicesDescription,
        contactTitle: websiteText.contact.title,
        contactSubtitle: websiteText.contact.subtitle,
        footerHeading: websiteText.footer.contactHeading,
        navigationLabel: navigation.groups[0].label,
        clientLabel: websiteText.home.clients[0].label,
        openMenu: websiteText.accessibility.openMenu,
    };
    try {
        websiteText.home.servicesHeading = "Edited service heading";
        websiteText.home.servicesDescription = "Edited service introduction";
        websiteText.contact.title = "Edited contact heading";
        websiteText.contact.subtitle = "Contact {companyName} today.";
        websiteText.footer.contactHeading = "Edited footer heading";
        navigation.groups[0].label = "Edited home link";
        websiteText.home.clients[0].label = "Edited client logo description";
        websiteText.accessibility.openMenu = "Edited navigation control";

        const home = render("/", "/", React.createElement(HomePage));
        const contact = render("/contact", "/contact", React.createElement(ContactPage));
        assert.match(home, /Edited service heading/);
        assert.match(home, /Edited service introduction/);
        assert.match(home, /Edited home link/);
        assert.match(home, /Edited footer heading/);
        assert.match(home, /alt="Edited client logo description"/);
        assert.match(home, /aria-label="Edited navigation control"/);
        assert.match(contact, /Edited contact heading/);
        assert.match(contact, /Contact PrimaSoft Inc today\./);
    } finally {
        websiteText.home.servicesHeading = original.homeHeading;
        websiteText.home.servicesDescription = original.homeDescription;
        websiteText.contact.title = original.contactTitle;
        websiteText.contact.subtitle = original.contactSubtitle;
        websiteText.footer.contactHeading = original.footerHeading;
        navigation.groups[0].label = original.navigationLabel;
        websiteText.home.clients[0].label = original.clientLabel;
        websiteText.accessibility.openMenu = original.openMenu;
    }
});

test("contact form renders accessible, bounded fields without a preview-only confirmation", () => {
    const contact = render("/contact", "/contact", React.createElement(ContactPage));
    assert.match(contact, /<label for="contact-name"/);
    assert.match(contact, /<label for="contact-email"/);
    assert.match(contact, /<label for="contact-message"/);
    assert.match(contact, /id="contact-name"[^>]*maxlength="100"/i);
    assert.match(contact, /id="contact-email"[^>]*maxlength="254"/i);
    assert.match(contact, /id="contact-message"[^>]*maxlength="5000"/i);
    assert.doesNotMatch(contact, /recorded locally for this preview/);
});

test("CMS-edited shared labels render on detail and login pages", () => {
    const original = {
        focus: websiteText.catalog.highlightsHeading,
        contact: websiteText.catalog.contactDescription,
        username: websiteText.login.usernamePlaceholder,
        button: websiteText.login.submitLabel,
    };
    try {
        websiteText.catalog.highlightsHeading = "Edited focus heading";
        websiteText.catalog.contactDescription = "Ask {companyName} about {title}.";
        websiteText.login.usernamePlaceholder = "Edited username hint";
        websiteText.login.submitLabel = "Edited login button";

        const detail = render("/services/consulting", "/services/:slug", React.createElement(DetailPage, {
            category: "services", backPath: "/services",
        }));
        const login = render("/login", "/login", React.createElement(LoginPage));
        assert.match(detail, /Edited focus heading/);
        assert.match(detail, /Ask PrimaSoft Inc about consulting\./);
        assert.match(login, /placeholder="Edited username hint"/);
        assert.match(login, /Edited login button/);
    } finally {
        websiteText.catalog.highlightsHeading = original.focus;
        websiteText.catalog.contactDescription = original.contact;
        websiteText.login.usernamePlaceholder = original.username;
        websiteText.login.submitLabel = original.button;
    }
});

test("about pages use SubPages banners and keep headings in content", () => {
    const profile = render("/about/company-profile", "/about/company-profile",
        React.createElement(EditorialPage, { routeKey: "/about/company-profile" }));
    const mission = render("/about/mission-vision", "/about/mission-vision",
        React.createElement(EditorialPage, { routeKey: "/about/mission-vision" }));
    const culture = render("/about/culture", "/about/culture",
        React.createElement(EditorialPage, { routeKey: "/about/culture" }));
    assert.ok(profile.includes("SubPages/Cprofile.png"));
    assert.match(profile, /Company Profile/);
    assertHeadingBelowBanner(profile);
    assert.ok(mission.includes("SubPages/mission.png"));
    assert.ok(culture.includes("SubPages/culture.png"));
});

test("each About Us page renders independently edited section headings and paragraphs", () => {
    const routes = ["/about/company-profile", "/about/mission-vision", "/about/culture"];
    for (const route of routes) {
        const page = editorialPages[route];
        const originalSections = page.sections;
        try {
            page.sections = [
                { heading: "First edited heading", paragraphs: ["First edited paragraph", "Second edited paragraph"] },
                { heading: "Second edited heading", paragraphs: ["Another edited paragraph"] },
            ];
            const markup = render(route, route, React.createElement(EditorialPage, { routeKey: route }));
            assert.match(markup, /<h2[^>]*>First edited heading<\/h2>/);
            assert.match(markup, /First edited paragraph/);
            assert.match(markup, /Second edited paragraph/);
            assert.match(markup, /<h2[^>]*>Second edited heading<\/h2>/);
            assert.match(markup, /Another edited paragraph/);
            assert.match(markup, /href="\/about\/company-profile"/);
        } finally {
            page.sections = originalSections;
        }
    }
});

test("catalog pages render per-page headings and multiple editable paragraphs", () => {
    for (const category of ["services", "solutions", "industries"]) {
        const entry = catalogEntries.find((item) => item.category === category);
        const original = {
            sections: entry.sections,
            highlightsHeading: entry.highlightsHeading,
            rolesHeading: entry.rolesHeading,
        };
        try {
            entry.sections = [
                { heading: "Custom section heading", paragraphs: ["Custom first paragraph", "Custom second paragraph"], bullets: ["Custom bullet"] },
            ];
            entry.highlightsHeading = "Custom highlights";
            entry.rolesHeading = "Custom roles";
            const path = `/${category}/${entry.slug}`;
            const markup = render(path, `/${category}/:slug`, React.createElement(DetailPage, {
                category, backPath: `/${category}`,
            }));
            assert.match(markup, /<h2[^>]*>Custom section heading<\/h2>/);
            assert.match(markup, /Custom first paragraph/);
            assert.match(markup, /Custom second paragraph/);
            assert.match(markup, /Custom bullet/);
            assert.match(markup, /Custom highlights/);
            assert.match(markup, /Custom roles/);
            assert.match(markup, /href="\/contact"/);
        } finally {
            entry.sections = original.sections;
            entry.highlightsHeading = original.highlightsHeading;
            entry.rolesHeading = original.rolesHeading;
        }
    }
});

test("careers pages use SubPages banners and keep headings in content", () => {
    const jobs = render("/careers", "/careers",
        React.createElement(EditorialPage, { routeKey: "/careers" }));
    const lca = render("/careers/lca", "/careers/lca",
        React.createElement(EditorialPage, { routeKey: "/careers/lca" }));

    assert.ok(jobs.includes("SubPages/Careers.jpg"));
    assert.match(jobs, /Job Postings/);
    assert.match(jobs, /editorial-banner-content careers-banner-content/);
    assertHeadingBelowBanner(jobs);
    assert.match(lca, /src="\/SubPages\/LCA\.jpg"/);
    assert.match(lca, /class="page-banner__image"/);
    assert.match(lca, /Labor Condition Application Information/);
    assert.doesNotMatch(lca, /careers-banner-content/);
});

test("job postings are public and render the CMS fields on the careers route", () => {
    assert.ok(renderToStaticMarkup(React.createElement(CareerJobPostings)).includes(jobContent.heading));
    const props = {
        jobs: [{ jobId: "JOB-123", createdDate: "2026-03-20", location: "Remote", description: "Build useful software." }],
        heading: "Edited job heading",
        emptyMessage: "No job postings available.",
    };
    const markup = renderToStaticMarkup(React.createElement(JobPostingsView, props));
    assert.match(markup, /Edited job heading/);
    for (const value of ["Job ID", "Created Date", "Location", "Job Description", "JOB-123", "2026-03-20", "Remote", "Build useful software."]) {
        assert.ok(markup.includes(value));
    }
    assert.match(renderToStaticMarkup(React.createElement(JobPostingsView, { ...props, jobs: [] })), /no job postings/i);
    const longDescription = `Intro ${"a".repeat(200)}\nFull details here.`;
    const longMarkup = renderToStaticMarkup(React.createElement(JobPostingsView, {
        ...props,
        jobs: [{ ...props.jobs[0], description: longDescription }],
    }));
    const preview = longMarkup.match(/<p class="break-words text-slate-600">([^<]*)<\/p>/)?.[1];
    assert.ok(preview && Array.from(preview).length === 160 && preview.endsWith("..."));
    assert.match(longMarkup, /aria-expanded="false"/);
    assert.match(longMarkup, /hidden="" class="job-posting-details/);
    assert.ok(longMarkup.includes(longDescription));
    const exactDescription = "x".repeat(160);
    const exactMarkup = renderToStaticMarkup(React.createElement(JobPostingsView, {
        ...props,
        jobs: [{ ...props.jobs[0], description: exactDescription }],
    }));
    assert.ok(exactMarkup.includes(`>${exactDescription}</p>`));

    jobContent.jobs.push(props.jobs[0]);
    try {
        const careers = render("/careers", "/careers", React.createElement(EditorialPage, { routeKey: "/careers" }));
        assert.ok(careers.indexOf("Join Our Consulting &amp; Delivery Team") < careers.indexOf("JOB-123"));
        assert.match(careers, /JOB-123/);
        assert.match(careers, /Build useful software\./);
        assert.doesNotMatch(careers, /Job postings are unavailable/);
    } finally {
        jobContent.jobs.pop();
    }
});

test("career job content follows the editable join section even when it is renamed or reordered", () => {
    const page = {
        title: "Careers",
        subtitle: "Careers subtitle",
        menuGroup: "Careers",
        sections: [
            { heading: "Another section", paragraphs: ["Other text"] },
            { id: "careers-join", heading: "Edited join heading", paragraphs: ["Edited join paragraph"] },
            { heading: "Final section", paragraphs: ["Final text"] },
        ],
    };
    const markup = renderToStaticMarkup(React.createElement(EditorialPageTemplate, {
        page,
        afterSectionId: "careers-join",
        sectionContent: React.createElement("div", null, "Job table marker"),
    }));
    assert.ok(markup.indexOf("Edited join paragraph") < markup.indexOf("Job table marker"));
    assert.ok(markup.indexOf("Job table marker") < markup.indexOf("Final section"));
    assert.match(markup, /Other text/);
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
    assert.ok(contact.includes("SubPages/Contact Us.jpg"));
    assert.match(contact, /Reach out to PrimaSoft Inc/);
    assert.match(contact, /Submit Inquiry/);
    assertHeadingBelowBanner(contact);
});

test("service pages use their corresponding banner images", () => {
    const services = {
        "application-development": "SubPages/Application_Development.jpg",
        "business-intelligence": "SubPages/Business_Intelligence.jpg",
        "product-development": "SubPages/Product_Development.jpg",
        "corporate-training": "SubPages/Corporate_Training.jpg",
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
        "erp-solutions": "SubPages/ERP Solutions.jpg",
        "microsoft-practice": "SubPages/Microsoft Practice.jpg",
        "cloud-solutions": "SubPages/Cloud Solutions.jpg",
        "portals-and-collaboration": "SubPages/Portals and Collaboration.jpg",
        "big-data-hadoop": "SubPages/Big Data - Hadoop.jpg",
        "content-management": "SubPages/Content Management.jpg",
        "value-chain-management": "SubPages/Value Chain Management.jpg",
        "customer-relationship-management": "SubPages/Customer Relationship Management.jpg",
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
        "banking-financial-services": "SubPages/Banking & Financial Services.jpg",
        "health-care": "SubPages/Health Care.jpg",
        insurance: "SubPages/Insurance.jpg",
        media: "SubPages/Media.jpg",
        "pharmaceutical-life-sciences": "SubPages/Pharmaceutical & Life Sciences.jpg",
        retail: "SubPages/Retail.jpg",
        technology: "SubPages/Technology.jpg",
        "public-sector": "SubPages/Public Sector.jpg",
        manufacturing: "SubPages/Manufacturing.jpg",
        government: "SubPages/Government.jpg",
        telecom: "SubPages/Telecom.jpg",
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

test("committed editorial and contact JSON appear on public pages", () => {
    const editorial = render("/about/company-profile", "/about/company-profile",
        React.createElement(EditorialPage, { routeKey: "/about/company-profile" }));
    const contact = render("/contact", "/contact", React.createElement(ContactPage));

    assert.match(editorial, /Company Profile/);
    assert.match(contact, /PrimaSoft Inc/);
    assert.match(contact, /281-940-2800/);
    assert.match(contact, /info@primasoftus\.com/);
    assert.match(contact, /© 2013 PrimaSoftUS/);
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
    assert.doesNotMatch(markup, /href="\/dashboard"/);
    assert.match(markup, /href="\/login"[^>]*>Login<\/a>/);
});

test("footer preserves committed copyright and links alongside developer credit", () => {
    const markup = render("/", "/", React.createElement(Footer));

    assert.match(markup, /<img[^>]*src="\/pslogo\.png"[^>]*alt="PrimaSoft"/);
    assert.match(markup, /© 2013 PrimaSoftUS/);
    assert.match(markup, /href="\/privacy-policy"/);
    assert.match(markup, /href="\/terms-of-use"/);
    assert.match(markup, /href="https:\/\/www\.vrcoders\.in\/"[^>]*>VRCoders<\/a>/);
});

test("login retains its branding and hides sign-out until a session is verified", () => {
    const markup = render("/login", "/login", React.createElement(LoginPage));

    assert.match(markup, /<img[^>]*src="\/pslogo\.png"[^>]*alt="PrimaSoft"/);
    assert.match(markup, /href="\/"[^>]*>← Back to Website<\/a>/);
    assert.match(markup, /SubPages\/Login\.jpg/);
    assert.doesNotMatch(markup, />Sign out<\/button>/);
    assert.doesNotMatch(markup, /You have signed out/);
});

test("the home page only shows the sign-out confirmation after sign-out", () => {
    const normal = render("/", "/", React.createElement(HomePage));
    const signedOut = render("/", "/", React.createElement(HomePage), { signedOut: true });
    assert.doesNotMatch(normal, /You have signed out/);
    assert.match(signedOut, /role="status"/);
    assert.match(signedOut, /You have signed out/);
    assert.match(signedOut, />Dismiss<\/button>/);
});
