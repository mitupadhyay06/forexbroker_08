import React from "react";
import "./hero.scss";
import right from "../../../assets/logos/right.svg";
import herobanner from "../../../assets/images/herobanner.png";
import logo from "../../../assets/logos/logo.png";
import logo1 from "../../../assets/logos/logo (1).png";
import logo2 from "../../../assets/logos/logo (2).png";
import logo3 from "../../../assets/logos/logo (3).png";
import logo4 from "../../../assets/logos/logo (4).png";
import logo5 from "../../../assets/logos/logo (5).png";
import { Search } from "lucide-react";
export default function HeroSection() {
  return (
    <div>
      <div class="hero-section">
        <div class="hero-container">
          <div class="left-container">
            <div class="top-flex-content">
              <div class="top-left-content">New</div>
              <span>512+ Verified Brokers Listed</span>
            </div>
            <h1>Find, Compare & Choose the Best Forex Brokers</h1>
            <p>
              Search and compare 512+ forex brokers by spread, regulation,
              platform, and minimum deposit. Trusted by thousands of traders
              worldwide, completely free.
            </p>
            <div class="find-search-flex-content">
              <a>
                <button>
                  Find Your Broker
                  <div class="rounded">
                    <img src={right} alt="right" />
                  </div>
                </button>
              </a>
              <div class="search-content">
                <div class="flex-alignment">
                  <div class="flex-item">
                    <input type="text" placeholder="search broker ..." />
                    <Search />
                  </div>
                </div>
              </div>
            </div>
            <div class="number-counter">
              <div class="flex-item">
                <h2>512+</h2>
                <p>Verified Brokers</p>
              </div>
              <div class="flex-item">
                <h2>5,000+</h2>
                <p>Newsletter Members</p>
              </div>
              <div class="flex-item">
                <h2>15k+</h2>
                <p>Trader Reviews</p>
              </div>
            </div>
          </div>
        </div>
        <div class="side-image">
          <img src={herobanner} alt="herobanner" />
        </div>
      </div>
      <marquee scrollamount='5' loop>
        <div class="flex-images">
          <div class="images">
            <img src={logo} alt="logo" />
            <img src={logo1} alt="logo1" />
            <img src={logo2} alt="logo2" />
            <img src={logo3} alt="logo3" />
            <img src={logo4} alt="logo4" />
            <img src={logo5} alt="logo5" />
            <img src={logo} alt="logo" />
            <img src={logo1} alt="logo1" />
            <img src={logo2} alt="logo2" />
            <img src={logo3} alt="logo3" />
            <img src={logo4} alt="logo4" />
            <img src={logo5} alt="logo5" />
            <img src={logo} alt="logo" />
            <img src={logo1} alt="logo1" />
            <img src={logo2} alt="logo2" />
            <img src={logo3} alt="logo3" />
            <img src={logo4} alt="logo4" />
            <img src={logo5} alt="logo5" />
            <img src={logo} alt="logo" />
            <img src={logo1} alt="logo1" />
            <img src={logo2} alt="logo2" />
            <img src={logo3} alt="logo3" />
            <img src={logo4} alt="logo4" />
            <img src={logo5} alt="logo5" />
          </div>
          <div class="images">
          <img src={logo} alt="logo" />
          <img src={logo1} alt="logo1" />
          <img src={logo2} alt="logo2" />
          <img src={logo3} alt="logo3" />
          <img src={logo4} alt="logo4" />
          <img src={logo5} alt="logo5" />
          <img src={logo} alt="logo" />
          <img src={logo1} alt="logo1" />
          <img src={logo2} alt="logo2" />
          <img src={logo3} alt="logo3" />
          <img src={logo4} alt="logo4" />
          <img src={logo5} alt="logo5" />
          <img src={logo} alt="logo" />
          <img src={logo1} alt="logo1" />
          <img src={logo2} alt="logo2" />
          <img src={logo3} alt="logo3" />
          <img src={logo4} alt="logo4" />
          <img src={logo5} alt="logo5" />
          <img src={logo} alt="logo" />
          <img src={logo1} alt="logo1" />
          <img src={logo2} alt="logo2" />
          <img src={logo3} alt="logo3" />
          <img src={logo4} alt="logo4" />
          <img src={logo5} alt="logo5" />
        </div>
        </div>
      </marquee>
    </div>
  );
}
