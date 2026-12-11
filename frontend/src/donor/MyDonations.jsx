import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { foodAPI, requestAPI } from "../services/api";
import {
  AlertWheatIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  BarnCrateIcon,
  CategoryFoodIcon,
  ChevronDownIcon,
  PlusIcon,
  SeedlingHeartIcon,
  SproutLeafIcon,
  SunCheckIcon
} from "../components/FarmIcons";

const filters = ["all", "available", "requested", "completed"];

function formatDate(date) {
  if (!date) return "Date not added";
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime())
    ? "Date not added"
    : parsed.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

function MyDonations() {
  const [foods, setFoods] = useState([]);
  const [requests, setRequests] = useState([]);
  const [filter, setFilter] = useState("all");
  const [expandedId, setExpandedId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingRequest, setUpdatingRequest] = useState(null);

  const loadDonations = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [response, requestResponse] = await Promise.all([foodAPI.mine(), requestAPI.mine()]);
      const data = response.data?.foods || response.data;
      setFoods(Array.isArray(data) ? data : []);
      setRequests(Array.isArray(requestResponse.data) ? requestResponse.data : []);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "We couldn't load your donations. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadDonations(); }, [loadDonations]);

  async function updateRequest(requestId, status) {
    setUpdatingRequest(requestId);
    try {
      await requestAPI.updateStatus(requestId, status);
      await loadDonations();
    } catch (requestError) {
      window.alert(requestError.response?.data?.message || "Could not update this request. Please try again.");
    } finally {
      setUpdatingRequest(null);
    }
  }

  const counts = useMemo(() => ({
    all: foods.length,
    available: foods.filter(food => (food.status || "available").toLowerCase() === "available").length,
    requested: foods.filter(food => ["requested", "approved"].includes((food.status || "").toLowerCase())).length,
    completed: foods.filter(food => (food.status || "").toLowerCase() === "completed").length
  }), [foods]);

  const visibleFoods = foods.filter(food => {
    const status = (food.status || "available").toLowerCase();
    return filter === "all" || status === filter || (filter === "requested" && status === "approved");
  });

  return (
    <section className="donations-page">
      <header className="donations-hero">
        <div className="donations-hero-copy">
          <span className="eyebrow-pill"><span className="pulse-dot" /> YOUR KINDNESS IN ACTION</span>
          <h1>My donations<span className="title-period">.</span></h1>
          <p>Every meal you share helps build a more caring community. Here’s how your donations are doing.</p>
        </div>
        <Link to="/donor/add-food" className="donations-add-button"><PlusIcon size={16} /> Donate food</Link>
        <div className="hero-orbit orbit-one" aria-hidden="true" />
        <div className="hero-orbit orbit-two" aria-hidden="true" />
      </header>

      <div className="donation-summary" aria-label="Donation summary">
        <div className="summary-card summary-total"><span className="farm-icon-badge summary-icon" aria-hidden="true"><BarnCrateIcon size={24} /></span><div><span>Total shared</span><strong>{counts.all}</strong></div><small>donations</small></div>
        <div className="summary-card summary-available"><span className="farm-icon-badge farm-icon-sage summary-icon" aria-hidden="true"><SproutLeafIcon size={24} /></span><div><span>Ready to collect</span><strong>{counts.available}</strong></div><small>available</small></div>
        <div className="summary-card summary-complete"><span className="farm-icon-badge farm-icon-clay summary-icon" aria-hidden="true"><SunCheckIcon size={24} /></span><div><span>Meals delivered</span><strong>{counts.completed}</strong></div><small>completed</small></div>
      </div>

      <section className="donation-library">
        <div className="library-heading">
          <div><span className="section-kicker">YOUR FOOD LIBRARY</span><h2>Donation activity</h2></div>
          <span className="library-total">{counts.all} {counts.all === 1 ? "donation" : "donations"}</span>
        </div>

        <div className="donation-filters" role="group" aria-label="Filter donations">
          {filters.map(item => (
            <button key={item} type="button" className={filter === item ? "filter-chip active" : "filter-chip"} onClick={() => setFilter(item)} aria-pressed={filter === item}>
              {item === "all" ? "All" : item === "requested" ? "In progress" : item[0].toUpperCase() + item.slice(1)}
              <span>{counts[item]}</span>
            </button>
          ))}
        </div>

        {loading ? (
          <div className="donations-state"><span className="loading-orbit" /><h3>Gathering your donations</h3><p>Just a moment…</p></div>
        ) : error ? (
          <div className="donations-state state-error"><span className="farm-icon-badge farm-icon-clay state-illustration" aria-hidden="true"><AlertWheatIcon size={24} /></span><h3>We couldn’t load your donations</h3><p>{error}</p><button type="button" className="retry-button" onClick={loadDonations}>Try again</button></div>
        ) : visibleFoods.length === 0 ? (
          <div className="donations-state"><span className="farm-icon-badge farm-icon-sage state-illustration" aria-hidden="true"><SeedlingHeartIcon size={26} /></span><h3>{foods.length ? "Nothing in this filter yet" : "Your first donation starts here"}</h3><p>{foods.length ? "Choose another status to see your donations." : "Share surplus food with a nearby organization and help a meal go further."}</p>{!foods.length && <Link className="empty-donation-button" to="/donor/add-food">Add a donation <ArrowRightIcon size={15} /></Link>}</div>
        ) : (
          <div className="donation-tiles">
            {visibleFoods.map((food, index) => {
              const id = food._id || food.id || `${food.foodName}-${index}`;
              const status = (food.status || "available").toLowerCase();
              const expanded = expandedId === id;
              const coordinates = food.pickupCoordinates;
              const mapLink = coordinates && Number.isFinite(Number(coordinates.latitude)) && Number.isFinite(Number(coordinates.longitude))
                ? `https://www.google.com/maps?q=${coordinates.latitude},${coordinates.longitude}` : null;
              const foodRequests = requests.filter(request => String(request.foodDonation?._id || request.foodDonation) === String(id));
              const latestRequest = foodRequests[0];
              const requestStatus = String(latestRequest?.status || "pending").toLowerCase();
              const progressMessage = latestRequest ? ({
                pending: `${latestRequest.ngo?.organizationName || latestRequest.ngo?.name || "An NGO"} requested this donation. Review their details below.`,
                approved: `Pickup approved for ${latestRequest.ngo?.organizationName || latestRequest.ngo?.name || "the NGO"}. They can now arrange collection.`,
                collected: `${latestRequest.ngo?.organizationName || latestRequest.ngo?.name || "The NGO"} has collected this donation.`,
                completed: `Donation delivered to ${latestRequest.ngo?.organizationName || latestRequest.ngo?.name || "the NGO"}. Thank you for sharing!`,
                rejected: "The request was declined. This donation can be requested by another NGO while it remains available."
              }[requestStatus] || "An NGO has requested this donation.") : null;
              return (
                <article className={`donation-tile${expanded ? " is-expanded" : ""}`} key={id} style={{ "--tile-index": index }}>
                  <button type="button" className="tile-main" aria-expanded={expanded} aria-controls={`donation-detail-${id}`} onClick={() => setExpandedId(expanded ? null : id)}>
                    <span className="farm-icon-badge farm-icon-sage tile-food-icon" aria-hidden="true">{status === "completed" ? <SunCheckIcon size={22} /> : <CategoryFoodIcon category={food.category} size={22} />}</span>
                    <span className="tile-main-copy"><span className="tile-category">{food.category || "Shared food"}</span><strong>{food.foodName || food.name || "Food donation"}</strong><small>{food.quantity} {food.unit || "portions"} <i>·</i> added {formatDate(food.createdAt)}</small></span>
                    <span className={`status-pill status-${status}`}>{status}</span>
                    <span className={`tile-chevron${expanded ? " turned" : ""}`} aria-hidden="true"><ChevronDownIcon size={18} /></span>
                  </button>
                  <div className={`tile-details${expanded ? " visible" : ""}`} id={`donation-detail-${id}`}>
                    {expanded && <div className="tile-detail-grid">
                      <div><span>Category</span><strong>{food.category || "Not specified"}</strong></div>
                      <div><span>Quantity</span><strong>{food.quantity} {food.unit || "portions"}</strong></div>
                      <div><span>Pickup area</span><strong>{[food.area, food.city].filter(Boolean).join(", ") || "Not specified"}</strong></div>
                      <div><span>Expires</span><strong>{formatDate(food.expiryDate)}</strong></div>
                      {progressMessage && <div className={`donation-progress progress-${requestStatus}`}><span>{requestStatus === "completed" ? "Donation delivered" : requestStatus === "collected" ? "Collected by NGO" : requestStatus === "approved" ? "Pickup arranged" : requestStatus === "pending" ? "NGO request received" : "Request update"}</span><strong>{progressMessage}</strong></div>}
                      {food.description && <p className="tile-description">{food.description}</p>}
                      {foodRequests.map(request => <div className="tile-contact" key={request._id}><span>Request from {request.ngo?.organizationName || request.ngo?.name || "NGO"}</span><strong>{[request.ngo?.name, request.ngo?.phone, request.ngo?.email, request.ngo?.address].filter(Boolean).join(" · ") || "NGO contact details unavailable"}</strong><small>Request status: {request.status || "pending"} · {request.requestedQuantity} {food.unit || "units"}</small>{request.status === "pending" && <div className="request-actions"><button type="button" className="request-approve" disabled={updatingRequest === request._id} onClick={() => updateRequest(request._id, "approved")}>{updatingRequest === request._id ? "Saving…" : "Approve pickup"}</button><button type="button" className="request-decline" disabled={updatingRequest === request._id} onClick={() => updateRequest(request._id, "rejected")}>Decline</button></div>}</div>)}
                      {mapLink && <a href={mapLink} target="_blank" rel="noreferrer" className="tile-map-link">View pickup point <ArrowUpRightIcon size={14} /></a>}
                    </div>}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <aside className="gratitude-note"><SeedlingHeartIcon size={18} /><p>Thank you for turning good food into a little more hope.</p><SproutLeafIcon size={18} /></aside>
    </section>
  );
}

export default MyDonations;
