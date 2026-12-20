import websiteText from "../data/content/website-text.json";
import React, { useState } from "react";
import { PlaybackIcon } from "./PlaybackIcon";

const CLIENTS = websiteText.home.clients.map((client) => client.name);

export const ClientsSection: React.FC = () => {
    const [isPlaying, setIsPlaying] = useState(true);

    return (
        <section className="clients-section" aria-labelledby="clients-heading">
            <div className="clients-section__inner max-w-7xl mx-auto px-6">
                <div className="clients-section__header">
                    <div>
                        <span className="clients-section__eyebrow">{websiteText.home.clientsEyebrow}</span>
                        <h2 id="clients-heading">{websiteText.home.clientsHeading}</h2>
                    </div>
                    <button
                        type="button"
                        className="clients-section__toggle"
                        aria-label={isPlaying ? websiteText.accessibility.pauseClients : websiteText.accessibility.resumeClients}
                        onClick={() => setIsPlaying(!isPlaying)}
                    >
                        <PlaybackIcon playing={isPlaying} />
                    </button>
                </div>
                <div className="clients-section__viewport">
                    <div className="clients-section__track" data-playing={isPlaying}>
                        {[false, true].map((duplicate) => (
                            <ul
                                key={String(duplicate)}
                                className={`clients-section__logos${duplicate ? " clients-section__logos--copy" : ""}`}
                                aria-hidden={duplicate || undefined}
                            >
                                {CLIENTS.map((name) => (
                                    <li key={name} className="clients-section__card">
                                        <img
                                            src={`${import.meta.env.BASE_URL}clients/${name.replaceAll(" ", "_")}.png`}
                                            alt={duplicate ? "" : (websiteText.home.clients.find((client) => client.name === name)?.label ?? name)}
                                            width="150"
                                            height="64"
                                            loading="lazy"
                                            decoding="async"
                                        />
                                    </li>
                                ))}
                            </ul>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
