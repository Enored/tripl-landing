import { Link } from "react-router-dom";

import { useCallback, useState } from "react";
import SiteLogo from "@/components/common/SiteLogo";

export default function SidebarMenu() {
  const [showSidebar, setShowSidebar] = useState(false);
  const openSidebar = useCallback(() => setShowSidebar(true), []);
  const closeSidebar = useCallback(() => setShowSidebar(false), []);

  return (
    <>
      {" "}
      <div
        className={`overlay-blog ${showSidebar ? "show" : ""} `}
        id="overlay-blog"
        onClick={closeSidebar}
      />
      <div className="show-sidebar" onClick={openSidebar}>
        <div className="icon">
          <div className="bars" id="bar1"></div>
          <div className="bars" id="bar2"></div>
          <div className="bars" id="bar3"></div>
        </div>
      </div>
      <div className={`left-bar  ${showSidebar ? "show" : ""} `}>
        <div className="canvas-wrapper">
          <div className="box-author style-1 text-center">
            <SiteLogo />
            <div className="info">
              <div className="avatar">
                <img
                  alt="avatar"
                  src="/images/avatar/main-avatar.jpg"
                  width="400"
                  height="400"
                />
              </div>
              <h4 className="mb_4">
                <a href="#" className="link">
                  TRIPL Voyage
                </a>
              </h4>
              <p className="text-body-1">Colombo, Sri Lanka</p>
            </div>
            <ul className="social">
              <li className="h6 fw-7 text_on-surface-color">
                <a href="#" className="d-flex align-items-center gap_12">
                  <i className="icon-Eye"></i>1,400+ journeys planned
                </a>
              </li>
              <li className="h6 fw-7 text_on-surface-color">
                <a href="#" className="d-flex align-items-center gap_12">
                  <i className="icon-Timer"></i>24h first itinerary
                </a>
              </li>
              <li className="h6 fw-7 text_on-surface-color">
                <a
                  href="https://www.instagram.com/triplvoyage/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="d-flex align-items-center gap_12"
                >
                  <i className="icon-InstagramLogo"></i>180 vetted partners
                </a>
              </li>
            </ul>
          </div>
          <ul id="menu-mobile-menu" className="style-1">
            <li className="menu-item">
              <Link to={`/`} className="item-menu-mobile">
                Journeys
              </Link>
            </li>
            {/*
            <li className="menu-item menu-item-has-children-mobile">
              <a
                href="#dropdown-menu-one"
                className="item-menu-mobile collapsed"
                data-bs-toggle="collapse"
                aria-expanded="true"
                aria-controls="dropdown-menu-one"
              >
                Journeys
              </a>
              <div
                id="dropdown-menu-one"
                className="collapse"
                data-bs-parent="#menu-mobile-menu"
              >
                <ul className="sub-mobile">
                  <li className="menu-item">
                    <Link to={`/`}>Overview</Link>
                  </li>
                  <li className="menu-item">
                    <Link to={`/homepage-2`}>Explore</Link>
                  </li>
                  <li className="menu-item">
                    <Link to={`/homepage-3`}>Plan</Link>
                  </li>
                </ul>
              </div>
            </li>
            */}
            <li className="menu-item">
              <a href="#about" className="item-menu-mobile nav_link">
                About
              </a>
            </li>
            <li className="menu-item">
              <a href="#blog" className="item-menu-mobile nav_link">
                Journal
              </a>
            </li>
            <li className="menu-item">
              <a href="#contact" className="item-menu-mobile nav_link">
                Contact
              </a>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
