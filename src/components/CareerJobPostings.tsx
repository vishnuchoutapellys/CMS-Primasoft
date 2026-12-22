import React from "react";
import jobContent from "../data/content/jobs.json";
import type { JobPosting } from "../types/site";

const jobs: JobPosting[] = jobContent.jobs;

export const JobPostingsView: React.FC<{
    jobs: JobPosting[];
    heading: string;
    emptyMessage: string;
}> = ({ jobs, heading, emptyMessage }) => {
    return (
        <section className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900">{heading}</h2>
            {jobs.length === 0 ? (
                <p className="text-slate-700">{emptyMessage}</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left text-sm text-slate-700">
                        <thead>
                            <tr>
                                {["Job ID", "Created Date", "Location", "Job Description"].map((heading) => (
                                    <th key={heading} scope="col" className="border border-slate-300 px-3 py-2 font-semibold">{heading}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {jobs.map((job, index) => (
                                <tr key={`${job.jobId}-${index}`}>
                                    <td className="border border-slate-300 px-3 py-2">{job.jobId}</td>
                                    <td className="border border-slate-300 px-3 py-2">{job.createdDate}</td>
                                    <td className="border border-slate-300 px-3 py-2">{job.location}</td>
                                    <td className="whitespace-pre-wrap border border-slate-300 px-3 py-2">{job.description}</td>
                                </tr>
                            ))}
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
