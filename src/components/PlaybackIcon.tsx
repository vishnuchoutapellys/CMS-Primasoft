export const PlaybackIcon = ({ playing }: { playing: boolean }) => (
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
        {playing ? (
            <>
                <rect x="3" y="2" width="3.5" height="12" rx="0.5" />
                <rect x="9.5" y="2" width="3.5" height="12" rx="0.5" />
            </>
        ) : (
            <path d="M4 2.5v11l9-5.5z" />
        )}
    </svg>
);
