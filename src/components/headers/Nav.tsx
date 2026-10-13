"use client";

import { useEffect /*, useState */ } from "react";
// import {
//   categoryLinks,
//   categoryLinks2,
//   homePages,
//   singlePostLinks,
// } from "@/data/menu";

// import { type MenuItem } from "@/types/menu-item";
import { Link, useLocation } from "react-router-dom";
import Splitting from "splitting";

export default function Nav() {
  const { pathname } = useLocation();
  // const [overlayEnabled, setOverlayEnabled] = useState(false);
  useEffect(() => {
    Splitting();
  }, []);
  // Add/remove body class depending on overlayEnabled

  const isMenuActive = (link: { href: string }) =>
    link.href?.split("/")[1] == pathname.split("/")[1];

  // const isMenuParentActive = (menu: MenuItem[]) =>
  //   menu.some((elm) => isMenuActive(elm));

  // shared handlers
  // const handleEnter = () => setOverlayEnabled(true);
  // const handleLeave = () => setOverlayEnabled(false);

  return (
    <>
      {/* Journeys — direct link to homepage (Overview); dropdown kept commented */}
      <li
        className={`text-menu ${
          isMenuActive({ href: "/" }) ? " current-menu" : ""
        }`}
      >
        <Link to={`/`} className="toggle splitting">
          <span className="text" data-splitting="">
            Journeys
          </span>
          <span className="text" data-splitting="">
            Journeys
          </span>
        </Link>
      </li>
      {/*
      <li
        className={`has-child text-menu ${
          isMenuParentActive(homePages) ? "current-menu" : ""
        }`}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
      >
        <a href="#" className="toggle splitting link-no-action">
          <span className="text" data-splitting="">
            Journeys
          </span>
          <span className="text" data-splitting="">
            Journeys
          </span>
        </a>
        <ul className="submenu">
          {homePages.map(({ href, label }) => (
            <li
              key={href}
              className={`menu-item ${
                isMenuActive({ href }) ? " current-menu-item" : ""
              }`}
            >
              <Link to={href}>{label}</Link>
            </li>
          ))}
        </ul>
      </li>
      */}

      {/* Experiences — default: Browse By Grid; dropdown kept commented */}
      <li
        className={`text-menu ${
          isMenuActive({ href: "/experiences" }) ? " current-menu" : ""
        }`}
      >
        <Link to={`/experiences`} className="toggle splitting">
          <span className="text" data-splitting="">
            Experiences
          </span>
          <span className="text" data-splitting="">
            Experiences
          </span>
        </Link>
      </li>
      {/*
      <li
        className={`has-child text-menu ${
          isMenuParentActive(categoryLinks) ? "current-menu" : ""
        }`}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
      >
        <a href="#" className="toggle splitting link-no-action">
          <span className="text" data-splitting="">
            Experiences
          </span>
          <span className="text" data-splitting="">
            Experiences
          </span>
        </a>
        <ul className="submenu">
          {categoryLinks.map(({ href, label }) => (
            <li
              key={href}
              className={`menu-item ${
                isMenuActive({ href }) ? " current-menu-item" : ""
              }`}
            >
              <Link to={href}>{label}</Link>
            </li>
          ))}
        </ul>
      </li>
      */}

      {/* Journal — default: Journal — Feature; dropdown kept commented */}
      <li
        className={`text-menu ${
          isMenuActive({ href: "/single-post-1/22" }) ? " current-menu" : ""
        }`}
      >
        <Link to={`/single-post-1/22`} className="toggle splitting">
          <span className="text" data-splitting="">
            Journal
          </span>
          <span className="text" data-splitting="">
            Journal
          </span>
        </Link>
      </li>
      {/*
      <li
        className={`has-child text-menu ${
          isMenuParentActive(singlePostLinks) ? "current-menu" : ""
        }`}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
      >
        <a href="#" className="toggle splitting link-no-action">
          <span className="text" data-splitting="">
            Journal
          </span>
          <span className="text" data-splitting="">
            Journal
          </span>
        </a>
        <ul className="submenu">
          {singlePostLinks.map(({ href, label }) => (
            <li
              key={href}
              className={`menu-item ${
                isMenuActive({ href }) ? " current-menu-item" : ""
              }`}
            >
              <Link to={href}>{label}</Link>
            </li>
          ))}
        </ul>
      </li>
      */}

      {/* Destinations — default: Wildlife & Safari; dropdown kept commented */}
      <li
        className={`text-menu ${
          isMenuActive({ href: "/categories-1/wildlife-safari" })
            ? " current-menu"
            : ""
        }`}
      >
        <Link
          to={`/categories-1/wildlife-safari`}
          className="toggle splitting"
        >
          <span className="text" data-splitting="">
            Destinations
          </span>
          <span className="text" data-splitting="">
            Destinations
          </span>
        </Link>
      </li>
      {/*
      <li
        className="has-child text-menu"
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
      >
        <a href="#" className="toggle splitting link-no-action">
          <span className="text" data-splitting="">
            Destinations
          </span>
          <span className="text" data-splitting="">
            Destinations
          </span>
        </a>
        <ul className="submenu">
          {categoryLinks2.map(({ href, label, slug }) => (
            <li key={label} className="menu-item">
              <Link to={`${href}/${slug}`}>{label}</Link>
            </li>
          ))}
        </ul>
      </li>
      */}

      {/* About */}
      <li
        className={`text-menu ${
          isMenuActive({ href: "/about" }) ? " current-menu" : ""
        }`}
      >
        <Link to={`/about`} className="toggle splitting">
          <span className="text" data-splitting="">
            About
          </span>
          <span className="text" data-splitting="">
            About
          </span>
        </Link>
      </li>

      {/* Contact */}
      <li
        className={`text-menu ${
          isMenuActive({ href: "/contact" }) ? " current-menu" : ""
        }`}
      >
        <Link to={`/contact`} className="toggle splitting">
          <span className="text" data-splitting="">
            Contact
          </span>
          <span className="text" data-splitting="">
            Contact
          </span>
        </Link>
      </li>

      {/* <div
        className={`overlay-nav ${
          overlayEnabled ? "menu-overlay-enabled" : ""
        } `}
      ></div> */}
    </>
  );
}
