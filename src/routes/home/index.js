import React from "react";
import HeroSection from "./heroSection";
import PlatformsToolSection from "./platformsTools";
import PremiumBroker from "./premiumBrokers";
import TechnologyPartners from "./technologyPartners";
import ChooseBroker from "./chooseBroker";
import IndustryPartner from "./industryPartners";
import BotProvider from "./botProvider";
export default function Home(){
    return(
        <div>
            <HeroSection/>
            {/* <PlatformsToolSection/> */}
            {/* <PremiumBroker/> */}
            <TechnologyPartners/>
            <ChooseBroker/>
            <IndustryPartner/>
            <BotProvider/>
        </div>
    )
}