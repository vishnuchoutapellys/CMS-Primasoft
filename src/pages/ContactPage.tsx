import React from "react";
import { PageLayout } from "../templates/PageLayout";
import { ContactPageTemplate } from "../templates/ContactPageTemplate";

export const ContactPage: React.FC = () => {
    return (
        <PageLayout>
            <ContactPageTemplate />
        </PageLayout>
    );
};