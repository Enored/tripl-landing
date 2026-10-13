import Reveal from "@/components/common/Reveal";
import { whatsappChatUrl } from "@/data/socialPills";

export default function Cta() {
  return (
    <div className="section-cta text-center tf-spacing-1">
      <div className="tf-container">
        <Reveal>
          <h1 className="mb_20">Tell us where. We'll work out how.</h1>
          <p>
            Your first itinerary lands in your inbox within 24 hours, built by
            <br />
            a trip designer who lives on the island.
          </p>
          <a
            href={whatsappChatUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tf-btn btn-switch-text animate-hover-btn mx-auto"
          >
            <span>
              <span className="btn-double-text" data-text="Build My Journey">
                Build My Journey
              </span>
            </span>
          </a>
        </Reveal>
      </div>
    </div>
  );
}
