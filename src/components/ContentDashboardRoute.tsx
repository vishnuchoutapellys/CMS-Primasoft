import React, { useEffect } from "react";
import websiteText from "../data/content/website-text.json";

export const PAGES_CMS_LOGIN_URL = "https://app.pagescms.org";
export const PAGES_CMS_PROJECT_URL =
    "https://app.pagescms.org/github/vishnuchoutapellys/CMS-Primasoft";

export const ContentDashboardRoute: React.FC = () => {
    useEffect(() => {
        if (typeof window !== "undefined") {
            window.location.replace(PAGES_CMS_PROJECT_URL);
        }
    }, []);

    return (
        <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
            <div className="mx-auto max-w-2xl space-y-6">
                <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">
                    {websiteText.dashboard.label}
                </p>
                <h1 className="text-4xl font-semibold">
                    {websiteText.dashboard.heading}
                </h1>
                <p className="text-slate-300">
                    {websiteText.dashboard.description}
                </p>
                <a
                    className="inline-flex rounded-md bg-cyan-500 px-5 py-3 font-semibold text-slate-950"
                    href={PAGES_CMS_PROJECT_URL}
                >
                    {websiteText.dashboard.projectLink}
                </a>
                <p className="text-sm text-slate-400">
                    {websiteText.dashboard.setupBeforeLink}{" "}
                    <a className="underline" href={PAGES_CMS_LOGIN_URL}>
                        app.pagescms.org
                    </a>{" "}
                    {websiteText.dashboard.setupAfterLink}
                </p>
            </div>
        </main>
    );
};
