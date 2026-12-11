import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { foodAPI, requestAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import NotificationCenter from "../components/NotificationCenter";
import {
  AlertWheatIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CategoryFoodIcon,
  CheckLeafIcon,
  DonorUserIcon,
  FieldPinIcon,
  HarvestBasketIcon,
  NgoCommunityIcon,
  SeedlingHeartIcon,
  SproutLeafIcon,
  SundialClockIcon
} from "../components/FarmIcons";

function getTimeLeft(expiryDate, currentTime) {
  const difference = new Date(expiryDate).getTime() - currentTime;
  if (!Number.isFinite(difference) || difference <= 0) return "Expired";
  const days = Math.floor(difference / 86400000);
  const hours = Math.floor((difference / 3600000) % 24);
  const minutes = Math.floor((difference / 60000) % 60);
  const seconds = Math.floor((difference / 1000) % 60);
  return `${days}d ${hours}h ${minutes}m ${seconds}s`;
}

function NGODashboard() {
  const { user } = useAuth();
  const [foods, setFoods] = useState([]);
  const [currentTime, setCurrentTime] = useState(Date.now());
  const [loadingFoodId, setLoadingFoodId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [deliveryFood, setDeliveryFood] = useState("");
  const isNgo = String(user?.role || "").toLowerCase().includes("ngo");

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!isNgo) return;
    getFoods();
  }, [isNgo]);

  async function getFoods() {
    setLoading(true);
    setError("");
    try {
      const response = await foodAPI.getAllForNGO();
      const data = response.data.foods || response.data;
      setFoods(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.response?.data?.message || "Donations could not be loaded. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function requestFood(food) {
    try {
      setLoadingFoodId(food._id);
      const response = await requestAPI.create(food._id, {
        requestedQuantity: food.quantity,
        message: "Food requested through the AhaarFlow NGO dashboard."
      });
      setDeliveryFood(food.foodName || food.name || "your requested food");
      window.setTimeout(() => setDeliveryFood(""), 4200);
      await getFoods();
    } catch (err) {
      window.alert(err.response?.data?.message || err.message || "Unable to request food");
    } finally {
      setLoadingFoodId(null);
    }
  }

  const donations = useMemo(() => foods.map(food => {
    const expiredByDate = !Number.isFinite(new Date(food.expiryDate).getTime()) ||
      new Date(food.expiryDate).getTime() <= currentTime;
    const available = (!food.status || food.status === "available") && !expiredByDate;
    return { food, available };
  }).filter(item => filter === "all" || (filter === "available" ? item.available : !item.available)), [foods, currentTime, filter]);

  if (!user) {
    return (
      <main className="ngo-dashboard">
        <section className="ngo-welcome ngo-gate">
          <span className="ngo-eyebrow">FOOD FORWARD · AHAARFLOW</span>
          <h1>Good food deserves a good next step.</h1>
          <p>Register or sign in with your NGO account to browse local donations and request food for your community.</p>
          <div className="ngo-gate-actions"><Link className="ngo-primary-link" to="/register">Register as an NGO</Link><Link className="ngo-secondary-link" to="/login">Sign in</Link></div>
        </section>
      </main>
    );
  }

  if (!isNgo) {
    return <main className="ngo-dashboard"><section className="ngo-empty"><span className="farm-icon-badge farm-icon-sage ngo-state-icon" aria-hidden="true"><NgoCommunityIcon size={26} /></span><h2>This dashboard is for NGO accounts</h2><p>Register or sign in using an NGO account to browse donations and send food requests.</p><Link className="ngo-primary-link" to="/register">Create an NGO account</Link></section></main>;
  }

  return (
    <main className={`ngo-dashboard${foods.some(food => food.status === "completed") ? " delivery-completed" : ""}`}>
      <section className="ngo-welcome">
        <div className="ngo-welcome-copy"><span className="ngo-eyebrow"><span className="ngo-live-dot" /> COMMUNITY FOOD NETWORK</span><h1>Find good food.<br /><em>Pass it forward.</em></h1><p>Browse fresh donations from nearby donors and request what your community needs.</p></div>
        <div className="ngo-welcome-art"><img src="https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?auto=format&fit=crop&w=900&q=85" alt="Food bank volunteers gathering donated groceries" loading="lazy" /><span aria-hidden="true">FRESH FOOD · REAL IMPACT</span></div>
        <div className="ngo-welcome-note"><SproutLeafIcon size={15} /> Every donation can make a difference.</div>
      </section>

      {deliveryFood && <section className="delivery-runner" role="status" aria-live="polite">
        <div className="delivery-runner-copy"><span className="ngo-section-kicker">REQUEST SENT</span><strong>{deliveryFood} is on its way to your request list.</strong><small>We’ve notified the donor. Your delivery journey starts here.</small></div>
        <span className="delivery-route" aria-hidden="true" />
        <img className="delivery-bike" src="/ngo-delivery-bike.png" alt="" aria-hidden="true" />
      </section>}

      <section className="ngo-listing-section">
        <NotificationCenter />
        <header className="ngo-section-heading"><div><span className="ngo-section-kicker">DONATION BOARD</span><h2>Food near you</h2><p>Food posted by our generous donors.</p></div><div className="ngo-section-actions"><Link className="ngo-requests-link" to="/my-requests">My requests <ArrowUpRightIcon size={14} /></Link><span className="ngo-total-badge">{foods.length} {foods.length === 1 ? "donation" : "donations"}</span></div></header>
        <div className="ngo-filter-bar" role="group" aria-label="Filter donations">
          {[{ id: "all", label: "All donations" }, { id: "available", label: "Available" }, { id: "expired", label: "Expired & unavailable" }].map(option => {
            const count = option.id === "all" ? foods.length : foods.filter(food => {
              const fresh = Number.isFinite(new Date(food.expiryDate).getTime()) && new Date(food.expiryDate).getTime() > currentTime;
              return option.id === "available" ? (!food.status || food.status === "available") && fresh : food.status && food.status !== "available" || !fresh;
            }).length;
            return <button key={option.id} type="button" className={`ngo-filter${filter === option.id ? " active" : ""}`} onClick={() => setFilter(option.id)} aria-pressed={filter === option.id}>{option.label}<span>{count}</span></button>;
          })}
        </div>

        {loading ? <div className="ngo-empty"><span className="ngo-spinner" /><h2>Finding donations</h2><p>Loading the latest food shared by donors…</p></div> : error ? <div className="ngo-empty"><span className="farm-icon-badge farm-icon-clay ngo-state-icon" aria-hidden="true"><AlertWheatIcon size={24} /></span><h2>We couldn't load the donations</h2><p>{error}</p><button className="ngo-primary-link" type="button" onClick={getFoods}>Try again</button></div> : donations.length === 0 ? <div className="ngo-empty"><span className="farm-icon-badge farm-icon-sage ngo-state-icon" aria-hidden="true"><HarvestBasketIcon size={26} /></span><h2>{foods.length ? "Nothing in this view" : "No donations yet"}</h2><p>{foods.length ? "Try another filter to see more donations." : "When donors share food, it will show up here."}</p></div> :
          <div className="ngo-food-grid">{donations.map(({ food, available }) => {
            const coords = food.pickupCoordinates;
            const hasCoordinates = coords && Number.isFinite(Number(coords.latitude)) && Number.isFinite(Number(coords.longitude));
            const mapUrl = hasCoordinates ? `https://www.google.com/maps?q=${coords.latitude},${coords.longitude}` : null;
            return <article className={`ngo-food-card${available ? "" : " is-unavailable"}`} key={food._id}>
              <div className="ngo-card-top"><span className="farm-icon-badge farm-icon-sage ngo-food-illustration" aria-hidden="true"><CategoryFoodIcon category={food.category} size={24} /></span><span className={`ngo-status ${available ? "is-available" : "is-expired"}`}><i />{available ? "Available" : food.status && food.status !== "available" ? food.status : "Expired"}</span></div>
              <div className="ngo-food-title"><span className="ngo-category">{food.category || "Food donation"}</span><h3>{food.foodName || food.name || "Food donation"}</h3><p>{food.description || "Shared with care by a local donor."}</p></div>
              <div className="ngo-food-facts"><div><span>Quantity</span><strong>{food.quantity ?? "—"} {food.unit || ""}</strong></div><div><span>Pickup city</span><strong>{food.city || "Location shared"}</strong></div></div>
              <div className="ngo-pickup"><span className="farm-icon-badge farm-icon-sage ngo-pickup-icon" aria-hidden="true"><FieldPinIcon size={17} /></span><div><span>Pickup location</span><strong>{[food.area, food.pickupLocation || food.pickupAddress || food.address].filter(Boolean).join(" · ") || "Address not provided"}</strong></div></div>
              {food.donor && <div className="ngo-pickup ngo-donor-info"><span className="farm-icon-badge ngo-pickup-icon" aria-hidden="true"><DonorUserIcon size={17} /></span><div><span>Donor information</span><strong>{[food.donor.name, food.donor.phone, food.donor.address].filter(Boolean).join(" · ") || "Donor details unavailable"}</strong></div></div>}
              {mapUrl && <a className="ngo-map-link" href={mapUrl} target="_blank" rel="noopener noreferrer">View pickup on map <ArrowUpRightIcon size={13} /></a>}
              <div className={`ngo-expiry${available ? "" : " is-expired"}`}><SundialClockIcon size={20} /><div><span>{available ? "Time left to collect" : "Donation expired or unavailable"}</span><strong>{available ? getTimeLeft(food.expiryDate, currentTime) : (food.expiryDate ? `Expired ${new Date(food.expiryDate).toLocaleDateString()}` : "No longer available")}</strong></div></div>
              <button className="ngo-request-button" type="button" onClick={() => requestFood(food)} disabled={!available || loadingFoodId === food._id}>{loadingFoodId === food._id ? "Sending request…" : available ? "Request this food" : "Unavailable"}{available ? <ArrowRightIcon size={15} /> : <CheckLeafIcon size={15} />}</button>
            </article>;
          })}</div>}
      </section>
      <footer className="ngo-kind-note"><SeedlingHeartIcon size={17} /><p>Good food, shared with care. Thank you for nourishing your community.</p></footer>
    </main>
  );
}

export default NGODashboard;
