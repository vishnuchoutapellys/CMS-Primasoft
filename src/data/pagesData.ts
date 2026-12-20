import content from "./content/editorial-pages.json";
import type { PageRecord } from "../types/site";

export const EDITORIAL_PAGES: Record<string, PageRecord> =
    Object.fromEntries(
        content.pages.map((page) => [page.slug, page])
    ) as Record<string, PageRecord>;
