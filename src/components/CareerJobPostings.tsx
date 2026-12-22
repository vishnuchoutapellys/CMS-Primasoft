import React, { useId, useState } from "react";
import jobContent from "../data/content/jobs.json";
import type { JobPosting } from "../types/site";

const jobs: JobPosting[] = jobContent.jobs;
const PREVIEW_LENGTH = 160;

function descriptionPreview(description: string): string {
    const characters = Array.from(description.replace(/\s+/g, " ").trim());
    if (characters.length <= PREVIEW_LENGTH) return characters.join("");
    return `${characters.slice(0, PREVIEW_LENGTH - 3).join("").trimEnd()}...`;
}

export const JobPostingsView: React.FC<{
    jobs: JobPosting[];
    heading: string;
    emptyMessage: string;
}> = ({ jobs, heading, emptyMessage }) => {
    const [expandedJob, setExpandedJob] = useState<number | null>(null);
    const detailsId = useId();

    return (
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 bg-slate-50 px-5 py-5 sm:px-7">
                <h2 className="text-xl font-bold text-slate-900">{heading}</h2>
            </div>
            {jobs.length === 0 ? (
                <p className="px-5 py-6 text-slate-700 sm:px-7">{emptyMessage}</p>
            ) : (
                <div className="job-postings-table-wrap">
                    <table className="job-postings-table w-full table-fixed border-collapse text-left text-sm text-slate-700">
                        <caption className="sr-only">{heading}</caption>
                        <colgroup>
                            <col className="w-[18%]" />
                            <col className="w-[15%]" />
                            <col className="w-[15%]" />
                            <col className="w-[52%]" />
                        </colgroup>
                        <thead className="bg-white text-xs uppercase tracking-wide text-slate-500">
                            <tr>
                                {["Job ID", "Created Date", "Location", "Job Description"].map((heading) => (
                                    <th key={heading} scope="col" className="border-b border-slate-200 px-5 py-4 font-semibold">{heading}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {jobs.map((job, index) => {
                                const isExpanded = expandedJob === index;
                                const rowDetailsId = `${detailsId}-job-${index}`;
                                const toggleDetails = () => setExpandedJob((current) => current === index ? null : index);
                                return (
                                    <React.Fragment key={`${job.jobId}-${index}`}>
                                        <tr className="job-posting-row border-b border-slate-100 align-top">
                                            <td data-label="Job ID" className="px-5 py-5">
                                                <button
                                                    type="button"
                                                    aria-expanded={isExpanded}
                                                    aria-controls={rowDetailsId}
                                                    onClick={toggleDetails}
                                                    className="max-w-full break-words text-left font-semibold text-sky-700 underline decoration-sky-300 underline-offset-4 hover:text-sky-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600"
                                                >
                                                    {job.jobId}
                                                </button>
                                            </td>
                                            <td data-label="Created Date" className="whitespace-nowrap px-5 py-5">{job.createdDate}</td>
                                            <td data-label="Location" className="break-words px-5 py-5">{job.location}</td>
                                            <td data-label="Job Description" className="job-posting-summary px-5 py-5">
                                                <p className="break-words text-slate-600">{descriptionPreview(job.description)}</p>
                                                <button
                                                    type="button"
                                                    aria-expanded={isExpanded}
                                                    aria-controls={rowDetailsId}
                                                    onClick={toggleDetails}
                                                    className="mt-2 font-semibold text-sky-700 hover:text-sky-900 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600"
                                                >
                                                    {isExpanded ? "Hide details" : "View details"}
                                                    <span className="sr-only"> for {job.jobId}</span>
                                                </button>
                                            </td>
                                        </tr>
                                        <tr id={rowDetailsId} hidden={!isExpanded} className="job-posting-details bg-sky-50/60">
                                            <td colSpan={4} className="px-5 py-6 sm:px-7">
                                                <div role="region" aria-label={`Details for job ${job.jobId}`} className="space-y-4">
                                                    <h3 className="text-lg font-bold text-slate-900">Job details</h3>
                                                    <dl className="grid gap-3 text-sm sm:grid-cols-3">
                                                        <div><dt className="font-semibold text-slate-500">Job ID</dt><dd className="mt-1 break-words text-slate-900">{job.jobId}</dd></div>
                                                        <div><dt className="font-semibold text-slate-500">Created Date</dt><dd className="mt-1 text-slate-900">{job.createdDate}</dd></div>
                                                        <div><dt className="font-semibold text-slate-500">Location</dt><dd className="mt-1 break-words text-slate-900">{job.location}</dd></div>
                                                    </dl>
                                                    <div>
                                                        <h4 className="font-semibold text-slate-900">Job Description</h4>
                                                        <p className="mt-2 whitespace-pre-wrap break-words text-slate-700">{job.description}</p>
                                                    </div>
                                                </div>
                                            </td>
                                        </tr>
                                    </React.Fragment>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    );
};

export const CareerJobPostings: React.FC = () => (
    <JobPostingsView
        jobs={jobs}
        heading={jobContent.heading}
        emptyMessage={jobContent.emptyMessage}
    />
);
