
import { BrandWheatLogo, SproutLeafIcon } from "./FarmIcons";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <span className="footer-brand-badge" aria-hidden="true">
            <BrandWheatLogo size={24} />
          </span>
          <div>
            <h3>AhaarFlow</h3>
            <p>Connecting farm-fresh surplus food with local communities.</p>
          </div>
        </div>
        <div className="footer-tagline">
          <SproutLeafIcon size={16} />
          <span>From local tables to neighborhood shelters</span>
        </div>
      </div>
      <div className="footer-bottom">
        <p>AhaarFlow © 2026. All rights reserved.</p>
        <p>Cultivating zero-waste communities together.</p>
      </div>
    </footer>
  );
}

export default Footer;
