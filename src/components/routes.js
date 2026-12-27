import react from "react";
import Home from "../routes/home";
import PlatformsToolSection from "../routes/home/platformsTools";
import PremiumBroker from "../routes/home/premiumBrokers";
import { Route, Routes } from "react-router";
import TechnologyPartners from "../routes/home/technologyPartners";
import BotProvider from "../routes/home/botProvider";
export default function RoutesWrapper() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/Tools" element={<PlatformsToolSection />} />
      <Route path="/Brokers" element={<PremiumBroker />} />
      <Route path="/Browse" element={< TechnologyPartners/>} />
      <Route path="/ForexCRM" element={<BotProvider/>} />
    </Routes>
  );
}
