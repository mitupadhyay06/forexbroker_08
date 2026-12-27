import React from "react";
import "./industrypartner.scss";
import { MoveRight } from "lucide-react";
import Lmax from "../../../assets/logos/Lmax.png";
import finalto from "../../../assets/logos/finalto.png";
import meta from "../../../assets/logos/meta.png";
import ctrader from "../../../assets/logos/ctrader.png";
import DX from "../../../assets/logos/DX.png";
export default function IndustryPartner() {
  return (
    <div class="industrypartner">
      <div class="industrypartner-container">
        <div class="container-heading">
          <h2>Our Trusted Forex Industry Partners</h2>
          <p>
            Supported by top forex industry partners, liquidity, platforms,
            payments & broker tech.
          </p>
        </div>
        <div class="container-grid">
          <div class="left-content">
            <div class="upper-content">
              <div class="upper-heading">
                <div class="heading-left">
                  <h3>Liquidity Partners</h3>
                  <p>
                    Providing deep liquidity and institutional-grade execution
                    for brokers and financial institutions.
                  </p>
                </div>
                <div class="heading-right-btn">
                  <a>
                    <button>
                      <span>
                        View More
                        <div>
                          <MoveRight />
                        </div>
                      </span>
                    </button>
                  </a>
                </div>
              </div>
              <div class="card-grid">
                <div class="cards">
                  <div class="inner-side-space">
                    <div class="img-text">
                      <div class="bg-color">
                        <img src={Lmax} alt="Lmax" />
                      </div>
                      <div class="text">
                        <h3>LMAX Group</h3>
                        <p>Global Exchange & Liquidity Provider</p>
                      </div>
                    </div>
                    <div class="para">
                      <p>
                        Provides institutional grade liquidity and direct market
                        access for brokers and financial institutions.
                      </p>
                    </div>
                    <div class="learn-btn">
                      <a>
                        <button>
                          <span>
                            Learn More
                            <div class="rounde">
                              <MoveRight />
                            </div>
                          </span>
                        </button>
                      </a>
                    </div>
                  </div>
                </div>
                <div class="cards">
                  <div class="inner-side-space">
                    <div class="img-text">
                      <div class="bg-color">
                        <img src={Lmax} alt="Lmax" />
                      </div>
                      <div class="text">
                        <h3>LMAX Group</h3>
                        <p>Global Exchange & Liquidity Provider</p>
                      </div>
                    </div>
                    <div class="para">
                      <p>
                        Provides institutional grade liquidity and direct market
                        access for brokers and financial institutions.
                      </p>
                    </div>
                    <div class="learn-btn">
                      <a>
                        <button>
                          <span>
                            Learn More
                            <div class="rounde">
                              <MoveRight />
                            </div>
                          </span>
                        </button>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="bottom-content">
              <div class="bottom-heading">
                <div class="heading-left">
                  <h3>Trading Platform Partners</h3>
                  <p>
                    Connect with trusted trading platforms and automate your
                    strategies with powerful tools
                  </p>
                </div>
                <div class="heading-right-btn">
                  <a>
                    <button>
                      <span>
                        View More
                        <div>
                          <MoveRight />
                        </div>
                      </span>
                    </button>
                  </a>
                </div>
              </div>
              <div class="card-side-padding">
                <div class="grid-cards">
                  <a>
                    <div class="side-space">
                      <div class="card-img">
                        <img src={meta} alt="meta" />
                      </div>
                      <p>Meta Trader 5 </p>
                    </div>
                  </a>
                  <a>
                    <div class="side-space">
                      <div class="card-img">
                        <img src={ctrader} alt="ctrader" />
                      </div>
                      <p>Meta Trader 5 </p>
                    </div>
                  </a>
                  <a>
                    <div class="side-space">
                      <div class="card-img">
                        <img src={DX} alt="DX" />
                      </div>
                      <p>Meta Trader 5 </p>
                    </div>
                  </a>
                  <a>
                    <div class="side-space">
                      <div class="card-img">
                        <img src={meta} alt="meta" />
                      </div>
                      <p>Meta Trader 5 </p>
                    </div>
                  </a>
                  <a>
                    <div class="side-space">
                      <div class="card-img">
                        <img src={ctrader} alt="ctrader" />
                      </div>
                      <p>Meta Trader 5 </p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
