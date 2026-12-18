interface PageBannerProps {
    image: string;
}

export const PageBanner = ({ image }: PageBannerProps) => (
    <div aria-hidden="true" className="page-banner">
        <img
            src={`${import.meta.env.BASE_URL}${image}`}
            alt=""
            className="page-banner__image"
        />
    </div>
);
