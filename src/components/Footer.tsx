import React from "react";
import { useLang } from "../hooks/useLang";

export const Footer = () => {
    const { translate } = useLang();

    return (
        <div className="relative z-10 flex flex-col items-center justify-center gap-1 text-sm text-center text-gray-400 p-1">
            <span dangerouslySetInnerHTML={{ __html: translate("footer-text")}} />
            <span className="text-xs">PejperO Mikołaj Polecki</span>
            <span className="max-w-3xl text-xs" dangerouslySetInnerHTML={{ __html: translate("footer-privacy")}} />
        </div>
    );
};
