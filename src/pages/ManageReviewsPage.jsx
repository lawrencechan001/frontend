import React, { useEffect, useState } from "react";

const ManageReviewsPage = () => {
  const [reviews, setReviews] = useState([]);
  const [editingReview, setEditingReview] = useState(null);
  const [updatedComment, setUpdatedComment] = useState("");
  const [updatedRating, setUpdatedRating] = useState("");

  // Load all reviews from backend
  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/reviews/")
      .then((res) => res.json())
      .then((data) => setReviews(data))
      .catch((err) => console.error("❌ Failed to load reviews:", err));
  }, []);

  // Update review
  const handleUpdate = (id) => {
    fetch(`http://127.0.0.1:5000/api/reviews/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        rating: updatedRating,
        comment: updatedComment,
      }),
    })
      .then((res) => res.json())
      .then(() => {
        alert("✅ Review updated!");
        window.location.reload();
      })
      .catch(() => alert("❌ Failed to update review"));
  };

  // Delete review
  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this review?")) return;

    fetch(`http://127.0.0.1:5000/api/reviews/${id}`, { method: "DELETE" })
      .then((res) => res.json())
      .then(() => {
        alert("🗑️ Review deleted!");
        setReviews(reviews.filter((r) => r.id !== id));
      })
      .catch(() => alert("❌ Failed to delete review"));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>📝 Manage Reviews</h2>

      {reviews.length === 0 ? (
        <p>No reviews found.</p>
      ) : (
        reviews.map((r) => (
          <div
            key={r.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <p>
              <strong>Site:</strong> {r.siteName || r.property_id}
            </p>
            <p>
              <strong>Rating:</strong> {r.rating}
            </p>
            <p>
              <strong>Comment:</strong> {r.comment}
            </p>

            {editingReview === r.id ? (
              <div>
                <input
                  type="number"
                  min="1"
                  max="5"
                  placeholder="New rating"
                  value={updatedRating}
                  onChange={(e) => setUpdatedRating(e.target.value)}
                />
                <input
                  type="text"
                  placeholder="New comment"
                  value={updatedComment}
                  onChange={(e) => setUpdatedComment(e.target.value)}
                />
                <button onClick={() => handleUpdate(r.id)}>Save</button>
                <button onClick={() => setEditingReview(null)}>Cancel</button>
              </div>
            ) : (
              <>
                <button onClick={() => setEditingReview(r.id)}>Edit</button>
                <button onClick={() => handleDelete(r.id)}>Delete</button>
              </>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default ManageReviewsPage;
