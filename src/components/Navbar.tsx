import React from "react";
import { Link, NavLink } from "react-router-dom";
import { NAV_GROUPS } from "../data/navigation";
import { CONTACT_INFO } from "../data/homeData";

export const Navbar: React.FC = () => {
    return (
        <header className="bg-slate-900 text-white border-b border-slate-800">
            <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
                <Link to="/" className="flex flex-col">
                    <span className="text-xl font-extrabold tracking-wide text-white">
                        PRIMASOFT
                    </span>
                    <span className="text-[11px] text-sky-300">
                        IT Consulting & Manpower Staffing
                    </span>
                </Link>

                <nav className="flex flex-wrap items-center gap-1 md:gap-2 text-sm">
                    {NAV_GROUPS.map((group) => (
                        <div key={group.label} className="relative group">
                            <NavLink
                                to={group.to}
                                end={group.to === "/"}
                                className={({ isActive }) =>
                                    `px-3 py-2 rounded-md font-medium transition inline-block ${isActive
                                        ? "bg-sky-600 text-white"
                                        : "text-slate-200 hover:bg-slate-800 hover:text-white"
                                    }`
                                }
                            >
                                {group.label}
                            </NavLink>

                            {group.children && group.children.length > 0 && (
                                <div className="hidden group-hover:block focus-within:block absolute left-0 top-full z-30 min-w-60 rounded-lg bg-white text-slate-800 shadow-lg border border-slate-200 py-1.5">
                                    {group.children.map((sub) => (
                                        <Link
                                            key={sub.to}
                                            to={sub.to}
                                            className="block px-4 py-2 text-xs font-medium hover:bg-slate-100 hover:text-sky-700"
                                        >
                                            {sub.label}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </nav>

                <div className="text-xs text-slate-300 hidden xl:block">
                    <span>{CONTACT_INFO.phone}</span> • <span>{CONTACT_INFO.email}</span>
                </div>
            </div>
        </header>
    );
};