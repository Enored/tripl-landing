import { Link } from "react-router-dom";

type SiteLogoProps = {
  className?: string;
  to?: string;
};

export default function SiteLogo({ className = "", to = "/" }: SiteLogoProps) {
  return (
    <Link to={to} className={`site-logo ${className}`.trim()} aria-label="tripl home">
      <span className="brand-logo">
        <span className="brand-trip">trip</span>
        <span className="brand-l">l</span>
        <span className="brand-dot">.</span>
      </span>
    </Link>
  );
}
