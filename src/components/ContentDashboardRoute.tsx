import React, { useEffect } from "react";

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
                    PrimaSoft content editor
                </p>
                <h1 className="text-4xl font-semibold">
                    Opening Pages CMS…
                </h1>
                <p className="text-slate-300">
                    The live editor is hosted by Pages CMS and commits approved
                    content changes to the GitHub repository. If the redirect
                    does not start, use the project link below.
                </p>
                <a
                    className="inline-flex rounded-md bg-cyan-500 px-5 py-3 font-semibold text-slate-950"
                    href={PAGES_CMS_PROJECT_URL}
                >
                    Open the PrimaSoft Pages CMS project
                </a>
                <p className="text-sm text-slate-400">
                    Repository managers must first sign in at{" "}
                    <a className="underline" href={PAGES_CMS_LOGIN_URL}>
                        app.pagescms.org
                    </a>{" "}
                    and connect this GitHub repository.
                </p>
            </div>
        </main>
    );
};
