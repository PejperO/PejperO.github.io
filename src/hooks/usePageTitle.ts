import { setTitle, useEffect } from "react";

const SITE_TITLE = "PejperO - Mikołaj Polecki";

// Keep in sync with the page titles in webpack.config.js
export const usePageTitle = (page?: string) => {
    const title = page ? `${page} | ${SITE_TITLE}` : SITE_TITLE;

    useEffect(() => {
        setTitle(title);
    }, [title]);
};
