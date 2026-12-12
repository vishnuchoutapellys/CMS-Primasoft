import React from "react";
import { Link } from "react-router-dom";
import { PageLayout } from "../templates/PageLayout";
import { EditorialPageTemplate } from "../templates/EditorialPageTemplate";
import { EDITORIAL_PAGES } from "../data/pagesData";

interface EditorialPageProps {
    routeKey: string;
}

export const EditorialPage: React.FC<EditorialPageProps> = ({ routeKey }) => {
    const record = EDITORIAL_PAGES[routeKey];

    return (
        <PageLayout>
            {record ? (
                <EditorialPageTemplate page={record} />
            ) : (
                <div className="max-w-4xl mx-auto px-6 py-16 text-center space-y-4">
                    <h1 className="text-2xl font-bold text-slate-900">Page Not Found</h1>
                    <Link
                        to="/"
                        className="inline-block text-sm font-semibold text-sky-700 hover:underline"
                    >
                        Return to Home
                    </Link>
                </div>
            )}
        </PageLayout>
    );
};