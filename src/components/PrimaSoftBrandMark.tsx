import React from "react";

export const PrimaSoftBrandMark: React.FC = () => {
    return (
        <div className="flex items-center justify-center gap-3 select-none">
            <div className="flex items-center">
                <span className="inline-flex h-14 w-11 items-center justify-center bg-lime-400 text-white font-serif italic text-3xl font-bold shadow-xs">
                    P
                </span>
                <span className="inline-flex h-14 w-11 -ml-1 items-center justify-center bg-sky-300/90 text-white font-serif italic text-3xl font-bold shadow-xs">
                    S
                </span>
            </div>
            <div className="text-left leading-tight">
                <div className="text-2xl font-extrabold tracking-tight text-slate-800">
                    PRIMA<span className="text-sky-700">SOFT</span>
                </div>
                <div className="text-[11px] text-slate-600 font-medium">
                    continuing excellence
                </div>
                <div className="text-[11px] text-slate-600 font-medium pl-4">
                    in serving customers
                </div>
            </div>
        </div>
    );
};