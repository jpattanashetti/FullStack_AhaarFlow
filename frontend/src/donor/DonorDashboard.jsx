
import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { foodAPI, requestAPI } from "../services/api";
import NotificationCenter from "../components/NotificationCenter";
import { useAuth } from "../context/AuthContext";
import {
  BarnCrateIcon,
  CategoryFoodIcon,
  HarvestBasketIcon,
  PlusIcon,
  SeedlingHeartIcon,
  SproutLeafIcon,
  SunCheckIcon,
  SundialClockIcon
} from "../components/FarmIcons";

function DonorDashboard() {
  const { user } = useAuth();
  const [foods, setFoods] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingRequest, setUpdatingRequest] = useState(null);

  useEffect(() => {
    loadFoods();
  }, []);

  async function loadFoods() {
    try {
      const [response, requestResponse] = await Promise.all([foodAPI.mine(), requestAPI.mine()]);
      const data = response.data;

      setFoods(
        Array.isArray(data.foods)
          ? data.foods
          : Array.isArray(data)
          ? data
          : []
      );
      setRequests(Array.isArray(requestResponse.data) ? requestResponse.data : []);
    } catch (error) {
      console.log("Error loading donations:", error);
    } finally {
      setLoading(false);
    }
  }

  async function respondToRequest(requestId, status) {
    setUpdatingRequest(requestId);
    try {
      await requestAPI.updateStatus(requestId, status);
      await loadFoods();
    } catch (error) {
      window.alert(error.response?.data?.message || "Could not update this request. Please try again.");
    } finally {
      setUpdatingRequest(null);
    }
  }

  const pendingRequests = requests.filter(request => request.status === "pending");

  const available = foods.filter(
    food => String(food.status).toLowerCase() === "available"
  ).length;

  const completed = foods.filter(
    food => String(food.status).toLowerCase() === "completed"
  ).length;

  if (!user || user.role !== "donor" || !localStorage.getItem("ahaarflow_token")) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className={`donor-dashboard${completed > 0 ? " delivery-completed" : ""}`}>

      <section className="dashboard-welcome">
        <div>
          <span className="dashboard-tag">FOOD DONOR PORTAL</span>
          <h1>Donor Dashboard</h1>
          <p>Welcome! Your kindness can make a difference in someone's life.</p>
        </div>

        <div className="farm-icon-badge dashboard-welcome-icon" aria-hidden="true">
          <HarvestBasketIcon size={46} />
        </div>
      </section>

      <NotificationCenter />

      {pendingRequests.length > 0 && <section className="incoming-requests">
        <header><div><span className="ngo-section-kicker">ACTION NEEDED</span><h2>NGOs want to collect your food</h2><p>Review who is requesting each donation, then approve or decline.</p></div><span className="ngo-total-badge">{pendingRequests.length} pending</span></header>
        <div className="incoming-request-list">{pendingRequests.map(request => {
          const food = request.foodDonation || {};
          const ngo = request.ngo || {};
          return <article className="incoming-request-card" key={request._id}>
            <div className="farm-icon-badge farm-icon-sage incoming-food-icon" aria-hidden="true">
              <CategoryFoodIcon category={food.category} size={24} />
            </div>
            <div className="incoming-request-copy"><span>{food.category || "Food donation"} · {request.requestedQuantity} {food.unit || "units"}</span><h3>{food.foodName || "Food donation"}</h3><p><strong>{ngo.organizationName || ngo.name || "NGO"}</strong>{[ngo.phone, ngo.email, ngo.address].filter(Boolean).map(detail => <small key={detail}>{detail}</small>)}</p></div>
            <div className="request-actions"><button className="request-approve" type="button" disabled={updatingRequest === request._id} onClick={() => respondToRequest(request._id, "approved")}>{updatingRequest === request._id ? "Saving…" : "Approve pickup"}</button><button className="request-decline" type="button" disabled={updatingRequest === request._id} onClick={() => respondToRequest(request._id, "rejected")}>Decline</button></div>
          </article>;
        })}</div>
      </section>}

      <section className="dashboard-stats">

        <div className="dashboard-stat-card total-stat">
          <div className="farm-icon-badge stat-icon" aria-hidden="true"><BarnCrateIcon size={28} /></div>
          <div>
            <p>Total Donations</p>
            <h2>{foods.length}</h2>
            <span>All your donations</span>
          </div>
        </div>

        <div className="dashboard-stat-card available-stat">
          <div className="farm-icon-badge farm-icon-sage stat-icon" aria-hidden="true"><SproutLeafIcon size={28} /></div>
          <div>
            <p>Available Food</p>
            <h2>{available}</h2>
            <span>Ready for requests</span>
          </div>
        </div>

        <div className="dashboard-stat-card completed-stat">
          <div className="farm-icon-badge farm-icon-clay stat-icon" aria-hidden="true"><SunCheckIcon size={28} /></div>
          <div>
            <p>Completed</p>
            <h2>{completed}</h2>
            <span>Successfully completed</span>
          </div>
        </div>

      </section>

      <section className="dashboard-action">
        <div>
          <h2>Share a meal with your community</h2>
          <p>Have extra food? Donate it and help someone in need.</p>
        </div>

        <Link to="/donor/add-food" className="add-donation-btn">
          <PlusIcon size={16} /> Add Food Donation
        </Link>
      </section>

      <section className="recent-donations">

        <div className="recent-heading">
          <div>
            <h2>Recent Donations</h2>
            <p>Keep track of your food donations.</p>
          </div>

          <span className="donation-count">
            {foods.length} Donations
          </span>
        </div>

        {loading ? (
          <div className="empty-donations">
            <span className="farm-icon-badge empty-donations-icon" aria-hidden="true"><SundialClockIcon size={28} /></span>
            <h3>Loading donations...</h3>
          </div>
        ) : foods.length === 0 ? (
          <div className="empty-donations">
            <span className="farm-icon-badge empty-donations-icon" aria-hidden="true"><HarvestBasketIcon size={30} /></span>
            <h3>No donations added yet</h3>
            <p>Your food donations will appear here once you add them.</p>
            <Link to="/donor/add-food" className="empty-add-btn">
              Add Your First Donation
            </Link>
          </div>
        ) : (
          <div className="donation-list">
            {foods.map(food => (
              <div className="donation-card" key={food._id}>
                <div className="farm-icon-badge farm-icon-sage donation-food-icon" aria-hidden="true">
                  <CategoryFoodIcon category={food.category} size={24} />
                </div>

                <div className="donation-details">
                  <h3>{food.foodName || food.name || "Food Donation"}</h3>
                  <p>Quantity: {food.quantity}</p>
                </div>

                <span
                  className={`donation-status ${String(food.status || "available").toLowerCase()}`}
                >
                  {{ available: "Available for NGOs", requested: "NGO requested · awaiting your review", approved: "Pickup approved", completed: "Delivered to NGO", expired: "Expired" }[String(food.status || "available").toLowerCase()] || food.status || "Available"}
                </span>
              </div>
            ))}
          </div>
        )}

      </section>

      <section className="dashboard-motivation">
        <SeedlingHeartIcon size={20} />
        <p>Thank you for helping fresh food reach local communities.</p>
      </section>

    </div>
  );
}

export default DonorDashboard;
