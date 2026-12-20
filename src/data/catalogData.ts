import content from "./content/catalog.json";
import type { CatalogEntry } from "../types/site";

export const LEGACY_CATALOG_ROUTES: Record<string, string> = {
    "/services/app-development": "/services/application-development",
    "/solutions/portals": "/solutions/portals-and-collaboration",
    "/solutions/big-data": "/solutions/big-data-hadoop",
    "/solutions/cms": "/solutions/content-management",
    "/solutions/vc-management": "/solutions/value-chain-management",
    "/solutions/crm": "/solutions/customer-relationship-management",
    "/industries/banking-financial": "/industries/banking-financial-services",
    "/industries/financial-services": "/industries/banking-financial-services",
    "/industries/healthcare": "/industries/health-care",
    "/industries/pharmaceutical": "/industries/pharmaceutical-life-sciences",
};

export const CATALOG_ENTRIES: CatalogEntry[] = content.entries as CatalogEntry[];
