import { useEffect, useState } from "react";
import Nav from "./Nav";
import DarkModeToggler from "./DarkModeToggler";
import SiteLogo from "@/components/common/SiteLogo";
import { whatsappChatUrl } from "@/data/socialPills";

export default function Header1() {
  const [isFixed, setIsFixed] = useState(false);
  const [willFixed, setWillFixed] = useState(false);

  useEffect(() => {
    function handleScroll() {
      if (window.scrollY >= 260) {
        setIsFixed(true);
      } else {
        setIsFixed(false);
      }
      if (window.scrollY >= 210) {
        setWillFixed(true);
      } else {
        setWillFixed(false);
      }
    }

    window.addEventListener("scroll", handleScroll);

    // Cleanup on unmount
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <header className="bg-surface-color">
      {/* topbar */}
      <div className="topbar">
        <div className="tf-container">
          <div className="topbar-inner d-flex justify-content-between align-items-center">
            <ul className="tf-social d-flex lg-hide">
              <li>
                <a
                  href="https://www.facebook.com/triplvoyage/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-FacebookLogo"
                />
              </li>
              <li>
                <a href="#" className="icon-XLogo" />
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
            <SiteLogo />
            <div className="wrap d-flex justify-content-end">
              <DarkModeToggler />
              <a
                href={whatsappChatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tf-btn style-2 btn-switch-text animate-hover-btn md-hide"
              >
                <span>
                  <span className="btn-double-text" data-text="Let's talk!">
                    Let's talk!
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
      {/* End topbar */}
      {/* header-menu */}
      <div
        className={`header-menu style-default ${isFixed ? "is-fixed" : ""} ${
          willFixed ? "header-fixed" : ""
        } `}
      >
        <div className="tf-container">
          <div className="header-inner d-flex justify-content-between align-items-center">
            <div
              className="mobile-button d-lg-none"
              data-bs-toggle="offcanvas"
              data-bs-target="#menu-mobile"
              aria-controls="menu-mobile"
            >
              <div className="burger">
                <span />
                <span />
                <span />
              </div>
            </div>
            <nav className="main-menu lg-hide">
              <ul className="navigation">
                <Nav />
              </ul>
            </nav>
            <a
              className="btn-find link-no-action"
              href="#canvasSearch"
              data-bs-toggle="offcanvas"
            >
              <i className="icon-search" />
            </a>
          </div>
        </div>
      </div>
      {/* End header-menu */}
    </header>
  );
}
