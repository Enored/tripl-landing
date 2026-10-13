// import {
//   categoryLinks,
//   categoryLinks2,
//   homePages,
//   singlePostLinks,
// } from "@/data/menu";
// import type { MenuItem } from "@/types/menu-item";
import { useEffect, useRef } from "react";

import { Link, useLocation } from "react-router-dom";
import * as bootstrap from "bootstrap"; // ✅ Import at the top
import SiteLogo from "@/components/common/SiteLogo";
import { whatsappChatUrl } from "@/data/socialPills";

export default function MobileMenu() {
  const { pathname } = useLocation();
  const isMenuActive = (link: { href: string }) => {
    return link.href?.split("/")[1] == pathname.split("/")[1];
  };
  // const isMenuParentActive = (menu: MenuItem[]) => {
  //   return menu.some((item) => isMenuActive(item));
  // };

  const mobileMeneRef = useRef<HTMLDivElement>(null);

  // Close any open modals/offcanvas on route change
  useEffect(() => {
    // Close all open offcanvas

    const instance = bootstrap.Offcanvas.getOrCreateInstance(
      mobileMeneRef.current!
    );
    if (instance) instance.hide();
  }, [pathname]);

  return (
    <div
      className="offcanvas offcanvas-start mobile-nav-wrap"
      tabIndex={-1}
      id="menu-mobile"
      aria-labelledby="menu-mobile"
      ref={mobileMeneRef}
    >
      <div className="offcanvas-header top-nav-mobile">
        <div className="offcanvas-title">
          <SiteLogo />
        </div>
        <div data-bs-dismiss="offcanvas" className="btn-close-menu">
          <i className="icon-X" />
        </div>
      </div>
      <div className="offcanvas-body inner-mobile-nav">
        <div className="mb-body">
          <ul id="menu-mobile-menu" className="style-1">
            <li
              className={`menu-item ${
                isMenuActive({ href: "/" }) ? "active" : ""
              }`}
            >
              <Link to={`/`} className="item-menu-mobile">
                Journeys
              </Link>
            </li>
            {/*
            <li
              className={`menu-item menu-item-has-children-mobile  ${
                isMenuParentActive(homePages) ? "active" : ""
              } `}
            >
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
                  {homePages.map(({ href, label }) => (
                    <li
                      key={href}
                      className={`menu-item ${
                        isMenuActive({ href }) ? "active" : ""
                      }`}
                    >
                      <Link to={href}>{label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
            */}
            <li
              className={`menu-item ${
                isMenuActive({ href: "/experiences" }) ? "active" : ""
              }`}
            >
              <Link to={`/experiences`} className="item-menu-mobile">
                Experiences
              </Link>
            </li>
            {/*
            <li
              className={`menu-item menu-item-has-children-mobile  ${
                isMenuParentActive(categoryLinks) ? "active" : ""
              } `}
            >
              <a
                href="#dropdown-menu-two"
                className="item-menu-mobile collapsed"
                data-bs-toggle="collapse"
                aria-expanded="true"
                aria-controls="dropdown-menu-two"
              >
                Experiences
              </a>
              <div
                id="dropdown-menu-two"
                className="collapse"
                data-bs-parent="#menu-mobile-menu"
              >
                <ul className="sub-mobile">
                  {categoryLinks.map(({ href, label }) => (
                    <li
                      key={href}
                      className={`menu-item ${
                        isMenuActive({ href }) ? "active" : ""
                      }`}
                    >
                      <Link to={href}>{label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
            */}
            <li
              className={`menu-item ${
                isMenuActive({ href: "/single-post-1/22" }) ? "active" : ""
              }`}
            >
              <Link to={`/single-post-1/22`} className="item-menu-mobile">
                Journal
              </Link>
            </li>
            {/*
            <li
              className={`menu-item menu-item-has-children-mobile  ${
                isMenuParentActive(singlePostLinks) ? "active" : ""
              } `}
            >
              <a
                href="#dropdown-menu-three"
                className="item-menu-mobile collapsed"
                data-bs-toggle="collapse"
                aria-expanded="true"
                aria-controls="dropdown-menu-three"
              >
                Journal
              </a>
              <div
                id="dropdown-menu-three"
                className="collapse"
                data-bs-parent="#menu-mobile-menu"
              >
                <ul className="sub-mobile">
                  {singlePostLinks.map(({ href, label }) => (
                    <li
                      key={href}
                      className={`menu-item ${
                        isMenuActive({ href }) ? "active" : ""
                      }`}
                    >
                      <Link to={href}>{label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
            */}
            <li
              className={`menu-item ${
                isMenuActive({ href: "/categories-1/wildlife-safari" })
                  ? "active"
                  : ""
              }`}
            >
              <Link
                to={`/categories-1/wildlife-safari`}
                className="item-menu-mobile"
              >
                Destinations
              </Link>
            </li>
            {/*
            <li className="menu-item menu-item-has-children-mobile">
              <a
                href="#dropdown-menu-four"
                className="item-menu-mobile collapsed"
                data-bs-toggle="collapse"
                aria-expanded="true"
                aria-controls="dropdown-menu-four"
              >
                Destinations
              </a>
              <div
                id="dropdown-menu-four"
                className="collapse"
                data-bs-parent="#menu-mobile-menu"
              >
                <ul className="sub-mobile">
                  {categoryLinks2.map(({ href, label, slug }) => (
                    <li key={label} className="menu-item">
                      <Link to={`${href}/${slug}`}>{label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
            */}
            <li
              className={`menu-item    ${
                isMenuActive({ href: "/about" }) ? "active" : ""
              }`}
            >
              <Link to={`/about`} className="item-menu-mobile">
                About
              </Link>
            </li>
            <li
              className={`menu-item    ${
                isMenuActive({ href: "/contact" }) ? "active" : ""
              }`}
            >
              <Link to={`/contact`} className="item-menu-mobile">
                Contact
              </Link>
            </li>
          </ul>
          <div className="support">
            <a
              href={whatsappChatUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="tf-btn style-2 animate-hover-btn"
            >
              <span>Let's Talk!</span>
            </a>
            <a href="#" className="text-need">
              {" "}
              Need help?
            </a>
            <ul className="mb-info">
              <li>
                Call Us Now: <span className="number">+94 76 123 4567</span>
              </li>
              <li>
                Support 24/7:{" "}
                <a href="#" className="link">
                  hello@triplvoyage.com
                </a>
              </li>
              <li>
                <div className="wrap-social">
                  <p>Follow us:</p>
                  <ul className="tf-social d-flex style-1">
                    <li>
                      <a href="#" className="icon-TwitterLogo" />
                    </li>
                    <li>
                      <a href="#" className="icon-XLogo" />
                    </li>
                    <li>
                      <a
                        href="https://www.facebook.com/triplvoyage/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="icon-FacebookLogo"
                      />
                    </li>
                    <li>
                      <a href="#" className="icon-PinterestLogo" />
                    </li>
                    <li>
                      <a
                        href="https://www.instagram.com/triplvoyage/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="icon-InstagramLogo"
                      />
                    </li>
                  </ul>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
