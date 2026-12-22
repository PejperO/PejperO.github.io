import React from "react";

import { ScrollLine } from "../../components/ScrollLine";
import { CenterText } from "../../components/CenterText";
import { Projects } from "../../components/Projects";

import { useLang } from "../../hooks/useLang";
import { usePageTitle } from "../../hooks/usePageTitle";

export default function Portfolio() {
    const { translate } = useLang();
    usePageTitle(translate("portfolio").title);

    const portfolio = translate("portfolio");

    return (
        <div className="relative flex flex-col justify-center w-4/5 mx-auto ">
            <CenterText hello={portfolio.hello} intro={portfolio.intro} />
            <ScrollLine className="h-[60vh] lg:h-full" />
            <Projects />
        </div>
    );
}
