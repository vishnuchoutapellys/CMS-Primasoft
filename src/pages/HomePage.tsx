import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { PageLayout } from "../templates/PageLayout";
import { HomeTemplate } from "../templates/HomeTemplate";

export const HomePage: React.FC = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const state: unknown = location.state;
    const signedOut = !!state && typeof state === "object" && "signedOut" in state && state.signedOut === true;
    const [showSignedOut, setShowSignedOut] = useState(signedOut);

    useEffect(() => {
        if (signedOut) {
            navigate(`${location.pathname}${location.search}${location.hash}`, { replace: true, state: null });
        }
    }, [location.hash, location.pathname, location.search, navigate, signedOut]);

    useEffect(() => {
        if (!showSignedOut) return;
        const timeout = window.setTimeout(() => setShowSignedOut(false), 5000);
        return () => window.clearTimeout(timeout);
    }, [showSignedOut]);

    return (
        <PageLayout>
            {showSignedOut && (
                <div role="status" className="bg-slate-50 px-4 py-3">
                    <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-lg border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-900">
                        <span>You have signed out.</span>
                        <button type="button" onClick={() => setShowSignedOut(false)} className="font-semibold underline">
                            Dismiss
                        </button>
                    </div>
                </div>
            )}
            <HomeTemplate />
        </PageLayout>
    );
};