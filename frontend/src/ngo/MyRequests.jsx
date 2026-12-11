import { useCallback, useEffect, useState } from "react";
import { requestAPI } from "../services/api";
import {
  AlertWheatIcon,
  CategoryFoodIcon,
  CheckLeafIcon,
  HarvestBasketIcon,
  SearchSproutIcon,
  SunCheckIcon
} from "../components/FarmIcons";

function MyRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");

  const getRequests = useCallback(async () => {
    setError("");
    try {
      const response = await requestAPI.mine();
      setRequests(Array.isArray(response.data) ? response.data : response.data.requests || []);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to load your requests. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { getRequests(); }, [getRequests]);

  async function updateCollection(requestId, status) {
    setUpdatingId(requestId);
    try {
      await requestAPI.updateCollection(requestId, status);
      await getRequests();
    } catch (requestError) {
      window.alert(requestError.response?.data?.message || "Could not update this request. Please try again.");
    } finally {
      setUpdatingId(null);
    }
  }

  const counts = {
    all: requests.length,
    pending: requests.filter(request => request.status === "pending").length,
    active: requests.filter(request => ["approved", "collected"].includes(request.status)).length,
    completed: requests.filter(request => request.status === "completed").length
  };
  const visibleRequests = requests.filter(request => {
    if (filter === "all") return true;
    if (filter === "active") return ["approved", "collected"].includes(request.status);
    return request.status === filter;
  });

  return <section className="dashboard requests-dashboard">
    <header className="requests-heading"><div><span className="ngo-section-kicker">YOUR PICKUPS</span><h1>My Food Requests</h1><p>Track each request from donor approval through delivery.</p></div><span className="ngo-total-badge">{requests.length} {requests.length === 1 ? "request" : "requests"}</span></header>
    {!loading && !error && requests.length > 0 && <>
      <div className="request-summary-row"><article><span>Total requests</span><strong>{counts.all}</strong></article><article><span>Awaiting donor</span><strong>{counts.pending}</strong></article><article><span>In progress</span><strong>{counts.active}</strong></article><article><span>Delivered</span><strong>{counts.completed}</strong></article></div>
      <div className="request-filter-bar" role="group" aria-label="Filter food requests">{[{id:"all",label:"All"},{id:"pending",label:"Awaiting donor"},{id:"active",label:"In progress"},{id:"completed",label:"Completed"}].map(item=><button type="button" key={item.id} className={filter===item.id?"active":""} onClick={()=>setFilter(item.id)} aria-pressed={filter===item.id}>{item.label}<span>{counts[item.id]}</span></button>)}</div>
    </>}
    {loading ? <div className="ngo-empty"><span className="ngo-spinner" /><h2>Loading your requests</h2><p>Gathering the latest updates…</p></div> : error ? <div className="ngo-empty"><span className="farm-icon-badge farm-icon-clay ngo-state-icon" aria-hidden="true"><AlertWheatIcon size={24} /></span><h2>Requests could not be loaded</h2><p>{error}</p><button className="ngo-primary-link" type="button" onClick={getRequests}>Try again</button></div> : requests.length === 0 ? <div className="ngo-empty"><span className="farm-icon-badge farm-icon-sage ngo-state-icon" aria-hidden="true"><HarvestBasketIcon size={26} /></span><h2>No food requests yet</h2><p>When you request a donation, its pickup status and donor details will appear here.</p></div> : visibleRequests.length === 0 ? <div className="ngo-empty"><span className="farm-icon-badge ngo-state-icon" aria-hidden="true"><SearchSproutIcon size={24} /></span><h2>No requests in this view</h2><p>Choose another status filter to see your requests.</p></div> : <div className="requests-list">{visibleRequests.map(request => {
      const food = request.foodDonation || request.food || {};
      const status = String(request.status || "pending").toLowerCase();
      const foodName = food.foodName || request.foodName || request.name || (food._id ? "Food donation" : "Donation details unavailable");
      const quantity = request.requestedQuantity ?? food.quantity ?? request.quantity;
      return <article className={`request-card${status === "completed" ? " request-card-completed" : ""}`} key={request._id}>
        <div className="request-card-heading"><div className="request-food-heading"><span className="farm-icon-badge farm-icon-sage request-food-mark" aria-hidden="true">{status === "completed" ? <SunCheckIcon size={22} /> : <CategoryFoodIcon category={food.category} size={22} />}</span><div><span className="ngo-category">{food.category || "FOOD DONATION"}</span><h2>{foodName}</h2><p>{quantity ?? "Quantity unavailable"}{quantity != null && ` ${food.unit || "units"}`} · requested {request.createdAt ? new Date(request.createdAt).toLocaleDateString() : "recently"}</p></div></div><span className={`request-status status-${status}`}>{status}</span></div>
        <div className="request-info-grid"><div><span>Donor</span><strong>{request.donor?.name || "Donor"}</strong></div><div><span>Phone</span><strong>{request.donor?.phone || "Not provided"}</strong></div><div><span>Email</span><strong>{request.donor?.email || "Not provided"}</strong></div><div><span>Pickup address</span><strong>{[food.area, food.pickupLocation, food.city].filter(Boolean).join(", ") || request.donor?.address || "Not provided"}</strong></div></div>
        {status === "pending" && <p className="request-next-step">Waiting for the donor to approve this pickup.</p>}
        {status === "approved" && <div className="request-actions ngo-request-actions"><p>The donor approved your pickup. Update the status as your team collects and delivers the food.</p><button className="request-approve" type="button" disabled={updatingId === request._id} onClick={() => updateCollection(request._id, "collected")}>{updatingId === request._id ? "Saving…" : "Mark as collected"}</button></div>}
        {status === "collected" && <div className="request-actions ngo-request-actions"><p>Collection recorded. Once the food has been delivered, mark this request complete.</p><button className="request-approve" type="button" disabled={updatingId === request._id} onClick={() => updateCollection(request._id, "completed")}>{updatingId === request._id ? "Saving…" : "Mark as completed"}</button></div>}
        {status === "completed" && <p className="request-next-step is-complete"><CheckLeafIcon size={15} /> Food delivered — thank you for completing this pickup.</p>}
        {status === "rejected" && <p className="request-next-step is-rejected">The donor declined this request. The donation may become available again.</p>}
      </article>;
    })}</div>}
  </section>;
}

export default MyRequests;
