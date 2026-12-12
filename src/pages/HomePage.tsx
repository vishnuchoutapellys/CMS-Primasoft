import React from "react";
import { PageLayout } from "../templates/PageLayout";
import { HomeTemplate } from "../templates/HomeTemplate";

export const HomePage: React.FC = () => {
    return (
        <PageLayout>
            <HomeTemplate />
        </PageLayout>
    );
};