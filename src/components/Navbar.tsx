import websiteText from "../data/content/website-text.json";
import React, { useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { NAV_GROUPS } from "../data/navigation";
import { PrimaSoftBrandMark } from "./PrimaSoftBrandMark";

export const Navbar: React.FC = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [openGroup, setOpenGroup] = useState<string | null>(null);
    const menuButtonRef = useRef<HTMLButtonElement>(null);

    const closeMenu = () => {
        setMenuOpen(false);
        setOpenGroup(null);
    };

    return (
        <header
            className="bg-slate-900 text-white border-b border-slate-800"
            onKeyDown={(event) => {
                if (event.key === "Escape" && menuOpen) {
                    closeMenu();
                    menuButtonRef.current?.focus();
                }
            }}
        >
            <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
                <Link to="/" className="site-brand flex flex-col" onClick={closeMenu}>
                    <PrimaSoftBrandMark className="site-brand__logo" />
                    <span className="site-brand__tagline text-[10px] ml-2">
                        {websiteText.header.tagline}
                    </span>
                </Link>

                <button
                    ref={menuButtonRef}
                    type="button"
                    className="site-menu-toggle"
                    aria-label={menuOpen ? websiteText.accessibility.closeMenu : websiteText.accessibility.openMenu}
                    aria-expanded={menuOpen}
                    aria-controls="primary-navigation"
                    onClick={() => {
                        if (menuOpen) closeMenu();
                        else setMenuOpen(true);
                    }}
                >
                    <span aria-hidden="true">{menuOpen ? "✕" : "☰"}</span>
                </button>

                <nav
                    id="primary-navigation"
                    className="site-nav text-sm"
                    aria-label={websiteText.accessibility.mainNavigation}
                    data-open={menuOpen}
                >
                    {NAV_GROUPS.map((group) => (
                        <div key={group.label} className="site-nav__group">
                            <NavLink
                                to={group.to}
                                end={group.to === "/"}
                                onClick={closeMenu}
                                className={({ isActive }) =>
                                    `site-nav__link px-3 py-2 rounded-md font-medium transition inline-block ${isActive
                                        ? "bg-sky-600 text-white"
                                        : "text-slate-200 hover:bg-slate-800 hover:text-white"
                                    }`
                                }
                            >
                                {group.label}
                            </NavLink>

                            {group.children && group.children.length > 0 && (
                                <>
                                    <button
                                        type="button"
                                        className="site-nav__expand"
                                        aria-label={(openGroup === group.label ? websiteText.accessibility.hideSubmenu : websiteText.accessibility.showSubmenu).replace("{group}", group.label)}
                                        aria-expanded={openGroup === group.label}
                                        aria-controls={`submenu-${group.label.replace(/\s+/g, "-").toLowerCase()}`}
                                        onClick={() => setOpenGroup(openGroup === group.label ? null : group.label)}
                                    >
                                        <span aria-hidden="true">{openGroup === group.label ? "−" : "+"}</span>
                                    </button>
                                    <div
                                        id={`submenu-${group.label.replace(/\s+/g, "-").toLowerCase()}`}
                                        className="site-nav__dropdown"
                                        data-open={openGroup === group.label}
                                    >
                                        {group.children.map((sub) => (
                                            <Link
                                                key={sub.to}
                                                to={sub.to}
                                                onClick={closeMenu}
                                                className="site-nav__sublink block px-4 py-2 text-xs font-medium"
                                            >
                                                {sub.label}
                                            </Link>
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>
                    ))}
                </nav>
            </div>
        </header>
    );
};