import React, { createContext, useContext, useEffect, useState } from "react";
import {
    CONTACT_INFO,
    HERO_MARQUEE_MESSAGE,
    HERO_SLIDES,
    TESTIMONIALS_LIST,
    WELCOME_SECTION,
} from "../data/homeData";
import { CATALOG_ENTRIES, LEGACY_CATALOG_ROUTES } from "../data/catalogData";
import { EDITORIAL_PAGES } from "../data/pagesData";
import type {
    CatalogEntry,
    ContactInfo,
    PageRecord,
    SliderSlide,
    TestimonialEntry,
} from "../types/site";

export interface MediaBlock {
    id: string;
    type: "image" | "youtube";
    title: string;
    url: string;
    youtubeId?: string;
}

export interface SiteWidgetsState {
    testimonialsEnabled: boolean;
    newsEnabled: boolean;
    eventsEnabled: boolean;
}
export interface SocialLinks {
    facebook: string;
    twitter: string;
    linkedin: string;
}
export interface FooterMenuLink {
    id: string;
    label: string;
    to: string;
}

export interface FooterMenuGroup {
    id: string;
    heading: string;
    links: FooterMenuLink[];
}

export interface SiteContentState {
    welcome: {
        heading: string;
        paragraphs: string[];
        ctaLabel: string;
        ctaTo: string;
    };
    slides: SliderSlide[];
    marqueeMessage: string;
    mediaBlocks: MediaBlock[];
    widgets: SiteWidgetsState;
    testimonials: TestimonialEntry[];
    editorialPages: Record<string, PageRecord>;
    catalogEntries: CatalogEntry[];
    contactInfo: ContactInfo;
    footerMenus: FooterMenuGroup[];
    footerPages: Record<string, PageRecord>;
}

interface SiteContentContextValue {
    content: SiteContentState;
    storageError: string | null;
    updateWelcome: (heading: string, paragraphs: string[]) => void;
    updateMarqueeMessage: (message: string) => void;
    updateSlide: (id: string, updated: Partial<SliderSlide>) => void;
    addSlide: (slide: Omit<SliderSlide, "id" | "badge">) => void;
    removeSlide: (id: string) => void;
    addMediaBlock: (block: Omit<MediaBlock, "id">) => void;
    removeMediaBlock: (id: string) => void;
    toggleWidget: (key: keyof SiteWidgetsState) => void;
    updateEditorialPage: (routeKey: string, updated: Partial<PageRecord>) => void;
    updateCatalogEntry: (slug: string, updated: Partial<CatalogEntry>) => void;
    updateContactInfo: (updated: Partial<ContactInfo>) => void;
    updateFooterGroupHeading: (groupId: string, heading: string) => void;
    addFooterLink: (groupId: string, link: Omit<FooterMenuLink, "id">) => void;
    updateFooterLink: (
        groupId: string,
        linkId: string,
        updated: Partial<FooterMenuLink>
    ) => void;
    removeFooterLink: (groupId: string, linkId: string) => void;
    updateFooterPage: (routeKey: string, updated: Partial<PageRecord>) => void;
    resetToDefaults: () => void;
}

const CONTENT_STORAGE_KEY = "primasoft_live_site_content_v3";

const DEFAULT_FOOTER_MENUS: FooterMenuGroup[] = [
    {
        id: "footer-services",
        heading: "SERVICES",
        links: [
            { id: "fs-1", label: "App Development", to: "/services/application-development" },
            { id: "fs-2", label: "Intelligence", to: "/services/business-intelligence" },
            { id: "fs-3", label: "Prod Development", to: "/services/product-development" },
            { id: "fs-4", label: "Corp Training", to: "/services/corporate-training" },
            { id: "fs-5", label: "Testing Services", to: "/services/testing-services" },
            { id: "fs-6", label: "Consulting", to: "/services/consulting" },
            { id: "fs-7", label: "Data Warehousing", to: "/services/data-warehousing" },
            { id: "fs-8", label: "Staffing", to: "/services/staffing" },
            { id: "fs-9", label: "Mobile Services", to: "/services/mobile-services" },
        ],
    },
    {
        id: "footer-solutions",
        heading: "SOLUTIONS",
        links: [
            { id: "fsol-1", label: "ERP Solutions", to: "/solutions/erp-solutions" },
            { id: "fsol-2", label: "Microsoft Practice", to: "/solutions/microsoft-practice" },
            { id: "fsol-3", label: "Cloud Solutions", to: "/solutions/cloud-solutions" },
            { id: "fsol-4", label: "Portals", to: "/solutions/portals-and-collaboration" },
            { id: "fsol-5", label: "Big Data", to: "/solutions/big-data-hadoop" },
            { id: "fsol-6", label: "CMS", to: "/solutions/content-management" },
            { id: "fsol-7", label: "V C Management", to: "/solutions/value-chain-management" },
            { id: "fsol-8", label: "CRM", to: "/solutions/customer-relationship-management" },
        ],
    },
    {
        id: "footer-industries",
        heading: "INDUSTRIES",
        links: [
            { id: "find-1", label: "Banking & Financial", to: "/industries/banking-financial-services" },
            { id: "find-2", label: "Services", to: "/industries/banking-financial-services" },
            { id: "find-3", label: "Health Care", to: "/industries/health-care" },
            { id: "find-4", label: "Insurance", to: "/industries/insurance" },
            { id: "find-5", label: "Media", to: "/industries/media" },
            { id: "find-6", label: "Pharmaceutical", to: "/industries/pharmaceutical-life-sciences" },
            { id: "find-7", label: "Retail", to: "/industries/retail" },
            { id: "find-8", label: "Technology", to: "/industries/technology" },
            { id: "find-9", label: "Public Sector", to: "/industries/public-sector" },
            { id: "find-10", label: "Manufacturing", to: "/industries/manufacturing" },
            { id: "find-11", label: "Government", to: "/industries/government" },
            { id: "find-12", label: "Telecom", to: "/industries/telecom" },
        ],
    },
];
const DEFAULT_FOOTER_PAGES: Record<string, PageRecord> = {
    "/privacy-policy": {
        slug: "privacy-policy",
        title: "Privacy Policy",
        subtitle: "How PrimaSoft Inc collects, uses, and safeguards visitor and applicant information.",
        menuGroup: "About Us",
        sections: [
            {
                heading: "Information Collection & Use",
                paragraphs: [
                    "PRIMASOFT Inc respects your privacy and is committed to protecting personal information submitted through our website, career portals, and client inquiry forms.",
                    "Information shared with PRIMASOFT Inc is used solely to respond to business inquiries, evaluate employment applications, and deliver consulting and staffing services.",
                ],
                bullets: [
                    "We do not sell or rent personal contact details to third parties.",
                    "Resume and candidate submissions are handled confidentially by our recruiting team.",
                ],
            },
        ],
    },
    "/terms-of-use": {
        slug: "terms-of-use",
        title: "Terms of Use",
        subtitle: "Terms governing access to primasoftus.com and its published materials.",
        menuGroup: "About Us",
        sections: [
            {
                heading: "Website Content & Intellectual Property",
                paragraphs: [
                    "All text, service descriptions, trademarks, and materials published on primasoftus.com are the property of PRIMASOFT Inc unless otherwise noted.",
                    "Visitors may view and download materials strictly for informational and non-commercial evaluation purposes.",
                ],
            },
        ],
    },
    "/equal-opportunity": {
        slug: "equal-opportunity",
        title: "Equal Opportunity Employer",
        subtitle: "Commitment to fair employment and workplace inclusion at PrimaSoft Inc.",
        menuGroup: "Careers",
        sections: [
            {
                heading: "Non-Discrimination Policy",
                paragraphs: [
                    "PRIMASOFT Inc is an Equal Opportunity Employer. Employment decisions are based on merit, qualifications, and business needs without regard to race, color, religion, gender, national origin, age, disability, or veteran status.",
                ],
            },
        ],
    },
};

const DEFAULT_CONTENT: SiteContentState = {
    welcome: { ...WELCOME_SECTION },
    slides: HERO_SLIDES,
    marqueeMessage: HERO_MARQUEE_MESSAGE,
    mediaBlocks: [],
    widgets: {
        testimonialsEnabled: true,
        newsEnabled: true,
        eventsEnabled: false,
    },
    testimonials: TESTIMONIALS_LIST,
    editorialPages: EDITORIAL_PAGES,
    catalogEntries: CATALOG_ENTRIES,
    contactInfo: CONTACT_INFO,
    footerMenus: DEFAULT_FOOTER_MENUS,
    footerPages: DEFAULT_FOOTER_PAGES,
};

const SiteContentContext = createContext<SiteContentContextValue | undefined>(
    undefined
);

function normalizeRoutePath(rawTo: string): string {
    const trimmed = rawTo.trim();
    if (!trimmed) return "/";
    return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}

function loadInitialContent(): { content: SiteContentState; error: string | null } {
    try {
        const saved = window.localStorage.getItem(CONTENT_STORAGE_KEY);
        if (!saved) return { content: DEFAULT_CONTENT, error: null };
        const parsed = JSON.parse(saved) as Partial<SiteContentState>;
        return {
            content: {
                ...DEFAULT_CONTENT,
                ...parsed,
                editorialPages: {
                    ...DEFAULT_CONTENT.editorialPages,
                    ...(parsed.editorialPages ?? {}),
                },
                catalogEntries:
                    parsed.catalogEntries && parsed.catalogEntries.length > 0
                        ? parsed.catalogEntries
                        : DEFAULT_CONTENT.catalogEntries,
                contactInfo: {
                    ...DEFAULT_CONTENT.contactInfo,
                    ...(parsed.contactInfo ?? {}),
                },
                footerMenus:
                    parsed.footerMenus && parsed.footerMenus.length > 0
                        ? parsed.footerMenus
                        : DEFAULT_CONTENT.footerMenus,
                footerPages: {
                    ...DEFAULT_CONTENT.footerPages,
                    ...(parsed.footerPages ?? {}),
                },
            },
            error: null,
        };
    } catch {
        return {
            content: DEFAULT_CONTENT,
            error: "Saved content could not be read. Changes will not be saved until storage is accessible or you reset to defaults.",
        };
    }
}

export const SiteContentProvider: React.FC<{ children: React.ReactNode }> = ({
    children,
}) => {
    const [initialContent] = useState(loadInitialContent);
    const [content, setContent] = useState<SiteContentState>(initialContent.content);
    const [storageError, setStorageError] = useState<string | null>(initialContent.error);
    const [canPersist, setCanPersist] = useState(!initialContent.error);

    useEffect(() => {
        if (!canPersist) return;
        try {
            window.localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(content));
            // Report the result of synchronizing with browser storage.
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setStorageError(null);
        } catch {
            setStorageError("Changes could not be saved in this browser. Check storage permissions or available space.");
        }
    }, [content, canPersist]);

    const updateWelcome = (heading: string, paragraphs: string[]) => {
        setContent((prev) => ({
            ...prev,
            welcome: {
                ...prev.welcome,
                heading,
                paragraphs,
            },
        }));
    };

    const updateSlide = (id: string, updated: Partial<SliderSlide>) => {
        setContent((prev) => ({
            ...prev,
            slides: prev.slides.map((s) => (s.id === id ? { ...s, ...updated } : s)),
        }));
    };

    const updateMarqueeMessage = (message: string) => {
        setContent((prev) => ({ ...prev, marqueeMessage: message }));
    };

    const addSlide = (slide: Omit<SliderSlide, "id" | "badge">) => {
        setContent((prev) => {
            const nextCount = prev.slides.length + 1;
            const reindexed = prev.slides.map((s, idx) => ({
                ...s,
                badge: `${String(idx + 1).padStart(2, "0")} / ${String(
                    nextCount
                ).padStart(2, "0")}`,
            }));
            const created: SliderSlide = {
                ...slide,
                id: `slide-${Date.now()}`,
                badge: `${String(nextCount).padStart(2, "0")} / ${String(
                    nextCount
                ).padStart(2, "0")}`,
            };
            return {
                ...prev,
                slides: [...reindexed, created],
            };
        });
    };

    const removeSlide = (id: string) => {
        setContent((prev) => {
            const filtered = prev.slides.filter((s) => s.id !== id);
            const total = filtered.length;
            return {
                ...prev,
                slides: filtered.map((s, idx) => ({
                    ...s,
                    badge: `${String(idx + 1).padStart(2, "0")} / ${String(
                        total
                    ).padStart(2, "0")}`,
                })),
            };
        });
    };

    const addMediaBlock = (block: Omit<MediaBlock, "id">) => {
        setContent((prev) => ({
            ...prev,
            mediaBlocks: [
                ...prev.mediaBlocks,
                { ...block, id: `media-${Date.now()}` },
            ],
        }));
    };

    const removeMediaBlock = (id: string) => {
        setContent((prev) => ({
            ...prev,
            mediaBlocks: prev.mediaBlocks.filter((m) => m.id !== id),
        }));
    };

    const toggleWidget = (key: keyof SiteWidgetsState) => {
        setContent((prev) => ({
            ...prev,
            widgets: {
                ...prev.widgets,
                [key]: !prev.widgets[key],
            },
        }));
    };

    const updateEditorialPage = (
        routeKey: string,
        updated: Partial<PageRecord>
    ) => {
        setContent((prev) => {
            const existing = prev.editorialPages[routeKey];
            if (!existing) return prev;
            return {
                ...prev,
                editorialPages: {
                    ...prev.editorialPages,
                    [routeKey]: {
                        ...existing,
                        ...updated,
                    },
                },
            };
        });
    };

    const updateCatalogEntry = (
        slug: string,
        updated: Partial<CatalogEntry>
    ) => {
        setContent((prev) => ({
            ...prev,
            catalogEntries: prev.catalogEntries.map((entry) =>
                entry.slug === slug ? { ...entry, ...updated } : entry
            ),
        }));
    };

    const updateContactInfo = (updated: Partial<ContactInfo>) => {
        setContent((prev) => ({
            ...prev,
            contactInfo: {
                ...prev.contactInfo,
                ...updated,
            },
        }));
    };

    const updateFooterGroupHeading = (groupId: string, heading: string) => {
        setContent((prev) => ({
            ...prev,
            footerMenus: prev.footerMenus.map((group) =>
                group.id === groupId ? { ...group, heading } : group
            ),
        }));
    };
    const addFooterLink = (
        groupId: string,
        link: Omit<FooterMenuLink, "id">
    ) => {
        const cleanRoute = normalizeRoutePath(link.to);
        const cleanLabel = link.label.trim() || "New Footer Link";

        setContent((prev) => {
            const existsInEditorial = Boolean(prev.editorialPages[cleanRoute]);
            const existsInFooter = Boolean(prev.footerPages[cleanRoute]);
            const catalogRoute = LEGACY_CATALOG_ROUTES[cleanRoute] ?? cleanRoute;
            const existsInCatalog = prev.catalogEntries.some(
                (entry) => `/${entry.category}/${entry.slug}` === catalogRoute
            );
            const slug = cleanRoute.replace(/^\//, "") || "page";

            const createdPage: PageRecord = {
                slug,
                title: cleanLabel,
                subtitle: `Information and details regarding ${cleanLabel}.`,
                menuGroup: "About Us",
                sections: [
                    {
                        heading: cleanLabel,
                        paragraphs: [
                            `Use the Footer Menus & Pages tab in /dashboard to update the full text and bullet points for ${cleanLabel}.`,
                        ],
                    },
                ],
            };

            const nextFooterPages: Record<string, PageRecord> =
                existsInEditorial || existsInFooter || existsInCatalog
                    ? prev.footerPages
                    : {
                        ...prev.footerPages,
                        [cleanRoute]: createdPage,
                    };

            return {
                ...prev,
                footerMenus: prev.footerMenus.map((group) =>
                    group.id === groupId
                        ? {
                            ...group,
                            links: [
                                ...group.links,
                                {
                                    id: `fl-${Date.now()}`,
                                    label: cleanLabel,
                                    to: cleanRoute,
                                },
                            ],
                        }
                        : group
                ),
                footerPages: nextFooterPages,
            };
        });
    };

    const updateFooterLink = (
        groupId: string,
        linkId: string,
        updated: Partial<FooterMenuLink>
    ) => {
        setContent((prev) => ({
            ...prev,
            footerMenus: prev.footerMenus.map((group) =>
                group.id === groupId
                    ? {
                        ...group,
                        links: group.links.map((l) =>
                            l.id === linkId
                                ? {
                                    ...l,
                                    ...updated,
                                    to:
                                        updated.to !== undefined
                                            ? normalizeRoutePath(updated.to)
                                            : l.to,
                                }
                                : l
                        ),
                    }
                    : group
            ),
        }));
    };

    const removeFooterLink = (groupId: string, linkId: string) => {
        setContent((prev) => ({
            ...prev,
            footerMenus: prev.footerMenus.map((group) =>
                group.id === groupId
                    ? {
                        ...group,
                        links: group.links.filter((l) => l.id !== linkId),
                    }
                    : group
            ),
        }));
    };

    const updateFooterPage = (
        routeKey: string,
        updated: Partial<PageRecord>
    ) => {
        setContent((prev) => {
            const existing = prev.footerPages[routeKey];
            if (!existing) return prev;
            return {
                ...prev,
                footerPages: {
                    ...prev.footerPages,
                    [routeKey]: {
                        ...existing,
                        ...updated,
                    },
                },
            };
        });
    };

    const resetToDefaults = () => {
        setContent(DEFAULT_CONTENT);
        setCanPersist(true);
    };

    return (
        <SiteContentContext.Provider
            value={{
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
            }}
        >
            {children}
        </SiteContentContext.Provider>
    );
};

export function useSiteContent(): SiteContentContextValue {
    const ctx = useContext(SiteContentContext);
    if (!ctx) {
        throw new Error("useSiteContent must be used inside a SiteContentProvider");
    }
    return ctx;
}