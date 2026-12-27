import React from "react";
import "./header.scss";
import headerlogo from "../../assets/logos/full-logo-dark.svg";
import down from "../../assets/logos/down.svg";
import { NavLink } from "react-router";
export default function Header() {
  return (
    <header>
      <div class="side-padding">
        <div class="flex-content">
          <div class="header-logo">
            <a href="/">
              <img src={headerlogo} alt="headerlogo" />
            </a>
          </div>
          <nav class="nav-flex">
            <a href="/">Home</a>
            <a href="/Browse">Browse</a>
            <a href="Brokers">Brokers</a>
            <NavLink to={'/Tools'}>
              <button>
                Tools
                <img src={down} alt="down" />
              </button>
            </NavLink>
            <a href="/ForexCRM">Forex CRM</a>
            <a>Advertise</a>
            <a>Contact us</a>
            <a>News</a>
            <a>Expo</a>
          </nav>
          <button class="sign-btn">
            <a>
              <span>Sign In</span>
            </a>
          </button>
        </div>
      </div>
    </header>
  );
}
