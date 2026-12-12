import React from "react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

interface PageLayoutProps {
    children: React.ReactNode;
}

export const PageLayout: React.FC<PageLayoutProps> = ({ children }) => {
    return (
        <div className="min-h-screen flex flex-col bg-white text-slate-900">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
        </div>
    );
};