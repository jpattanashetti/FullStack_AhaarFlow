
import { Link } from "react-router-dom";
import {
  ArrowRightIcon,
  BarnCrateIcon,
  FarmSoupPotIcon,
  HarvestBasketIcon,
  NgoCommunityIcon,
  SeedlingHeartIcon,
  SproutLeafIcon
} from "../components/FarmIcons";

function Home() {
  return (
    <div className="home-page">

      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-tag">
            <SproutLeafIcon size={16} />
            Food shared. Communities strengthened.
          </span>

          <h1>
            Share Food,
            <br />
            <span>Spread Hope.</span>
          </h1>

          <p>
            AhaarFlow connects food donors with NGOs to reduce
            food waste and feed people in need. Every meal shared
            brings a smile to someone's life.
          </p>

          <div className="hero-buttons">
            <Link to="/register" className="primary-btn">
              Get Started <ArrowRightIcon size={16} />
            </Link>

            <Link to="/login" className="secondary-btn">
              Login
            </Link>
          </div>

          <div className="hero-stats">
            <div>
              <h3>01</h3>
              <p>Reduce food waste</p>
            </div>

            <div>
              <h3>02</h3>
              <p>Coordinate donations</p>
            </div>

            <div>
              <h3>03</h3>
              <p>Support communities</p>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1762965619761-e5bee9d18e50?auto=format&fit=crop&w=1800&q=88"
            alt="Colorful fresh fruits and vegetables ready to be shared"
            fetchPriority="high"
            decoding="async"
          />
          <div className="image-message">
            <span className="farm-icon-badge image-message-badge" aria-hidden="true">
              <HarvestBasketIcon size={26} />
            </span>
            <div>
              <h4>Share a Meal</h4>
              <p>Connect fresh surplus food with local needs.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="how-section">
        <div className="section-heading">
          <span>OUR MISSION</span>
          <h2>How AhaarFlow Works</h2>
          <p>
            A simple way to turn surplus harvest and meals into hope.
            Join us and become part of the change.
          </p>
        </div>

        <div className="feature-container">

          <div className="feature-card">
            <img className="feature-photo" src="https://images.unsplash.com/photo-1762965619761-e5bee9d18e50?auto=format&fit=crop&w=900&q=82" alt="Fresh colorful produce at a market" loading="lazy" />
            <div className="feature-icon farm-icon-badge" aria-hidden="true">
              <FarmSoupPotIcon size={28} />
            </div>
            <h3>Donate Food</h3>
            <p>
              Food donors can share surplus food instead
              of letting it go to waste.
            </p>
          </div>

          <div className="feature-card">
            <img className="feature-photo" src="https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?auto=format&fit=crop&w=900&q=82" alt="Volunteers preparing food donations" loading="lazy" />
            <div className="feature-icon farm-icon-badge farm-icon-sage" aria-hidden="true">
              <BarnCrateIcon size={28} />
            </div>
            <h3>Request Food</h3>
            <p>
              NGOs can discover available donations and
              request food for people in need.
            </p>
          </div>

          <div className="feature-card">
            <img className="feature-photo" src="https://images.unsplash.com/photo-1593113616828-6f22bca04804?auto=format&fit=crop&w=900&q=82" alt="Community volunteers packing food for distribution" loading="lazy" />
            <div className="feature-icon farm-icon-badge farm-icon-clay" aria-hidden="true">
              <NgoCommunityIcon size={28} />
            </div>
            <h3>Help People</h3>
            <p>
              Connect generous donors with communities
              and help make every meal count.
            </p>
          </div>

        </div>
      </section>

      <section className="join-section">
        <div className="farm-icon-badge farm-icon-sage join-badge" aria-hidden="true">
          <SeedlingHeartIcon size={26} />
        </div>
        <h2>Make surplus food go further</h2>
        <p>
          Your little contribution can make a big difference.
          Join AhaarFlow and help build a world with less food waste.
        </p>

        <Link to="/register" className="join-btn">
          Join AhaarFlow <ArrowRightIcon size={16} />
        </Link>
      </section>

    </div>
  );
}

export default Home;
