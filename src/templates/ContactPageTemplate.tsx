import websiteText from "../data/content/website-text.json";
import React, { useState } from "react";
import { useSiteContent } from "../context/SiteContentContext";
import { PageBanner } from "../components/PageBanner";

export const ContactPageTemplate: React.FC = () => {
    const { content: { contactInfo } } = useSiteContent();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

    const updateField = (setter: (value: string) => void, value: string) => {
        setter(value);
        if (status !== "idle") setStatus("idle");
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim() || !email.trim() || !message.trim()) {
            setStatus("error");
            return;
        }
        setStatus("sending");
        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, message }),
            });
            if (!response.ok) {
                console.error(`Contact inquiry failed (status ${response.status}).`);
                setStatus("error");
                return;
            }
            const result: unknown = await response.json();
            if (!result || typeof result !== "object" || !("sent" in result) || result.sent !== true) {
                console.error("Contact inquiry returned an unexpected response.");
                setStatus("error");
                return;
            }
            setStatus("success");
            setName("");
            setEmail("");
            setMessage("");
        } catch (error) {
            console.error("Contact inquiry could not be confirmed.", error);
            setStatus("error");
        }
    };

    return (
        <div className="page-banner-layout">
            <PageBanner image="SubPages/Contact Us.jpg" />
            <div className="page-banner-heading">
                <h1 className="text-3xl font-bold text-slate-900">{websiteText.contact.title}</h1>
                <p className="text-slate-600 mt-1">
                    {websiteText.contact.subtitle.replace("{companyName}", contactInfo.companyName)}
                </p>
            </div>
            <div className="max-w-7xl mx-auto px-6 pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-5 space-y-4">
                    <div className="rounded-xl border border-slate-200 p-5 bg-slate-50 space-y-2 text-sm text-slate-700">
                        <p className="font-bold text-slate-900">{contactInfo.companyName}</p>
                        <address className="not-italic leading-relaxed">
                            {contactInfo.addressLines.map((line) => (
                                <div key={line}>{line}</div>
                            ))}
                        </address>
                        <p className="pt-2">{websiteText.contact.phoneLabel} {contactInfo.phone}</p>
                        <p>{websiteText.contact.faxLabel} {contactInfo.fax}</p>
                        <p>
                            {websiteText.contact.emailLabel}{" "}
                            <a
                                href={`mailto:${contactInfo.email}`}
                                className="text-sky-700 hover:underline"
                            >
                                {contactInfo.email}
                            </a>
                        </p>
                    </div>
                </div>

                <div className="lg:col-span-7">
                    <form
                        onSubmit={handleSubmit}
                        aria-busy={status === "sending"}
                        className="rounded-xl border border-slate-200 p-6 bg-white space-y-4"
                    >
                        <h2 className="text-lg font-bold text-slate-900">{websiteText.contact.formHeading}</h2>

                        {status === "success" && (
                            <div role="status" className="rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm px-4 py-3">
                                {websiteText.contact.successMessage}
                            </div>
                        )}
                        {status === "error" && (
                            <div role="alert" className="rounded-lg bg-red-50 border border-red-200 text-red-800 text-sm px-4 py-3">
                                We could not confirm your inquiry. Please check your details and try again, or email{" "}
                                <a href={`mailto:${contactInfo.email}`} className="underline">{contactInfo.email}</a>.
                            </div>
                        )}

                        <div>
                            <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700 mb-1">
                                {websiteText.contact.nameLabel}
                            </label>
                            <input
                                type="text"
                                id="contact-name"
                                required
                                maxLength={100}
                                disabled={status === "sending"}
                                value={name}
                                onChange={(e) => updateField(setName, e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                        </div>

                        <div>
                            <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700 mb-1">
                                {websiteText.contact.emailFieldLabel}
                            </label>
                            <input
                                type="email"
                                id="contact-email"
                                required
                                maxLength={254}
                                disabled={status === "sending"}
                                value={email}
                                onChange={(e) => updateField(setEmail, e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                        </div>

                        <div>
                            <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700 mb-1">
                                {websiteText.contact.messageLabel}
                            </label>
                            <textarea
                                id="contact-message"
                                rows={4}
                                required
                                maxLength={5000}
                                disabled={status === "sending"}
                                value={message}
                                onChange={(e) => updateField(setMessage, e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={status === "sending"}
                            className="bg-sky-700 hover:bg-sky-600 disabled:opacity-60 text-white text-sm font-semibold px-5 py-2.5 rounded-lg"
                        >
                            {status === "sending" ? "Sending..." : websiteText.contact.submitLabel}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};