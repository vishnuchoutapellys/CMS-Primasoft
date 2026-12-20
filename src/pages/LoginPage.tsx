import websiteText from "../data/content/website-text.json";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { PrimaSoftBrandMark } from "../components/PrimaSoftBrandMark";
import { useSiteContent } from "../context/SiteContentContext";

export const LoginPage: React.FC = () => {
    const { content: { contactInfo } } = useSiteContent();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [statusMessage, setStatusMessage] = useState<string | null>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!username.trim() || !password.trim()) {
            setStatusMessage(websiteText.login.missingCredentials);
            return;
        }
        setStatusMessage(
            websiteText.login.previewMessage.replace("{username}", username.trim())
        );
    };

    return (
        <div
            className="min-h-screen bg-slate-950 text-white flex flex-col justify-between px-4 py-8"
            style={{
                backgroundImage: `linear-gradient(rgba(4, 18, 35, 0.8), rgba(4, 18, 35, 0.88)), url("${import.meta.env.BASE_URL}SubPages/Login.jpg")`,
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            <div className="max-w-7xl w-full mx-auto flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                    {websiteText.login.eyebrow}
                </span>
                <Link
                    to="/"
                    className="text-xs font-semibold text-slate-300 hover:text-sky-400 transition"
                >
                    {websiteText.login.backLink}
                </Link>
            </div>

            <div className="w-full max-w-md mx-auto my-auto">
                <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl shadow-black/50 px-7 py-8">
                    <div className="flex justify-center">
                        <PrimaSoftBrandMark className="block h-auto w-full max-w-[280px]" />
                    </div>

                    <h1 className="mt-6 text-center text-xl font-bold text-white tracking-wide">
                        {websiteText.login.heading}
                    </h1>

                    {statusMessage && (
                        <div className="mt-4 rounded-lg border border-sky-500/40 bg-sky-950/60 px-3.5 py-2.5 text-xs text-sky-200">
                            {statusMessage}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                        <div>
                            <label htmlFor="login-username" className="sr-only">
                                {websiteText.login.usernameLabel}
                            </label>
                            <input
                                id="login-username"
                                type="text"
                                placeholder={websiteText.login.usernamePlaceholder}
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/30"
                            />
                        </div>

                        <div>
                            <label htmlFor="login-password" className="sr-only">
                                {websiteText.login.passwordLabel}
                            </label>
                            <input
                                id="login-password"
                                type="password"
                                placeholder={websiteText.login.passwordPlaceholder}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/30"
                            />
                        </div>

                        <div className="pt-2 flex justify-center">
                            <button
                                type="submit"
                                className="w-full sm:w-auto rounded-lg bg-cyan-600 hover:bg-cyan-500 active:bg-cyan-700 text-white text-sm font-semibold px-6 py-2.5 shadow-sm transition cursor-pointer"
                            >
                                {websiteText.login.submitLabel}
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            <p className="text-center text-xs text-slate-400">
                {contactInfo.copyright}
            </p>
        </div>
    );
};