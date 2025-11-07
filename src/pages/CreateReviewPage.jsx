import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function CreateReviewPage() {
  const [selectedSite, setSelectedSite] = useState("");
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [bookingId, setBookingId] = useState("");

  const sites = [
    { name: "Fort Canning Park", lat: 1.2956, lng: 103.8455 },
    { name: "Raffles Hotel", lat: 1.294, lng: 103.8553 },
    { name: "National Museum", lat: 1.2966, lng: 103.8485 },
    { name: "Singapore River", lat: 1.2897, lng: 103.8465 },
  ];

  const handleSubmit = () => {
    if (!selectedSite || !comment || rating === 0) {
      alert("Please select a site, enter a review, and set a rating!");
      return;
    }

    const payload = {
      booking_id: bookingId || "b1",
      user_id: "u1",
      property_id: selectedSite,
      rating,
      comment,
    };

    fetch("http://127.0.0.1:5000/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then((res) => res.json())
      .then(() => {
        alert("Review submitted!");
        setSelectedSite("");
        setRating(0);
        setComment("");
        setBookingId("");
      });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🏛 Create New Heritage Review</h2>

      <input
        type="text"
        placeholder="Booking ID"
        value={bookingId}
        onChange={(e) => setBookingId(e.target.value)}
        style={{ display: "block", marginBottom: "10px" }}
      />

      <select
        value={selectedSite}
        onChange={(e) => setSelectedSite(e.target.value)}
      >
        <option value="">-- Select a heritage site --</option>
        {sites.map((site) => (
          <option key={site.name} value={site.name}>
            {site.name}
          </option>
        ))}
      </select>

      <div style={{ marginTop: "10px" }}>
        {[1, 2, 3, 4, 5].map((num) => (
          <button
            key={num}
            style={{
              color: num <= rating ? "gold" : "gray",
              border: "none",
              background: "transparent",
              fontSize: "20px",
            }}
            onClick={() => setRating(num)}
          >
            ★
          </button>
        ))}
      </div>

      <textarea
        placeholder="Enter your review"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        style={{
          display: "block",
          width: "300px",
          height: "80px",
          marginTop: "10px",
        }}
      />

      <button
        onClick={handleSubmit}
        style={{ marginTop: "10px", background: "green", color: "white" }}
      >
        Submit Review
      </button>

      <h3 style={{ marginTop: "30px" }}>🗺 Historic Sites Map</h3>
      <div style={{ height: "400px", width: "100%" }}>
        <MapContainer
          center={[1.29027, 103.851959]}
          zoom={13}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {sites.map((site) => (
            <Marker key={site.name} position={[site.lat, site.lng]}>
              <Popup>{site.name}</Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}

export default CreateReviewPage;
