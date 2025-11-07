import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function ReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [selectedSite, setSelectedSite] = useState("");
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [bookingId, setBookingId] = useState("");
  const [editingId, setEditingId] = useState(null);

  const sites = [
    { name: "Fort Canning Park", lat: 1.2956, lng: 103.8455 },
    { name: "Raffles Hotel", lat: 1.2940, lng: 103.8553 },
    { name: "National Museum", lat: 1.2966, lng: 103.8485 },
    { name: "Singapore River", lat: 1.2897, lng: 103.8465 },
  ];

  // Load reviews
  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/reviews/")
      .then((res) => res.json())
      .then((data) => setReviews(data))
      .catch((err) => console.error(err));
  }, []);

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

    const url = editingId
      ? `http://127.0.0.1:5000/api/reviews/${editingId}`
      : "http://127.0.0.1:5000/api/reviews";

    const method = editingId ? "PUT" : "POST";

    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
      .then((res) => res.json())
      .then(() => {
        alert(editingId ? "Review updated!" : "Review submitted!");
        setComment("");
        setRating(0);
        setSelectedSite("");
        setBookingId("");
        setEditingId(null);

        // Refresh
        fetch("http://127.0.0.1:5000/api/reviews/")
          .then((res) => res.json())
          .then((data) => setReviews(data));
      });
  };

  const handleEdit = (id, r) => {
    setEditingId(id);
    setSelectedSite(r.property_id);
    setRating(r.rating);
    setComment(r.comment);
    setBookingId(r.booking_id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this review?")) {
      fetch(`http://127.0.0.1:5000/api/reviews/${id}`, {
        method: "DELETE",
      })
        .then(() => {
          alert("Review deleted!");
          setReviews((prev) => prev.filter((r) => r.id !== id));
        })
        .catch((err) => console.error(err));
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🏛 Heritage Site Reviews</h2>

      <div style={{ marginBottom: "20px" }}>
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
          {editingId ? "Update Review" : "Create Review"}
        </button>
      </div>

      <h3>🗺 Historic Sites Map</h3>
      <div style={{ height: "400px", width: "100%", marginBottom: "20px" }}>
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

      <h3>📝 All Reviews</h3>
      <ul>
        {reviews.map((r) => (
          <li key={r.id} style={{ marginBottom: "8px" }}>
            <strong>{r.property_id}</strong> — {r.comment} ({r.rating}★){" "}
            <button
              onClick={() => handleEdit(r.id, r)}
              style={{ marginLeft: "10px" }}
            >
              Edit
            </button>
            <button
              onClick={() => handleDelete(r.id)}
              style={{ marginLeft: "5px", color: "red" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ReviewsPage;
