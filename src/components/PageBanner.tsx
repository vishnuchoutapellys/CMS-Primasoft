interface PageBannerProps {
    image: string;
    eyebrow?: string;
    title: string;
    subtitle?: string;
}

export const PageBanner = ({ image, eyebrow, title, subtitle }: PageBannerProps) => (
    <div
        className="border-b border-slate-200 pb-5 page-banner"
        style={{
            backgroundImage: `linear-gradient(90deg, rgba(4, 18, 35, 0.92), rgba(4, 18, 35, 0.68)), url("${import.meta.env.BASE_URL}${image}")`,
        }}
    >
        {eyebrow && <span className="text-xs font-bold uppercase tracking-wider text-sky-700">{eyebrow}</span>}
        <h1 className="text-3xl font-bold text-slate-900 mt-1">{title}</h1>
        {subtitle !== undefined && <p className="text-slate-600 mt-1">{subtitle}</p>}
    </div>
);
