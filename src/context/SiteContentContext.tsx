import React, { createContext, useContext, useState } from "react";
import {
    CONTACT_INFO,
    HERO_MARQUEE_MESSAGE,
    HERO_SLIDES,
    TESTIMONIALS_LIST,
    WELCOME_SECTION,
} from "../data/homeData";
import { CATALOG_ENTRIES, LEGACY_CATALOG_ROUTES } from "../data/catalogData";
import { EDITORIAL_PAGES } from "../data/pagesData";
import footerContent from "../data/content/footer.json";
import siteSettings from "../data/content/site-settings.json";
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

const DEFAULT_CONTENT: SiteContentState = {
    welcome: { ...WELCOME_SECTION },
    slides: HERO_SLIDES,
    marqueeMessage: HERO_MARQUEE_MESSAGE,
    mediaBlocks: siteSettings.mediaBlocks,
    widgets: siteSettings.widgets,
    testimonials: TESTIMONIALS_LIST,
    editorialPages: EDITORIAL_PAGES,
    catalogEntries: CATALOG_ENTRIES,
    contactInfo: CONTACT_INFO,
    footerMenus: footerContent.menus as FooterMenuGroup[],
    footerPages: Object.fromEntries(
        footerContent.pages.map((page) => [page.slug.startsWith("/") ? page.slug : `/${page.slug}`, page])
    ) as Record<string, PageRecord>,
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
    return { content: DEFAULT_CONTENT, error: null };
}

export const SiteContentProvider: React.FC<{ children: React.ReactNode }> = ({
    children,
}) => {
    const [initialContent] = useState(loadInitialContent);
    const [content, setContent] = useState<SiteContentState>(initialContent.content);
    const [storageError] = useState<string | null>(initialContent.error);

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

// This module intentionally exports the context hook alongside its provider.
// eslint-disable-next-line react-refresh/only-export-components
export function useSiteContent(): SiteContentContextValue {
    const ctx = useContext(SiteContentContext);
    if (!ctx) {
        throw new Error("useSiteContent must be used inside a SiteContentProvider");
    }
    return ctx;
}