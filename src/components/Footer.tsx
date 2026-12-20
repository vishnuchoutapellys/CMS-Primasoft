import websiteText from "../data/content/website-text.json";
import React from "react";
import { Link } from "react-router-dom";
import { useSiteContent } from "../context/SiteContentContext";
import { PrimaSoftBrandMark } from "./PrimaSoftBrandMark";

export const Footer: React.FC = () => {
    const { content } = useSiteContent();
    const { footerMenus, contactInfo } = content;

    const scrollToTop = (event: React.MouseEvent<HTMLAnchorElement>) => {
        if (
            !event.defaultPrevented &&
            event.button === 0 &&
            !event.metaKey &&
            !event.ctrlKey &&
            !event.shiftKey &&
            !event.altKey
        ) {
            window.scrollTo({ top: 0, behavior: "instant" });
        }
    };

    return (
        <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
            <div className="site-footer__grid max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 gap-8">
                {footerMenus.map((group) => (
                    <div className="site-footer__menu" key={group.id}>
                        <h3 className="text-sm font-bold uppercase tracking-wider text-white footer-links">
                            {group.heading}
                        </h3>
                        <ul className="mt-3.5 sm:space-y-1.5 text-xs sm:text-sm">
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
                                            onClick={scrollToTop}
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

                <div className="site-footer__details">
                    <div className="site-footer__social">
                        <h3 className=" text-sm font-bold uppercase tracking-wider text-white footer-links">
                            {websiteText.footer.socialHeading}
                        </h3>
                        <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
                            <a
                                href="https://www.facebook.com"
                                target="_blank"
                                rel="noreferrer"
                                aria-label={websiteText.footer.facebookLabel}
                                className="h-9 w-9 rounded-md bg-blue-700 hover:bg-blue-600 text-white font-bold text-sm flex items-center justify-center shadow-xs transition"
                            >
                                f
                            </a>
                            <a
                                href="https://twitter.com"
                                target="_blank"
                                rel="noreferrer"
                                aria-label={websiteText.footer.twitterLabel}
                                className="h-9 w-9 rounded-md bg-sky-500 hover:bg-sky-400 text-white font-bold text-sm flex items-center justify-center shadow-xs transition"
                            >
                                t
                            </a>
                            <a
                                href="https://www.linkedin.com/company/primasoftinc/posts/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label={websiteText.footer.linkedinLabel}
                                className="h-9 w-9 rounded-md bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm flex items-center justify-center shadow-xs transition"
                            >
                                in
                            </a>
                        </div>
                    </div>

                    <div className="site-footer__contact">
                        <h3 className="text-sm font-bold uppercase tracking-wider text-white footer-links">
                            {websiteText.footer.contactHeading}
                        </h3>
                        <address className="not-italic mt-3.5 text-xs sm:text-sm text-slate-300 space-y-1 leading-relaxed">
                            <p className="font-medium text-white">{contactInfo.companyName}</p>
                            {contactInfo.addressLines.map((line, idx) => (
                                <p key={idx}>{line}</p>
                            ))}
                        </address>
                    </div>

                    <div className="site-footer__brand col-span-2 sm:col-span-1 space-y-3">
                        <PrimaSoftBrandMark className="block h-auto w-full max-w-[180px] footer-logo" />

                        <div className="text-xs sm:text-sm text-slate-300 space-y-1">
                            {contactInfo.phone && (
                                <p>
                                    <span>{websiteText.footer.phoneLabel} </span>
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
                                    <span>{websiteText.footer.faxLabel} </span>
                                    <span>{contactInfo.fax}</span>
                                </p>
                            )}
                            {contactInfo.email && (
                                <p>
                                    <span>{websiteText.footer.emailLabel} </span>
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
            </div>

            <div className="site-footer__bottom border-t border-slate-800/90">
                <div className="site-footer__bottom-inner max-w-7xl mx-auto px-6 py-4 text-xs text-slate-400">
                    <div className="site-footer__legal">
                        <span>{contactInfo.copyright.replace(/\s*\|\s*Privacy\s*\|\s*Terms of Use\s*$/i, "")}</span>
                        <Link to="/privacy-policy" onClick={scrollToTop} className="hover:text-sky-400 transition">
                            {websiteText.footer.privacyLink}
                        </Link>
                        <Link to="/terms-of-use" onClick={scrollToTop} className="hover:text-sky-400 transition">
                            {websiteText.footer.termsLink}
                        </Link>
                    </div>
                    <span>
                        {websiteText.footer.developerLabel}{" "}
                        <a href="https://www.vrcoders.in/" target="_blank" rel="noreferrer" className="site-footer__credit">
                            {websiteText.footer.developerName}
                        </a>
                    </span>
                </div>
            </div>
        </footer>
    );
};