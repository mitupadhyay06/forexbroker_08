import React from "react";
import "./choosebroker.scss";
import { MoveRight } from "lucide-react";
import rightImg from '../../../assets/images/right-img.png'
export default function ChooseBroker() {
  return (
    <div class="choosebroker">
      <div class="bg-image">
        <div class="grid-items">
          <div class="choosebroker-left-content">
            <h2>Choose the Right Forex Broker for Your Investment</h2>
            <p>
              Compare forex brokers by spread, regulation, platform, and minimum
              deposit. Browse 512+ verified listings completely free. A signup
              is required.
            </p>
            <div class="browse-btn">
              <a>
                <button>
                  <span>
                    Browse All Brokers
                    <div class="black-round">
                      <MoveRight color="#fff"/>
                    </div>
                  </span>
                </button>
              </a>
            </div>
          </div>
          <div class='right-img'>
            <img src={rightImg} alt="rightImg"/>
          </div>
        </div>
      </div>
    </div>
  );
}
