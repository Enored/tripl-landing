import { Link } from "react-router-dom";

export default function About() {
  return (
    <div id="about" className="section-about tf-spacing-4 section">
      <div className="tf-container w-xl">
        <div className="row">
          <div className="col-sm-8">
            <div className="heading-section mb_40">
              <div className="title text-display-2 fw-7 text_on-surface-color font-2 animationtext clip">
                We're TRIPL <br />A Team Of Trip Designers &amp;
                <span className="tf-text s1 cd-words-wrapper">
                  <span className="item-text is-visible">Islanders</span>
                  <span className="item-text is-hidden">Storytellers</span>
                </span>
              </div>
            </div>
            <Link
              to={`/about`}
              className="tf-btn animate-hover-btn btn-switch-text"
            >
              <span>
                <span className="btn-double-text" data-text="About TRIPL">
                  About TRIPL
                </span>
              </span>
            </Link>
          </div>
          <div className="col-sm-4 text-sm-end">
            <div className="text-title fw-7 text_on-surface-color mb_20">
              WHAT WE DO
            </div>
            <ul className="list-work">
              <li className="h4">
                <a href="#" className="link">
                  Custom Itineraries
                </a>
              </li>
              <li className="h4">
                <a href="#" className="link">
                  Guides &amp; Transport
                </a>
              </li>
              <li className="h4">
                <a href="#" className="link">
                  Ground Support
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
