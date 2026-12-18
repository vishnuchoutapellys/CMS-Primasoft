import React, { useState } from "react";
import { useSiteContent } from "../context/SiteContentContext";
import { PageBanner } from "../components/PageBanner";

export const ContactPageTemplate: React.FC = () => {
    const { content: { contactInfo } } = useSiteContent();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim() || !email.trim() || !message.trim()) return;
        setSubmitted(true);
        setName("");
        setEmail("");
        setMessage("");
    };

    return (
        <div className="page-banner-layout">
            <PageBanner image="PrimaSubpages/contactUs/contactUs.png" />
            <div className="page-banner-heading">
                <h1 className="text-3xl font-bold text-slate-900">Contact Us</h1>
                <p className="text-slate-600 mt-1">
                    Reach out to {contactInfo.companyName} for IT consulting, solutions, and staffing inquiries.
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
                        <p className="pt-2">Phone : {contactInfo.phone}</p>
                        <p>Fax : {contactInfo.fax}</p>
                        <p>
                            email :{" "}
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
                        className="rounded-xl border border-slate-200 p-6 bg-white space-y-4"
                    >
                        <h2 className="text-lg font-bold text-slate-900">Send an Inquiry</h2>

                        {submitted && (
                            <div className="rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm px-4 py-3">
                                Thank you. Your inquiry has been recorded locally for this preview.
                            </div>
                        )}

                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">
                                Your Name
                            </label>
                            <input
                                type="text"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">
                                Email Address
                            </label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-slate-700 mb-1">
                                Requirement / Message
                            </label>
                            <textarea
                                rows={4}
                                required
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                            />
                        </div>

                        <button
                            type="submit"
                            className="bg-sky-700 hover:bg-sky-600 text-white text-sm font-semibold px-5 py-2.5 rounded-lg"
                        >
                            Submit Inquiry
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};