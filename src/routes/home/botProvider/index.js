import React from "react";
import "./botprovider.scss";
import lunarwolf from "../../../assets/images/lunarwolf.png";
import Lunarwolf from "../../../assets/logos/Lunarwolf.png";
import greenright from "../../../assets/logos/green-right.svg";
import { MoveRight, MoveRightIcon } from "lucide-react";
export default function BotProvider() {
  return (
    <div class="botprovider">
      <div class="botprovider-container">
        <div class="botprovider-heading">
          <div class="heading-left">
            <h2>Algo Trading & Forex Bot Provider</h2>
            <p>
              Discover automated forex trading bots and algorithmic strategy
              providers built for passive income, consistent execution, and
              hands-free trading.
            </p>
          </div>
          <div class="explore-btn">
            <a>
              <button>
                <span>
                  Explore All
                  <div class="right">
                    <MoveRight />
                  </div>
                </span>
              </button>
            </a>
          </div>
        </div>
        <div class="grid-content">
          <div class="grid-items">
            <div class="grid-items-img">
              <img src={lunarwolf} alt="lunarwolf" />
            </div>
            <div class="img-text">
              <div class="img-bg-color">
                <div class="img-flex">
                  <img src={Lunarwolf} alt="Lunarwolf" />
                </div>
              </div>
              <div class="text-content">
                <h3>Lunarwolf</h3>
                <p>
                  AI-powered Forex EA with predictive market models and
                  high-frequency trading scripts.
                </p>
              </div>
            </div>
            <div class="points">
              <div class="flex-items">
                <img src={greenright} alt="greenright" />
                <p>
                  {" "}
                  <span>Strategy : </span>AI & Predictive Algo
                </p>
              </div>
              <div class="flex-items">
                <img src={greenright} alt="greenright" />
                <p>
                  <span>Control : </span>Fully Automated
                </p>
              </div>
              <div class="flex-items">
                <img src={greenright} alt="greenright" />
                <p>
                  <span>Best For : </span> Advanced EA traders
                </p>
              </div>
              <div class="flex-items">
                <img src={greenright} alt="greenright" />
                <p>
                  <span>Outcome : </span>High-frequency consistent execution
                </p>
              </div>
              <div class="run-btn">
                <a>
                  <button>
                    <span>
                      Run Bot
                      <div class="black-round">
                        <MoveRightIcon color="#fff" />
                      </div>
                    </span>
                  </button>
                </a>
              </div>
            </div>
          </div>
          <div class="grid-items">
            <div class="grid-items-img">
              <img src={lunarwolf} alt="lunarwolf" />
            </div>
            <div class="img-text">
              <div class="img-bg-color">
                <div class="img-flex">
                  <img src={Lunarwolf} alt="Lunarwolf" />
                </div>
              </div>
              <div class="text-content">
                <h3>Lunarwolf</h3>
                <p>
                  AI-powered Forex EA with predictive market models and
                  high-frequency trading scripts.
                </p>
              </div>
            </div>
            <div class="points">
              <div class="flex-items">
                <img src={greenright} alt="greenright" />
                <p>
                  {" "}
                  <span>Strategy : </span>AI & Predictive Algo
                </p>
              </div>
              <div class="flex-items">
                <img src={greenright} alt="greenright" />
                <p>
                  <span>Control : </span>Fully Automated
                </p>
              </div>
              <div class="flex-items">
                <img src={greenright} alt="greenright" />
                <p>
                  <span>Best For : </span> Advanced EA traders
                </p>
              </div>
              <div class="flex-items">
                <img src={greenright} alt="greenright" />
                <p>
                  <span>Outcome : </span>High-frequency consistent execution
                </p>
              </div>
              <div class="run-btn">
                <a>
                  <button>
                    <span>
                      Run Bot
                      <div class="black-round">
                        <MoveRightIcon color="#fff" />
                      </div>
                    </span>
                  </button>
                </a>
              </div>
            </div>
          </div>
          <div class="grid-items">
            <div class="grid-items-img">
              <img src={lunarwolf} alt="lunarwolf" />
            </div>
            <div class="img-text">
              <div class="img-bg-color">
                <div class="img-flex">
                  <img src={Lunarwolf} alt="Lunarwolf" />
                </div>
              </div>
              <div class="text-content">
                <h3>Lunarwolf</h3>
                <p>
                  AI-powered Forex EA with predictive market models and
                  high-frequency trading scripts.
                </p>
              </div>
            </div>
            <div class="points">
              <div class="flex-items">
                <img src={greenright} alt="greenright" />
                <p>
                  {" "}
                  <span>Strategy : </span>AI & Predictive Algo
                </p>
              </div>
              <div class="flex-items">
                <img src={greenright} alt="greenright" />
                <p>
                  <span>Control : </span>Fully Automated
                </p>
              </div>
              <div class="flex-items">
                <img src={greenright} alt="greenright" />
                <p>
                  <span>Best For : </span> Advanced EA traders
                </p>
              </div>
              <div class="flex-items">
                <img src={greenright} alt="greenright" />
                <p>
                  <span>Outcome : </span>High-frequency consistent execution
                </p>
              </div>
              <div class="run-btn">
                <a>
                  <button>
                    <span>
                      Run Bot
                      <div class="black-round">
                        <MoveRightIcon color="#fff" />
                      </div>
                    </span>
                  </button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
