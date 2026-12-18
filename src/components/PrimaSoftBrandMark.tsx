import React from "react";

export const PrimaSoftBrandMark: React.FC<{ className?: string }> = ({ className }) => {
    return (
        <img
            src={`${import.meta.env.BASE_URL}pslogo.png`}
            alt="PrimaSoft"
            width="2172"
            height="724"
            className={className}
        />
    );
};