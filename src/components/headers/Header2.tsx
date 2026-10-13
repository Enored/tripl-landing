import { useEffect, useState } from "react";
import Nav from "./Nav";
import DarkModeToggler from "./DarkModeToggler";
import SiteLogo from "@/components/common/SiteLogo";
import { whatsappChatUrl } from "@/data/socialPills";

export default function Header2() {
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
    <header>
      {/* header-menu */}
      <div
        className={`header-menu style-1 ${isFixed ? "is-fixed" : ""} ${
          willFixed ? "header-fixed" : ""
        } `}
      >
        <div className="tf-container w-xxl">
          <div className="header-inner d-flex justify-content-between align-items-center">
            <div className="header-left">
              <SiteLogo />
              <nav className="main-menu lg-hide">
                <ul className="navigation">
                  <Nav />
                </ul>
              </nav>
            </div>
            <div className="header-right d-flex justify-content-end align-items-center">
              <DarkModeToggler />
              <a
                className="btn-find"
                href="#canvasSearch"
                data-bs-toggle="offcanvas"
              >
                <i className="icon-search" />
              </a>
              <a
                href={whatsappChatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tf-btn style-2 animate-hover-btn btn-switch-text md-hide"
              >
                <span>
                  <span className="btn-double-text" data-text="Let's talk!">
                    Let's talk!
                  </span>
                </span>
              </a>
              <div
                className="mobile-button d-xl-none"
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
            </div>
          </div>
        </div>
      </div>
      {/* End header-menu */}
    </header>
  );
}
