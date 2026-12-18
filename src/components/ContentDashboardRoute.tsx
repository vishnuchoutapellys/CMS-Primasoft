import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSiteContent } from "../context/SiteContentContext";
import { extractYouTubeId } from "../utils/youtube";
import { LEGACY_CATALOG_ROUTES } from "../data/catalogData";
import { HERO_MARQUEE_MESSAGE, WELCOME_SECTION } from "../data/homeData";
import type { CatalogEntry } from "../types/site";

const CONTENT_AUTH_KEY = "primasoft_site_content_auth";

type CatalogCategory = CatalogEntry["category"];
type EditorTab =
    | "welcome"
    | "editorial"
    | "catalog"
    | "footer"
    | "slider"
    | "media"
    | "contact"
    | "widgets";

export const ContentDashboardRoute: React.FC = () => {
    const [isContentAuthed, setIsContentAuthed] = useState<boolean>(() => {
        try {
            return window.sessionStorage.getItem(CONTENT_AUTH_KEY) === "true";
        } catch {
            return false;
        }
    });

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [authError, setAuthError] = useState("");

    const {
        content,
        storageError,
        updateWelcome,
        updateMarqueeMessage,
        updateSlide,
        addSlide,
        removeSlide,
        addMediaBlock,
        removeMediaBlock,
        toggleWidget,
        updateEditorialPage,
        updateCatalogEntry,
        updateContactInfo,
        updateFooterGroupHeading,
        addFooterLink,
        updateFooterLink,
        removeFooterLink,
        updateFooterPage,
        resetToDefaults,
    } = useSiteContent();

    const [activeTab, setActiveTab] = useState<EditorTab>("welcome");
    const [savedBanner, setSavedBanner] = useState<string | null>(null);

    // 1. Welcome text state
    const [welcomeHeading, setWelcomeHeading] = useState(content.welcome.heading);
    const [paraOne, setParaOne] = useState(content.welcome.paragraphs[0] ?? "");
    const [paraTwo, setParaTwo] = useState(content.welcome.paragraphs[1] ?? "");

    // 2. Editorial & Careers pages state
    const editorialKeys = Object.keys(content.editorialPages);
    const [selectedPageKey, setSelectedPageKey] = useState<string>(
        editorialKeys[0] ?? "/about/company-profile"
    );
    const currentEditorial = content.editorialPages[selectedPageKey];
    const [pageTitle, setPageTitle] = useState(currentEditorial?.title ?? "");
    const [pageSubtitle, setPageSubtitle] = useState(
        currentEditorial?.subtitle ?? ""
    );
    const [sectionHeading, setSectionHeading] = useState(
        currentEditorial?.sections[0]?.heading ?? ""
    );
    const [sectionParagraphs, setSectionParagraphs] = useState(
        currentEditorial?.sections[0]?.paragraphs.join("\n\n") ?? ""
    );

    useEffect(() => {
        const page = content.editorialPages[selectedPageKey];
        if (!page) return;
        setPageTitle(page.title);
        setPageSubtitle(page.subtitle);
        setSectionHeading(page.sections[0]?.heading ?? "");
        setSectionParagraphs(page.sections[0]?.paragraphs.join("\n\n") ?? "");
    }, [selectedPageKey, content.editorialPages]);

    // 3. Catalog (Services / Solutions / Industries) state
    const [selectedCategory, setSelectedCategory] =
        useState<CatalogCategory>("services");
    const categoryItems = content.catalogEntries.filter(
        (item) => item.category === selectedCategory
    );
    const [selectedSlug, setSelectedSlug] = useState<string>(
        categoryItems[0]?.slug ?? ""
    );

    useEffect(() => {
        const items = content.catalogEntries.filter(
            (item) => item.category === selectedCategory
        );
        if (items.length > 0 && !items.some((i) => i.slug === selectedSlug)) {
            setSelectedSlug(items[0].slug);
        }
    }, [selectedCategory, content.catalogEntries, selectedSlug]);

    const currentCatalogItem = content.catalogEntries.find(
        (item) => item.slug === selectedSlug
    );
    const [catalogTitle, setCatalogTitle] = useState(
        currentCatalogItem?.title ?? ""
    );
    const [catalogSummary, setCatalogSummary] = useState(
        currentCatalogItem?.summary ?? ""
    );
    const [catalogOverview, setCatalogOverview] = useState(
        currentCatalogItem?.overview ?? ""
    );

    useEffect(() => {
        if (!currentCatalogItem) return;
        setCatalogTitle(currentCatalogItem.title);
        setCatalogSummary(currentCatalogItem.summary);
        setCatalogOverview(currentCatalogItem.overview);
    }, [currentCatalogItem]);
    // 4. Footer Menus & Footer Pages state (supports footer pages, catalog items, and editorial pages)
    const [selectedFooterGroupId, setSelectedFooterGroupId] = useState<string>(
        content.footerMenus[0]?.id ?? "footer-services"
    );
    const selectedFooterGroup = content.footerMenus.find(
        (g) => g.id === selectedFooterGroupId
    );
    const [newFooterLabel, setNewFooterLabel] = useState("");
    const [newFooterRoute, setNewFooterRoute] = useState("");

    type EditableRouteKind = "footer" | "catalog" | "editorial";
    interface EditableRouteOption {
        route: string;
        label: string;
        kind: EditableRouteKind;
        catalogSlug?: string;
    }

    const editableRouteOptions: EditableRouteOption[] = React.useMemo(() => {
        const map = new Map<string, EditableRouteOption>();

        content.catalogEntries.forEach((item) => {
            const route = `/${item.category}/${item.slug}`;
            if (!map.has(route)) {
                map.set(route, {
                    route,
                    label: `${item.title} (${route})`,
                    kind: "catalog",
                    catalogSlug: item.slug,
                });
            }
        });

        Object.entries(content.editorialPages).forEach(([route, page]) => {
            if (!map.has(route)) {
                map.set(route, {
                    route,
                    label: `${page.title} (${route})`,
                    kind: "editorial",
                });
            }
        });

        Object.entries(content.footerPages).forEach(([route, page]) => {
            if (!map.has(route)) {
                map.set(route, {
                    route,
                    label: `${page.title} (${route})`,
                    kind: "footer",
                });
            }
        });

        content.footerMenus.forEach((group) => {
            group.links.forEach((link) => {
                if (link.to.startsWith("/") && !map.has(link.to)) {
                    const catalogRoute = LEGACY_CATALOG_ROUTES[link.to] ?? link.to;
                    const item = content.catalogEntries.find(
                        (entry) => `/${entry.category}/${entry.slug}` === catalogRoute
                    );
                    map.set(link.to, {
                        route: link.to,
                        label: `${link.label} (${link.to})`,
                        kind: item ? "catalog" : "footer",
                        catalogSlug: item?.slug,
                    });
                }
            });
        });

        return Array.from(map.values());
    }, [
        content.footerPages,
        content.catalogEntries,
        content.editorialPages,
        content.footerMenus,
    ]);

    const [selectedFooterPageKey, setSelectedFooterPageKey] = useState<string>(
        content.footerPages["/privacy-policy"] ? "/privacy-policy" : editableRouteOptions[0]?.route ?? ""
    );

    const activeRouteMeta = editableRouteOptions.find(
        (opt) => opt.route === selectedFooterPageKey
    );
    const currentFooterPage = content.footerPages[selectedFooterPageKey];

    const [fpTitle, setFpTitle] = useState("");
    const [fpSubtitle, setFpSubtitle] = useState("");
    const [fpSectionHeading, setFpSectionHeading] = useState("");
    const [fpParagraphs, setFpParagraphs] = useState("");
    const [fpBullets, setFpBullets] = useState("");

    useEffect(() => {
        if (
            editableRouteOptions.length > 0 &&
            !editableRouteOptions.some((opt) => opt.route === selectedFooterPageKey)
        ) {
            setSelectedFooterPageKey(editableRouteOptions[0].route);
        }
    }, [editableRouteOptions, selectedFooterPageKey]);

    useEffect(() => {
        if (!activeRouteMeta) return;

        if (activeRouteMeta.kind === "catalog" && activeRouteMeta.catalogSlug) {
            const item = content.catalogEntries.find(
                (c) => c.slug === activeRouteMeta.catalogSlug
            );
            if (item) {
                setFpTitle(item.title);
                setFpSubtitle(item.summary);
                setFpSectionHeading("Overview");
                setFpParagraphs(item.overview);
                setFpBullets(item.highlights.join("\n"));
            }
            return;
        }

        if (activeRouteMeta.kind === "editorial") {
            const page = content.editorialPages[selectedFooterPageKey];
            if (page) {
                setFpTitle(page.title);
                setFpSubtitle(page.subtitle);
                setFpSectionHeading(page.sections[0]?.heading ?? "");
                setFpParagraphs(page.sections[0]?.paragraphs.join("\n\n") ?? "");
                setFpBullets(page.sections[0]?.bullets?.join("\n") ?? "");
            }
            return;
        }

        const page = content.footerPages[selectedFooterPageKey];
        if (page) {
            setFpTitle(page.title);
            setFpSubtitle(page.subtitle);
            setFpSectionHeading(page.sections[0]?.heading ?? "");
            setFpParagraphs(page.sections[0]?.paragraphs.join("\n\n") ?? "");
            setFpBullets(page.sections[0]?.bullets?.join("\n") ?? "");
        } else {
            setFpTitle("");
            setFpSubtitle("");
            setFpSectionHeading("");
            setFpParagraphs("");
            setFpBullets("");
        }
    }, [
        selectedFooterPageKey,
        activeRouteMeta,
        content.catalogEntries,
        content.editorialPages,
        content.footerPages,
    ]);

    // 5. New slider slide state
    const [marqueeMessage, setMarqueeMessage] = useState(content.marqueeMessage);
    const [marqueeError, setMarqueeError] = useState("");
    const [newHeadline, setNewHeadline] = useState("");
    const [newCaption, setNewCaption] = useState("");
    const [newImageUrl, setNewImageUrl] = useState("");
    const [newCtaLabel, setNewCtaLabel] = useState("Learn More");
    const [newCtaTo, setNewCtaTo] = useState("/services");

    // 6. New Image / YouTube media block state
    const [mediaType, setMediaType] = useState<"image" | "youtube">("image");
    const [mediaTitle, setMediaTitle] = useState("");
    const [mediaUrl, setMediaUrl] = useState("");
    const [mediaError, setMediaError] = useState("");

    // 7. Contact Info state
    const [companyName, setCompanyName] = useState(
        content.contactInfo.companyName
    );
    const [addressLinesText, setAddressLinesText] = useState(
        content.contactInfo.addressLines.join("\n")
    );
    const [phone, setPhone] = useState(content.contactInfo.phone);
    const [fax, setFax] = useState(content.contactInfo.fax);
    const [email, setEmail] = useState(content.contactInfo.email);
    const [copyright, setCopyright] = useState(content.contactInfo.copyright);

    useEffect(() => {
        setCompanyName(content.contactInfo.companyName);
        setAddressLinesText(content.contactInfo.addressLines.join("\n"));
        setPhone(content.contactInfo.phone);
        setFax(content.contactInfo.fax);
        setEmail(content.contactInfo.email);
        setCopyright(content.contactInfo.copyright);
    }, [content.contactInfo]);

    const notifySaved = (msg: string) => {
        setSavedBanner(msg);
        window.setTimeout(() => setSavedBanner(null), 3000);
    };

    const handleContentLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (!username.trim() || !password.trim()) {
            setAuthError("Enter both Username and Password for Site Content access.");
            return;
        }
        setAuthError("");
        setIsContentAuthed(true);
        try {
            window.sessionStorage.setItem(CONTENT_AUTH_KEY, "true");
        } catch {
            // Ignore storage errors
        }
    };

    const handleContentLogout = () => {
        setIsContentAuthed(false);
        try {
            window.sessionStorage.removeItem(CONTENT_AUTH_KEY);
        } catch {
            // Ignore storage errors
        }
    };

    const handleSaveWelcome = (e: React.FormEvent) => {
        e.preventDefault();
        const cleaned = [paraOne.trim(), paraTwo.trim()].filter(Boolean);
        updateWelcome(
            welcomeHeading.trim(),
            cleaned
        );
        notifySaved("Homepage welcome text updated.");
    };

    const handleSaveEditorial = (e: React.FormEvent) => {
        e.preventDefault();
        if (!currentEditorial) return;
        const paragraphs = sectionParagraphs
            .split(/\n{2,}|\n/)
            .map((p) => p.trim())
            .filter(Boolean);

        const updatedSections = [...currentEditorial.sections];
        if (updatedSections.length > 0) {
            updatedSections[0] = {
                ...updatedSections[0],
                heading: sectionHeading.trim(),
                paragraphs,
            };
        } else {
            updatedSections.push({ heading: sectionHeading.trim(), paragraphs });
        }

        updateEditorialPage(selectedPageKey, {
            title: pageTitle.trim(),
            subtitle: pageSubtitle.trim(),
            sections: updatedSections,
        });
        notifySaved(`Updated page "${pageTitle.trim() || selectedPageKey}".`);
    };

    const handleSaveCatalog = (e: React.FormEvent) => {
        e.preventDefault();
        if (!currentCatalogItem) return;

        updateCatalogEntry(currentCatalogItem.slug, {
            title: catalogTitle.trim(),
            summary: catalogSummary.trim(),
            overview: catalogOverview.trim(),
        });
        notifySaved(`Updated "${catalogTitle.trim() || currentCatalogItem.title}".`);
    };

    const handleAddFooterLink = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newFooterLabel.trim() || !newFooterRoute.trim() || !selectedFooterGroup)
            return;
        const formattedRoute = newFooterRoute.trim().startsWith("/")
            ? newFooterRoute.trim()
            : `/${newFooterRoute.trim()}`;

        addFooterLink(selectedFooterGroup.id, {
            label: newFooterLabel.trim(),
            to: formattedRoute,
        });
        setNewFooterLabel("");
        setNewFooterRoute("");
        if (!content.editorialPages[formattedRoute]) {
            setSelectedFooterPageKey(formattedRoute);
        }
        notifySaved(`Added footer link "${newFooterLabel.trim()}".`);
    };

    const handleSaveFooterPage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!activeRouteMeta) return;

        const paragraphs = fpParagraphs
            .split(/\n{2,}|\n/)
            .map((p) => p.trim())
            .filter(Boolean);

        const bullets = fpBullets
            .split(/\n/)
            .map((b) => b.trim())
            .filter(Boolean);

        if (activeRouteMeta.kind === "catalog" && activeRouteMeta.catalogSlug) {
            updateCatalogEntry(activeRouteMeta.catalogSlug, {
                title: fpTitle.trim(),
                summary: fpSubtitle.trim(),
                overview: fpParagraphs.trim(),
                highlights: bullets,
            });
        } else {
            const page = activeRouteMeta.kind === "editorial"
                ? content.editorialPages[selectedFooterPageKey]
                : currentFooterPage;
            if (!page) {
                setSavedBanner("No editable page exists for this route. Add a footer page first.");
                return;
            }
            const updatedSections = [...page.sections];
            const firstSection = {
                ...updatedSections[0],
                heading: fpSectionHeading.trim(),
                paragraphs,
                bullets: bullets.length > 0 ? bullets : undefined,
            };
            if (updatedSections.length > 0) {
                updatedSections[0] = firstSection;
            } else {
                updatedSections.push(firstSection);
            }
            const updated = {
                title: fpTitle.trim(),
                subtitle: fpSubtitle.trim(),
                sections: updatedSections,
            };
            if (activeRouteMeta.kind === "editorial") {
                updateEditorialPage(selectedFooterPageKey, updated);
            } else {
                updateFooterPage(selectedFooterPageKey, updated);
            }
        }
        notifySaved(`Saved footer page "${fpTitle.trim() || selectedFooterPageKey}".`);
    };

    const handleSaveMarquee = (e: React.FormEvent) => {
        e.preventDefault();
        const message = marqueeMessage.trim();
        if (!message) {
            setMarqueeError("Please enter a scrolling message.");
            return;
        }
        setMarqueeError("");
        setMarqueeMessage(message);
        updateMarqueeMessage(message);
        notifySaved("Homepage scrolling message updated.");
    };

    const handleCreateSlide = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newHeadline.trim() || !newImageUrl.trim()) return;
        addSlide({
            headline: newHeadline.trim(),
            caption: newCaption.trim(),
            imageUrl: newImageUrl.trim(),
            alt: newHeadline.trim(),
            ctaLabel: newCtaLabel.trim() || "Learn More",
            ctaTo: newCtaTo.trim() || "/services",
        });
        setNewHeadline("");
        setNewCaption("");
        setNewImageUrl("");
        notifySaved("New hero slider slide added.");
    };

    const handleAddMedia = (e: React.FormEvent) => {
        e.preventDefault();
        setMediaError("");
        if (!mediaUrl.trim()) {
            setMediaError("Please enter a valid URL.");
            return;
        }

        if (mediaType === "youtube") {
            const ytId = extractYouTubeId(mediaUrl);
            if (!ytId) {
                setMediaError("Enter a valid YouTube link or 11-character video ID.");
                return;
            }
            addMediaBlock({
                type: "youtube",
                title: mediaTitle.trim() || "Featured Video",
                url: mediaUrl.trim(),
                youtubeId: ytId,
            });
        } else {
            addMediaBlock({
                type: "image",
                title: mediaTitle.trim() || "Featured Image",
                url: mediaUrl.trim(),
            });
        }

        setMediaTitle("");
        setMediaUrl("");
        notifySaved("Media block added to homepage.");
    };

    const handleSaveContact = (e: React.FormEvent) => {
        e.preventDefault();
        const lines = addressLinesText
            .split(/\n/)
            .map((line) => line.trim())
            .filter(Boolean);

        updateContactInfo({
            companyName: companyName.trim(),
            addressLines: lines,
            phone: phone.trim(),
            fax: fax.trim(),
            email: email.trim(),
            copyright: copyright.trim(),
        });
        notifySaved("Contact details updated across Footer and Contact page.");
    };

    if (!isContentAuthed) {
        return (
            <div className="dashboard-login min-h-screen bg-slate-950 text-white flex flex-col justify-between px-4 py-8">
                <div className="max-w-7xl w-full mx-auto flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                        /dashboard • Site Content Access Only
                    </span>
                    <Link
                        to="/"
                        className="text-xs font-semibold text-slate-300 hover:text-sky-400 transition"
                    >
                        ← Back to Website
                    </Link>
                </div>

                <form
                    onSubmit={handleContentLogin}
                    className="w-full max-w-md mx-auto my-auto rounded-2xl bg-slate-900 border border-slate-800 p-7 shadow-2xl space-y-4"
                >
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                            PrimaSoft Content Manager
                        </p>
                        <h1 className="text-xl font-bold text-white mt-1">
                            Content Admin LogIn
                        </h1>
                        <p className="text-xs text-slate-400 mt-1">
                            Sign in to update static text, pages, footer menus, catalog items,
                            images, videos, and site widgets.
                        </p>
                        <p className="text-xs text-slate-400 mt-2">
                            Preview access only: credentials are not verified. Changes are stored in this browser, not published to a server.
                        </p>
                    </div>

                    {authError && (
                        <div className="rounded-lg border border-rose-500/40 bg-rose-950/60 px-3 py-2 text-xs text-rose-200">
                            {authError}
                        </div>
                    )}

                    <input
                        type="text"
                        placeholder="Enter Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-sky-500 focus:outline-none"
                    />

                    <input
                        type="password"
                        placeholder="Enter Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-sky-500 focus:outline-none"
                    />

                    <button
                        type="submit"
                        className="w-full rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-semibold py-2.5 transition cursor-pointer"
                    >
                        LogIn to Content Dashboard
                    </button>
                </form>

                <p className="text-center text-xs text-slate-500">
                    Scoped strictly to website content &amp; media management
                </p>
            </div>
        );
    }

    return (
        <div className="content-dashboard min-h-screen bg-slate-50 text-slate-900">
            <header className="bg-slate-900 text-white border-b border-slate-800 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                        /dashboard • Content Editor
                    </span>
                    <h1 className="text-lg font-bold">PrimaSoft Site Content Manager</h1>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                    <button
                        type="button"
                        onClick={() => {
                            resetToDefaults();
                            setWelcomeHeading(WELCOME_SECTION.heading);
                            setParaOne(WELCOME_SECTION.paragraphs[0] ?? "");
                            setParaTwo(WELCOME_SECTION.paragraphs[1] ?? "");
                            setMarqueeMessage(HERO_MARQUEE_MESSAGE);
                            setMarqueeError("");
                            notifySaved("Reset all pages, footer menus, and media to defaults.");
                        }}
                        className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-700 cursor-pointer"
                    >
                        Reset Defaults
                    </button>
                    <Link
                        to="/"
                        className="rounded-lg border border-sky-500/40 bg-sky-950/60 px-3 py-1.5 text-xs font-semibold text-sky-300 hover:bg-sky-900/60"
                    >
                        View Public Site
                    </Link>
                    <button
                        type="button"
                        onClick={handleContentLogout}
                        className="rounded-lg bg-cyan-600 hover:bg-cyan-500 px-3.5 py-1.5 text-xs font-semibold text-white cursor-pointer"
                    >
                        Log Out
                    </button>
                </div>
            </header>

            <main className="max-w-7xl mx-auto p-6 space-y-6">
                <p className="dashboard-storage-note">
                    Preview mode: changes are saved only in this browser and are not published to other devices.
                </p>
                {storageError && (
                    <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
                        {storageError}
                    </div>
                )}
                {savedBanner && !storageError && (
                    <div role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
                        {savedBanner}
                    </div>
                )}

                {/* Section Switcher */}
                <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4">
                    {(
                        [
                            { id: "welcome", label: "Home Welcome" },
                            { id: "editorial", label: "About & Careers" },
                            { id: "catalog", label: "Services / Solutions / Industries" },
                            { id: "footer", label: "Footer Menus & Pages" },
                            { id: "slider", label: `Hero Slider & Marquee (${content.slides.length})` },
                            {
                                id: "media",
                                label: `Images & YouTube (${content.mediaBlocks.length})`,
                            },
                            { id: "contact", label: "Contact Info" },
                            { id: "widgets", label: "Widget Toggles" },
                        ] as const
                    ).map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-4 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${activeTab === tab.id
                                ? "bg-slate-900 text-white"
                                : "bg-white text-slate-700 border border-slate-200 hover:border-slate-300"
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* TAB 1: HOME WELCOME */}
                {activeTab === "welcome" && (
                    <form
                        onSubmit={handleSaveWelcome}
                        className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4 shadow-2xs"
                    >
                        <h2 className="text-base font-bold text-slate-900">
                            Homepage Welcome Section Text
                        </h2>

                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">
                                Section Heading
                            </label>
                            <input
                                type="text"
                                value={welcomeHeading}
                                onChange={(e) => setWelcomeHeading(e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">
                                Paragraph 1
                            </label>
                            <textarea
                                rows={4}
                                value={paraOne}
                                onChange={(e) => setParaOne(e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">
                                Paragraph 2
                            </label>
                            <textarea
                                rows={4}
                                value={paraTwo}
                                onChange={(e) => setParaTwo(e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                        </div>

                        <button
                            type="submit"
                            className="rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold px-5 py-2.5 cursor-pointer"
                        >
                            Save Homepage Welcome
                        </button>
                    </form>
                )}

                {/* TAB 2: ABOUT & CAREERS PAGES */}
                {activeTab === "editorial" && (
                    <form
                        onSubmit={handleSaveEditorial}
                        className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4 shadow-2xs"
                    >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <h2 className="text-base font-bold text-slate-900">
                                Edit About Us &amp; Careers Pages
                            </h2>
                            <Link
                                to={selectedPageKey}
                                className="text-xs font-semibold text-sky-700 hover:underline"
                            >
                                Open {selectedPageKey} →
                            </Link>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">
                                Select Page Route
                            </label>
                            <select
                                value={selectedPageKey}
                                onChange={(e) => setSelectedPageKey(e.target.value)}
                                className="w-full md:w-96 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                            >
                                {editorialKeys.map((route) => (
                                    <option key={route} value={route}>
                                        {content.editorialPages[route].title} ({route})
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">
                                    Page Title
                                </label>
                                <input
                                    type="text"
                                    value={pageTitle}
                                    onChange={(e) => setPageTitle(e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">
                                    Page Subtitle
                                </label>
                                <input
                                    type="text"
                                    value={pageSubtitle}
                                    onChange={(e) => setPageSubtitle(e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">
                                Primary Section Heading
                            </label>
                            <input
                                type="text"
                                value={sectionHeading}
                                onChange={(e) => setSectionHeading(e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">
                                Primary Section Paragraphs (one paragraph per line or blank line)
                            </label>
                            <textarea
                                rows={6}
                                value={sectionParagraphs}
                                onChange={(e) => setSectionParagraphs(e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                        </div>

                        <button
                            type="submit"
                            className="rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold px-5 py-2.5 cursor-pointer"
                        >
                            Save Page Changes
                        </button>
                    </form>
                )}

                {/* TAB 3: SERVICES / SOLUTIONS / INDUSTRIES */}
                {activeTab === "catalog" && (
                    <form
                        onSubmit={handleSaveCatalog}
                        className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4 shadow-2xs"
                    >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <h2 className="text-base font-bold text-slate-900">
                                Edit Services, Solutions &amp; Industries
                            </h2>
                            {currentCatalogItem && (
                                <Link
                                    to={`/${currentCatalogItem.category}/${currentCatalogItem.slug}`}
                                    className="text-xs font-semibold text-sky-700 hover:underline"
                                >
                                    Open /{currentCatalogItem.category}/
                                    {currentCatalogItem.slug} →
                                </Link>
                            )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">
                                    Category
                                </label>
                                <select
                                    value={selectedCategory}
                                    onChange={(e) =>
                                        setSelectedCategory(e.target.value as CatalogCategory)
                                    }
                                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm capitalize"
                                >
                                    <option value="services">Services</option>
                                    <option value="solutions">Solutions</option>
                                    <option value="industries">Industries</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">
                                    Item
                                </label>
                                <select
                                    value={selectedSlug}
                                    onChange={(e) => setSelectedSlug(e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                                >
                                    {categoryItems.map((item) => (
                                        <option key={item.slug} value={item.slug}>
                                            {item.title}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">
                                Display Title
                            </label>
                            <input
                                type="text"
                                value={catalogTitle}
                                onChange={(e) => setCatalogTitle(e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">
                                Card Summary
                            </label>
                            <textarea
                                rows={2}
                                value={catalogSummary}
                                onChange={(e) => setCatalogSummary(e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">
                                Detail Page Overview
                            </label>
                            <textarea
                                rows={5}
                                value={catalogOverview}
                                onChange={(e) => setCatalogOverview(e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                        </div>

                        <button
                            type="submit"
                            className="rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold px-5 py-2.5 cursor-pointer"
                        >
                            Save Catalog Item
                        </button>
                    </form>
                )}

                {/* TAB 4: FOOTER MENUS & FOOTER PAGES */}
                {activeTab === "footer" && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                        {/* Left Column: Footer Menu Groups & Links */}
                        <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-6 space-y-5 shadow-2xs">
                            <div>
                                <h2 className="text-base font-bold text-slate-900">
                                    Footer Menu Columns &amp; Links
                                </h2>
                                <p className="text-xs text-slate-500 mt-0.5">
                                    Rename footer link labels, update paths, or add/remove links.
                                </p>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">
                                    Footer Menu Column
                                </label>
                                <select
                                    value={selectedFooterGroupId}
                                    onChange={(e) => setSelectedFooterGroupId(e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                                >
                                    {content.footerMenus.map((g) => (
                                        <option key={g.id} value={g.id}>
                                            {g.heading} ({g.links.length} links)
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {selectedFooterGroup && (
                                <>
                                    <div>
                                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                                            Column Heading
                                        </label>
                                        <input
                                            type="text"
                                            value={selectedFooterGroup.heading}
                                            onChange={(e) =>
                                                updateFooterGroupHeading(
                                                    selectedFooterGroup.id,
                                                    e.target.value
                                                )
                                            }
                                            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold"
                                        />
                                    </div>

                                    <div className="space-y-3">
                                        <p className="text-xs font-semibold text-slate-700">
                                            Links in “{selectedFooterGroup.heading}”
                                        </p>
                                        {selectedFooterGroup.links.map((link) => (
                                            <div
                                                key={link.id}
                                                className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-2"
                                            >
                                                <div className="grid grid-cols-2 gap-2">
                                                    <input
                                                        type="text"
                                                        value={link.label}
                                                        onChange={(e) =>
                                                            updateFooterLink(
                                                                selectedFooterGroup.id,
                                                                link.id,
                                                                { label: e.target.value }
                                                            )
                                                        }
                                                        placeholder="Link Label"
                                                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold"
                                                    />
                                                    <input
                                                        type="text"
                                                        value={link.to}
                                                        onChange={(e) =>
                                                            updateFooterLink(
                                                                selectedFooterGroup.id,
                                                                link.id,
                                                                { to: e.target.value }
                                                            )
                                                        }
                                                        placeholder="/route-path"
                                                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-600"
                                                    />
                                                </div>

                                                <div className="flex items-center justify-between text-xs">
                                                    {editableRouteOptions.some(
                                                        (option) => option.route === link.to &&
                                                            (option.kind !== "footer" || Boolean(content.footerPages[link.to]))
                                                    ) ? (
                                                        <button
                                                            type="button"
                                                            onClick={() => setSelectedFooterPageKey(link.to)}
                                                            className="font-semibold text-sky-700 hover:underline cursor-pointer"
                                                        >
                                                            Edit Page Content →
                                                        </button>
                                                    ) : (
                                                        <span className="text-slate-400">
                                                            Uses main/editorial route
                                                        </span>
                                                    )}

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            removeFooterLink(selectedFooterGroup.id, link.id)
                                                        }
                                                        className="text-rose-600 hover:underline cursor-pointer"
                                                    >
                                                        Remove
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <form
                                        onSubmit={handleAddFooterLink}
                                        className="pt-3 border-t border-slate-200 space-y-2.5"
                                    >
                                        <p className="text-xs font-semibold text-slate-800">
                                            + Add Link to {selectedFooterGroup.heading}
                                        </p>
                                        <div className="grid grid-cols-2 gap-2">
                                            <input
                                                type="text"
                                                placeholder="Label (e.g. Site Map)"
                                                value={newFooterLabel}
                                                onChange={(e) => setNewFooterLabel(e.target.value)}
                                                className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                                            />
                                            <input
                                                type="text"
                                                placeholder="Route (e.g. /sitemap)"
                                                value={newFooterRoute}
                                                onChange={(e) => setNewFooterRoute(e.target.value)}
                                                className="rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
                                            />
                                        </div>
                                        <button
                                            type="submit"
                                            className="rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-3.5 py-2 cursor-pointer"
                                        >
                                            Add Footer Link
                                        </button>
                                    </form>
                                </>
                            )}
                        </div>

                        {/* Right Column: Footer Destination Page Content Editor */}
                        <form
                            onSubmit={handleSaveFooterPage}
                            className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 space-y-4 shadow-2xs"
                        >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div>
                                    <h2 className="text-base font-bold text-slate-900">
                                        Footer Page Text &amp; Content
                                    </h2>
                                    <p className="text-xs text-slate-500 mt-0.5">
                                        Edit the content shown when a visitor clicks a footer link.
                                    </p>
                                </div>
                                {activeRouteMeta && (
                                    <Link
                                        to={selectedFooterPageKey}
                                        className="text-xs font-semibold text-sky-700 hover:underline"
                                    >
                                        Open {selectedFooterPageKey} →
                                    </Link>
                                )}
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">
                                    Select Footer Page
                                </label>
                                <select
                                    value={selectedFooterPageKey}
                                    onChange={(e) => setSelectedFooterPageKey(e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
                                >
                                    {editableRouteOptions.map((opt) => (
                                        <option key={opt.route} value={opt.route}>
                                            {opt.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                                        Page Title
                                    </label>
                                    <input
                                        type="text"
                                        value={fpTitle}
                                        onChange={(e) => setFpTitle(e.target.value)}
                                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                                        {activeRouteMeta?.kind === "catalog" ? "Card Summary" : "Page Subtitle"}
                                    </label>
                                    <input
                                        type="text"
                                        value={fpSubtitle}
                                        onChange={(e) => setFpSubtitle(e.target.value)}
                                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                    />
                                </div>
                            </div>

                            {activeRouteMeta?.kind !== "catalog" && <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">
                                    Section Heading
                                </label>
                                <input
                                    type="text"
                                    value={fpSectionHeading}
                                    onChange={(e) => setFpSectionHeading(e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>}

                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">
                                    {activeRouteMeta?.kind === "catalog" ? "Detail Page Overview" : "Section Paragraphs (one paragraph per line)"}
                                </label>
                                <textarea
                                    rows={5}
                                    value={fpParagraphs}
                                    onChange={(e) => setFpParagraphs(e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">
                                    {activeRouteMeta?.kind === "catalog" ? "Key Focus Areas (one per line)" : "Optional Bullet Points (one bullet per line)"}
                                </label>
                                <textarea
                                    rows={3}
                                    value={fpBullets}
                                    onChange={(e) => setFpBullets(e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>

                            <button
                                type="submit"
                                className="rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold px-5 py-2.5 cursor-pointer"
                            >
                                Save Footer Page Content
                            </button>
                        </form>
                    </div>
                )}

                {/* TAB 5: HERO SLIDER */}
                {activeTab === "slider" && (
                    <div className="space-y-6">
                        <form
                            onSubmit={handleSaveMarquee}
                            className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4 shadow-2xs"
                        >
                            <h2 className="text-base font-bold text-slate-900">
                                Homepage Scrolling Message
                            </h2>
                            <div>
                                <label htmlFor="marquee-message" className="block text-xs font-semibold text-slate-700 mb-1">
                                    Message
                                </label>
                                <input
                                    id="marquee-message"
                                    type="text"
                                    value={marqueeMessage}
                                    onChange={(e) => {
                                        setMarqueeMessage(e.target.value);
                                        setMarqueeError("");
                                    }}
                                    aria-invalid={Boolean(marqueeError)}
                                    aria-describedby={marqueeError ? "marquee-error" : undefined}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>
                            {marqueeError && (
                                <p id="marquee-error" role="alert" className="text-xs text-rose-700">
                                    {marqueeError}
                                </p>
                            )}
                            <button
                                type="submit"
                                className="rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold px-5 py-2.5 cursor-pointer"
                            >
                                Save Scrolling Message
                            </button>
                        </form>

                        <form
                            onSubmit={handleCreateSlide}
                            className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4 shadow-2xs"
                        >
                            <h2 className="text-base font-bold text-slate-900">
                                Add New Hero Slide
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <input
                                    type="text"
                                    placeholder="Slide Headline"
                                    value={newHeadline}
                                    onChange={(e) => setNewHeadline(e.target.value)}
                                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                                <input
                                    type="url"
                                    placeholder="Slide Image URL (https://...)"
                                    value={newImageUrl}
                                    onChange={(e) => setNewImageUrl(e.target.value)}
                                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                                <input
                                    type="text"
                                    placeholder="Caption / Subtitle"
                                    value={newCaption}
                                    onChange={(e) => setNewCaption(e.target.value)}
                                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                                <div className="grid grid-cols-2 gap-2">
                                    <input
                                        type="text"
                                        placeholder="Button Label"
                                        value={newCtaLabel}
                                        onChange={(e) => setNewCtaLabel(e.target.value)}
                                        className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Target Route (e.g. /services)"
                                        value={newCtaTo}
                                        onChange={(e) => setNewCtaTo(e.target.value)}
                                        className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                    />
                                </div>
                            </div>
                            <button
                                type="submit"
                                className="rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-4 py-2 cursor-pointer"
                            >
                                + Add Slide
                            </button>
                        </form>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            {content.slides.map((slide) => (
                                <div
                                    key={slide.id}
                                    className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3"
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-bold text-sky-700">
                                            Slide {slide.badge}
                                        </span>
                                        {content.slides.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => removeSlide(slide.id)}
                                                className="text-xs text-rose-600 hover:underline cursor-pointer"
                                            >
                                                Remove Slide
                                            </button>
                                        )}
                                    </div>
                                    <img
                                        src={slide.imageUrl}
                                        alt={slide.alt}
                                        className="h-36 w-full object-cover rounded-xl border border-slate-100"
                                    />
                                    <input
                                        type="text"
                                        value={slide.headline}
                                        onChange={(e) =>
                                            updateSlide(slide.id, { headline: e.target.value })
                                        }
                                        className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold"
                                    />
                                    <input
                                        type="url"
                                        value={slide.imageUrl}
                                        onChange={(e) =>
                                            updateSlide(slide.id, { imageUrl: e.target.value })
                                        }
                                        className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-xs text-slate-600"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* TAB 6: IMAGE & YOUTUBE BLOCKS */}
                {activeTab === "media" && (
                    <div className="space-y-6">
                        <form
                            onSubmit={handleAddMedia}
                            className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4 shadow-2xs"
                        >
                            <div className="flex items-center justify-between">
                                <h2 className="text-base font-bold text-slate-900">
                                    Add Image or YouTube Video Block
                                </h2>
                                <div className="flex gap-2">
                                    {(["image", "youtube"] as const).map((t) => (
                                        <button
                                            key={t}
                                            type="button"
                                            onClick={() => {
                                                setMediaType(t);
                                                setMediaError("");
                                            }}
                                            className={`px-3 py-1 rounded-full text-xs font-semibold capitalize border cursor-pointer ${mediaType === t
                                                ? "bg-slate-900 text-white border-slate-900"
                                                : "bg-white text-slate-700 border-slate-300"
                                                }`}
                                        >
                                            {t === "youtube" ? "YouTube Video" : "Image"}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {mediaError && (
                                <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
                                    {mediaError}
                                </p>
                            )}

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <input
                                    type="text"
                                    placeholder="Block Title (optional)"
                                    value={mediaTitle}
                                    onChange={(e) => setMediaTitle(e.target.value)}
                                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                                <input
                                    type="text"
                                    placeholder={
                                        mediaType === "youtube"
                                            ? "YouTube URL or 11-character Video ID"
                                            : "Image URL (https://...)"
                                    }
                                    value={mediaUrl}
                                    onChange={(e) => setMediaUrl(e.target.value)}
                                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>

                            <button
                                type="submit"
                                className="rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold px-4 py-2 cursor-pointer"
                            >
                                + Publish Media Block
                            </button>
                        </form>

                        {content.mediaBlocks.length > 0 && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                {content.mediaBlocks.map((m) => (
                                    <div
                                        key={m.id}
                                        className="rounded-2xl bg-white border border-slate-200 p-5 space-y-2"
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs font-bold uppercase text-sky-700">
                                                {m.type}
                                            </span>
                                            <button
                                                type="button"
                                                onClick={() => removeMediaBlock(m.id)}
                                                className="text-xs text-rose-600 hover:underline cursor-pointer"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                        <p className="font-semibold text-sm text-slate-900">
                                            {m.title}
                                        </p>
                                        <p className="text-xs text-slate-500 truncate">{m.url}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {/* TAB 7: CONTACT INFO */}
                {activeTab === "contact" && (
                    <form
                        onSubmit={handleSaveContact}
                        className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4 shadow-2xs"
                    >
                        <h2 className="text-base font-bold text-slate-900">
                            Company Contact &amp; Office Address
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input
                                type="text"
                                placeholder="Company Name"
                                value={companyName}
                                onChange={(e) => setCompanyName(e.target.value)}
                                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                            <input
                                type="text"
                                placeholder="Phone"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                            <input
                                type="text"
                                placeholder="Fax"
                                value={fax}
                                onChange={(e) => setFax(e.target.value)}
                                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                            <input
                                type="email"
                                placeholder="Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                            <div className="md:col-span-2">
                                <label className="block text-xs font-semibold text-slate-700 mb-1">
                                    Address Lines (one line per row)
                                </label>
                                <textarea
                                    rows={4}
                                    value={addressLinesText}
                                    onChange={(e) => setAddressLinesText(e.target.value)}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                />
                            </div>
                            <input
                                type="text"
                                placeholder="Copyright Notice"
                                value={copyright}
                                onChange={(e) => setCopyright(e.target.value)}
                                className="rounded-lg border border-slate-300 px-3 py-2 text-sm md:col-span-2"
                            />
                        </div>
                        <button
                            type="submit"
                            className="rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold px-5 py-2.5 cursor-pointer"
                        >
                            Save Contact Details
                        </button>
                    </form>
                )}

                {/* TAB 8: WIDGET TOGGLES */}
                {activeTab === "widgets" && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {(
                            [
                                {
                                    key: "testimonialsEnabled",
                                    title: "Testimonials Section",
                                    desc: "Show or hide the 6 client & consultant testimonials on the homepage.",
                                },
                                {
                                    key: "newsEnabled",
                                    title: "Update News Widget",
                                    desc: "Reserved for company announcements; no news section is currently available.",
                                },
                                {
                                    key: "eventsEnabled",
                                    title: "Events Widget",
                                    desc: "Reserved for upcoming events; no events section is currently available.",
                                },
                            ] as const
                        ).map((w) => {
                            const enabled = content.widgets[w.key];
                            return (
                                <div
                                    key={w.key}
                                    className="rounded-2xl bg-white border border-slate-200 p-5 flex flex-col justify-between gap-4"
                                >
                                    <div>
                                        <h3 className="font-bold text-slate-900 text-sm">
                                            {w.title}
                                        </h3>
                                        <p className="text-xs text-slate-600 mt-1">{w.desc}</p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            toggleWidget(w.key);
                                            notifySaved(`${w.title} visibility updated.`);
                                        }}
                                        className={`w-fit px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${enabled
                                            ? "bg-emerald-600 text-white"
                                            : "bg-slate-200 text-slate-700"
                                            }`}
                                    >
                                        {w.key === "testimonialsEnabled"
                                            ? enabled ? "Visible on Site" : "Hidden"
                                            : enabled ? "Enabled (not displayed)" : "Disabled"}
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                )}
            </main>
        </div>
    );
};