import React from "react";
import { Link } from "react-router-dom";
import { useSiteContent } from "../context/SiteContentContext";

export const Footer: React.FC = () => {
    const { content } = useSiteContent();
    const { footerMenus, contactInfo } = content;

    return (
        <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
            <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8">
                {/* Columns 1–3: SERVICES, SOLUTIONS, INDUSTRIES (live from SiteContentContext) */}
                {footerMenus.map((group) => (
                    <div key={group.id}>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                            {group.heading}
                        </h3>
                        <ul className="mt-3.5 space-y-1.5 text-xs sm:text-sm">
                            {group.links.map((link) => (
                                <li key={link.id}>
                                    {link.to.startsWith("http") ? (
                                        <a
                                            href={link.to}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-slate-300 hover:text-sky-400 transition"
                                        >
                                            {link.label}
                                        </a>
                                    ) : (
                                        <Link
                                            to={link.to}
                                            className="text-slate-300 hover:text-sky-400 transition"
                                        >
                                            {link.label}
                                        </Link>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}

                {/* Column 4: SOCIAL MEDIA */}
                <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                        SOCIAL MEDIA
                    </h3>
                    <div className="mt-3.5 flex items-center gap-2.5">
                        <a
                            href="https://www.facebook.com"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="PrimaSoft on Facebook"
                            className="h-9 w-9 rounded-md bg-blue-700 hover:bg-blue-600 text-white font-bold text-sm flex items-center justify-center shadow-xs transition"
                        >
                            f
                        </a>
                        <a
                            href="https://twitter.com"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="PrimaSoft on Twitter"
                            className="h-9 w-9 rounded-md bg-sky-500 hover:bg-sky-400 text-white font-bold text-sm flex items-center justify-center shadow-xs transition"
                        >
                            t
                        </a>
                        <a
                            href="https://www.linkedin.com"
                            target="_blank"
                            rel="noreferrer"
                            aria-label="PrimaSoft on LinkedIn"
                            className="h-9 w-9 rounded-md bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm flex items-center justify-center shadow-xs transition"
                        >
                            in
                        </a>
                    </div>
                </div>

                {/* Column 5: CONTACT (Address) */}
                <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-white">
                        CONTACT
                    </h3>
                    <address className="not-italic mt-3.5 text-xs sm:text-sm text-slate-300 space-y-1 leading-relaxed">
                        <p className="font-medium text-white">{contactInfo.companyName}</p>
                        {contactInfo.addressLines.map((line, idx) => (
                            <p key={idx}>{line}</p>
                        ))}
                    </address>
                </div>

                {/* Column 6: Brand Mark + Phone / Fax / Email */}
                <div className="space-y-3">
                    <div className="inline-flex items-center gap-2 rounded-md bg-white px-3 py-2 border border-slate-200 shadow-xs">
                        <span className="inline-flex items-center justify-center rounded-xs bg-lime-500 text-white font-extrabold text-sm px-1.5 py-0.5">
                            P
                        </span>
                        <span className="inline-flex items-center justify-center rounded-xs bg-sky-600 text-white font-extrabold text-sm px-1.5 py-0.5 -ml-1.5">
                            S
                        </span>
                        <div className="leading-none">
                            <p className="text-xs font-extrabold tracking-tight text-slate-900">
                                PRIMASOFT
                            </p>
                            <p className="text-[9px] text-slate-500">
                                continuing excellence in serving customers
                            </p>
                        </div>
                    </div>

                    <div className="text-xs sm:text-sm text-slate-300 space-y-1">
                        {contactInfo.phone && (
                            <p>
                                <span>Phone : </span>
                                <a
                                    href={`tel:${contactInfo.phone}`}
                                    className="hover:text-sky-400 transition"
                                >
                                    {contactInfo.phone}
                                </a>
                            </p>
                        )}
                        {contactInfo.fax && (
                            <p>
                                <span>Fax : </span>
                                <span>{contactInfo.fax}</span>
                            </p>
                        )}
                        {contactInfo.email && (
                            <p>
                                <span>email : </span>
                                <a
                                    href={`mailto:${contactInfo.email}`}
                                    className="text-sky-400 hover:underline"
                                >
                                    {contactInfo.email}
                                </a>
                            </p>
                        )}
                    </div>
                </div>
            </div>

            {/* Centered Bottom Copyright + Privacy | Terms of Use (No Dashboard Link) */}
            <div className="border-t border-slate-800/90">
                <div className="max-w-7xl mx-auto px-6 py-4 text-center text-xs text-slate-400">
                    <span>© 2013 PRIMASOFTUS</span>
                    <span className="mx-2">|</span>
                    <Link
                        to="/privacy-policy"
                        className="hover:text-sky-400 transition"
                    >
                        Privacy
                    </Link>
                    <span className="mx-2">|</span>
                    <Link
                        to="/terms-of-use"
                        className="hover:text-sky-400 transition"
                    >
                        Terms of Use
                    </Link>
                </div>
            </div>
        </footer>
    );
};