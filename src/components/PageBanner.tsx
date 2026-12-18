interface PageBannerProps {
    image: string;
}

export const PageBanner = ({ image }: PageBannerProps) => (
    <div
        aria-hidden="true"
        className="page-banner"
        style={{
            backgroundImage: `url("${import.meta.env.BASE_URL}${image}")`,
        }}
    />
);
