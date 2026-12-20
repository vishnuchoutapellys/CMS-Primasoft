import websiteText from "../data/content/website-text.json";
import React from "react";

export const EVerifySection: React.FC = () => (
    <section className="everify-section" aria-label={websiteText.accessibility.eVerify}>
        <div className="everify-section__inner max-w-7xl mx-auto px-6">
            <img
                style={{ border: "1px solid gray", borderRadius: "10px" }}
                src={`${import.meta.env.BASE_URL}everify.gif`}
                alt={websiteText.accessibility.eVerify}
                width="240"
                height="150"
                loading="lazy"
                decoding="async"
            />
        </div>
    </section>
);
