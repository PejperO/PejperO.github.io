import React from "react";

import { CenterText } from "../../components/CenterText";
import { FaAngleRight } from "react-icons/fa";
import { Icon } from "../../components/Icon";
import { useLang } from "../../hooks/useLang";
import { usePageTitle } from "../../hooks/usePageTitle";

const OfferList = ({ text, details }: { text: string; details: string }) => {
    return (
        <div className="flex gap-2">
            {/* 1lh = one line of text, keeps the arrow centered on the first line */}
            <div className="flex items-center shrink-0 h-[1lh]">
                <Icon icon={FaAngleRight} />
            </div>
            <div>
                <a className="items-center text-blue-500 font-bold text-1xl" >
                    {text}
                </a>
                <span>{details}</span>
            </div>
        </div>
    );
};

export default function Offer() {
    const { translate } = useLang();
    usePageTitle(translate("offer").title);

    const offer = translate("offer");

    return (
        // Text above the particles, pointer-events-none lets them still react to the mouse
        <div className="relative z-10 pointer-events-none flex flex-col justify-center px-4 md:w-4/5 md:px-0 mx-auto h-full">
            <div>
                <span
                    className="text-2xl lg:text-4xl"
                    dangerouslySetInnerHTML={{ __html: translate("offer").hello }}
                />
                <div className="md:text-lg lg:text-2xl mt-4">
                    <OfferList text={offer.off0} details={offer.off0_details} />
                    <OfferList text={offer.off1} details={offer.off1_details} />
                    <OfferList text={offer.off2} details={offer.off2_details} />
                    <OfferList text={offer.off3} details={offer.off3_details} />
                    <OfferList text={offer.off4} details={offer.off4_details} />
                    <OfferList text={offer.off5} details={offer.off5_details} />
                </div>
            </div>
        </div>
    );
}
