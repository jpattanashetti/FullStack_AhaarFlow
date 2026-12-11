
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { foodAPI } from "../services/api";
import MapPicker from "../components/MapPicker";
import {
  AlertWheatIcon,
  CheckLeafIcon,
  CompassMapIcon,
  FieldPinIcon,
  FreshProduceIcon,
  HarvestBasketIcon,
  SundialClockIcon
} from "../components/FarmIcons";

function AddFood() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    foodName: "",
    description: "",
    quantity: "",
    unit: "plates",
    category: "Cooked food",
    expiryDate: "",
    city: "",
    area: "",
    pickupLocation: "",
    pickupCoordinates: null
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setForm(previous => ({
      ...previous,
      [name]: value
    }));
  }

  function handleMapLocation(location) {
    setForm(previous => ({
      ...previous,
      city: location.city || previous.city,
      area: location.area || previous.area,
      pickupLocation:
        location.pickupLocation || previous.pickupLocation,
      pickupCoordinates: location.pickupCoordinates
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (loading) return;

    if (
      !form.foodName.trim() ||
      !form.quantity ||
      Number(form.quantity) <= 0 ||
      !form.expiryDate ||
      !form.city.trim() ||
      !form.area.trim() ||
      !form.pickupLocation.trim() ||
      !form.pickupCoordinates
    ) {
      setMessageType("error");
      setMessage(
        "Please complete all required fields and select a location on the map."
      );
      return;
    }

    const expiryTime = new Date(form.expiryDate);

    if (
      Number.isNaN(expiryTime.getTime()) ||
      expiryTime.getTime() <= Date.now()
    ) {
      setMessageType("error");
      setMessage(
        "Please select a valid future expiry date and time."
      );
      return;
    }

    try {
      setLoading(true);
      setMessage("");
      setMessageType("");

      const donationData = {
        ...form,
        quantity: Number(form.quantity),
        expiryDate: expiryTime.toISOString()
      };

      await foodAPI.create(donationData);

      setMessageType("success");
      setMessage("Donation shared successfully! NGOs can now see it and request a pickup. We’ll let you know when an NGO responds.");

      setTimeout(() => {
        navigate("/donor/my-donations");
      }, 1500);

    } catch (error) {
      console.error("Donation Error:", error);
      console.error("Server Response:", error.response?.data);

      setMessageType("error");
      setMessage(
        error.response?.data?.message ||
        "Unable to add food donation. Please try again."
      );

    } finally {
      setLoading(false);
    }
  }

  const minDateTime = new Date(
    Date.now() - new Date().getTimezoneOffset() * 60000
  )
    .toISOString()
    .slice(0, 16);

  return (
    <div className="add-food-page">

      {/* Page Heading */}
      <div className="add-food-heading">
        <span className="add-food-tag">
          MAKE A DIFFERENCE TODAY
        </span>

        <h1>Share a food donation</h1>

        <p>
          Your little contribution can bring a big smile.
          Add your food donation and help someone in need.
        </p>
      </div>

      <figure className="add-food-photo-banner">
        <img src="https://images.unsplash.com/photo-1593113616828-6f22bca04804?auto=format&fit=crop&w=1800&q=86" alt="Volunteers carefully packing donated food for local families" loading="lazy" />
        <figcaption><span>GOOD FOOD, SHARED WITH CARE</span><strong>Your donation can make someone’s day.</strong><small>Photo by <a href="https://unsplash.com/photos/people-packing-food-in-plastic-bags-qvzjG2pF4bE" target="_blank" rel="noreferrer">Joel Muniz on Unsplash</a></small></figcaption>
      </figure>

      {/* Form Card */}
      <div className="add-food-card">

        <div className="add-food-card-header">
          <div className="farm-icon-badge add-food-header-icon" aria-hidden="true">
            <HarvestBasketIcon size={28} />
          </div>

          <div>
            <h2>Add Food Donation</h2>
            <p>
              Enter the details of the food you want to donate.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="add-food-form"
        >

          {/* FOOD DETAILS */}
          <div className="food-form-section">

            <div className="food-section-heading">
              <span className="farm-icon-badge farm-icon-sage food-section-icon" aria-hidden="true">
                <FreshProduceIcon size={22} />
              </span>

              <div>
                <h3>Food Details</h3>
                <p>
                  Tell us about the food you are sharing.
                </p>
              </div>
            </div>

            <div className="food-form-field">
              <label>
                Food Name <span>*</span>
              </label>

              <input
                type="text"
                name="foodName"
                placeholder="Example: Rice and Curry"
                value={form.foodName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="food-form-field">
              <label>Description</label>

              <textarea
                name="description"
                placeholder="Describe the food, ingredients or other useful details..."
                value={form.description}
                onChange={handleChange}
                rows="3"
              />
            </div>

            <div className="food-form-grid">

              <div className="food-form-field">
                <label>
                  Quantity <span>*</span>
                </label>

                <input
                  type="number"
                  name="quantity"
                  placeholder="Example: 20"
                  min="1"
                  value={form.quantity}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="food-form-field">
                <label>Unit</label>

                <select
                  name="unit"
                  value={form.unit}
                  onChange={handleChange}
                >
                  <option value="plates">Plates</option>
                  <option value="kg">Kilograms</option>
                  <option value="packets">Packets</option>
                  <option value="boxes">Boxes</option>
                </select>
              </div>

            </div>

            <div className="food-form-field">
              <label>
                Food Category <span>*</span>
              </label>

              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                required
              >
                <option>Cooked food</option>
                <option>Fruits</option>
                <option>Vegetables</option>
                <option>Packaged food</option>
                <option>Bakery</option>
                <option>Other</option>
              </select>
            </div>

          </div>

          <div className="food-form-divider" />

          {/* EXPIRY DETAILS */}
          <div className="food-form-section">

            <div className="food-section-heading">
              <span className="farm-icon-badge food-section-icon" aria-hidden="true">
                <SundialClockIcon size={22} />
              </span>

              <div>
                <h3>Food Expiry Details</h3>
                <p>
                  Help us make sure the food is collected on time.
                </p>
              </div>
            </div>

            <div className="food-form-field">
              <label>
                Food Expiry Date and Time <span>*</span>
              </label>

              <input
                type="datetime-local"
                name="expiryDate"
                value={form.expiryDate}
                onChange={handleChange}
                min={minDateTime}
                required
              />

              <small>
                Select the exact date and time before which
                the food should be collected.
              </small>
            </div>

          </div>

          <div className="food-form-divider" />

          {/* PICKUP LOCATION */}
          <div className="food-form-section">

            <div className="food-section-heading">
              <span className="farm-icon-badge farm-icon-clay food-section-icon" aria-hidden="true">
                <FieldPinIcon size={22} />
              </span>

              <div>
                <h3>Pickup Location</h3>
                <p>
                  Choose where the NGO can collect the donation.
                </p>
              </div>
            </div>

            <div className="map-instruction">
              <CompassMapIcon size={18} />
              Click on the map to select your food pickup point.
            </div>

            <div className="food-map-container">
              <MapPicker
                onLocationSelect={handleMapLocation}
              />
            </div>

            <div className="food-form-field">
              <label>
                City <span>*</span>
              </label>

              <input
                type="text"
                name="city"
                placeholder="Enter your city"
                value={form.city}
                onChange={handleChange}
                required
              />
            </div>

            <div className="food-form-field">
              <label>
                Area / Locality <span>*</span>
              </label>

              <input
                type="text"
                name="area"
                placeholder="Example: Vijayanagar"
                value={form.area}
                onChange={handleChange}
                required
              />
            </div>

            <div className="food-form-field">
              <label>
                Complete Pickup Address <span>*</span>
              </label>

              <textarea
                name="pickupLocation"
                placeholder="Enter building name, street, landmark and complete address"
                value={form.pickupLocation}
                onChange={handleChange}
                rows="3"
                required
              />
            </div>

            {form.pickupCoordinates && (
              <div className="coordinates-box">

                <FieldPinIcon size={22} />

                <div>
                  <strong>Pickup point selected</strong>

                  <p>
                    Latitude:{" "}
                    {form.pickupCoordinates.latitude.toFixed(6)}
                  </p>

                  <p>
                    Longitude:{" "}
                    {form.pickupCoordinates.longitude.toFixed(6)}
                  </p>
                </div>

              </div>
            )}

          </div>

          {/* MESSAGE */}
          {message && (
            <div
              className={`food-form-message ${messageType}`}
            >
              {messageType === "success" ? <CheckLeafIcon size={16} /> : <AlertWheatIcon size={16} />}
              {message}
            </div>
          )}

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            className="food-submit-button"
            disabled={loading}
          >
            {loading
              ? "Submitting Donation..."
              : "Submit donation"}
          </button>

          <p className="food-form-note">
            Thank you for being a part of the AhaarFlow community.
          </p>

        </form>
      </div>

    </div>
  );
}

export default AddFood;
