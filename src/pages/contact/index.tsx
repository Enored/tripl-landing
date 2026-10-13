import { Link } from "react-router-dom";

import Contact from "@/components/contact/Contact";
import Map from "@/components/contact/Map";
import Footer1 from "@/components/footers/Footer1";
import Header1 from "@/components/headers/Header1";

import MetaComponent from "@/components/common/MetaComponent";
const contactItems = [
  {
    title: "Address:",
    lines: ["42 Galle Face Terrace", "Colombo 03, Sri Lanka"],
  },
  {
    title: "Information:",
    lines: [
      "+94 76 123 4567",
      <a key="email" href="#" className="link">
        hello@triplvoyage.com
      </a>,
    ],
  },
  {
    title: "Opentime:",
    lines: ["Every day: 08:00 - 22:00", "On call across your trip"],
  },
  {
    title: "Our Social Media:",
    socialIcons: [
      { href: "#", className: "icon-XLogo" },
      {
        href: "https://www.facebook.com/triplvoyage/",
        className: "icon-FacebookLogo",
      },
      { href: "#", className: "icon-PinterestLogo" },
      {
        href: "https://www.instagram.com/triplvoyage/",
        className: "icon-InstagramLogo",
      },
    ],
  },
];
const metadata = {
  title: "Contact TRIPL || Start Planning Your Sri Lanka Journey",
  description:
    "Tell us your dates and what you want to do. A trip designer in Colombo will reply within 24 hours.",
};
export default function ContactPage() {
  return (
    <>
      {" "}
      <MetaComponent meta={metadata} />
      <Header1 />
      <div className="bg-surface2-color">
        <div className="tf-container">
          <ul className="breadcrumb text-caption-1 text_on-surface-color">
            <li>
              <Link to={`/`} className="link">
                Home
              </Link>
            </li>
            <li>Contact Us</li>
          </ul>
        </div>
      </div>
      <div className="main-content">
        <div className="section-contact">
          <div className="tf-container tf-spacing-1">
            {/*.map */}
            <div className="map-box position-relative">
              <div id="map">
                <Map />
              </div>
            </div>
            {/*/.map */}
            <div className="row">
              <div className="col-lg-5">
                <div className="box-about">
                  <div className="heading-section mb_32">
                    <h2 className="mb_16">Let's Plan Your Journey</h2>
                    <p>
                      Tell us your dates, your pace and what you'd hate to
                      miss. A trip designer replies within 24 hours.
                    </p>
                  </div>
                  <div className="list-info tf-grid-layout md-col-2">
                    {contactItems.map((item, index) => (
                      <div key={index} className="item">
                        <h5
                          className={
                            item.title === "Our Social Media:"
                              ? "mb_16"
                              : "mb_12"
                          }
                        >
                          {item.title}
                        </h5>
                        {item.lines &&
                          item.lines.map((line, i) => (
                            <p key={i} className="text-body-1">
                              {line}
                            </p>
                          ))}
                        {item.socialIcons && (
                          <ul className="tf-social d-flex style-1">
                            {item.socialIcons.map((icon, i) => (
                              <li key={i}>
                                <a
                                  href={icon.href}
                                  {...(icon.href.startsWith("http")
                                    ? {
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                      }
                                    : {})}
                                  className={icon.className}
                                />
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="col-lg-6 offset-lg-1">
                <div className="heading-section mb_32">
                  <h2 className="mb_16">Build My Journey</h2>
                  <p>Use the form below and we'll start on your itinerary.</p>
                </div>
                <Contact />
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer1 />
    </>
  );
}
