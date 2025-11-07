import React, { useState } from "react";
import axios from "axios";

const CreateReview = () => {
  const [reviewText, setReviewText] = useState("");
  const [message, setMessage] = useState("");

  const submitReview = () => {
    if (!reviewText) { alert("Please enter your review"); return; }

    const reviewData = {
      booking_id: "b1",   // replace with actual IDs if needed
      user_id: "u1",
      property_id: "p1",
      rating: 5,
      comment: reviewText
    };

    axios.post("http://127.0.0.1:5000/api/reviews", reviewData)
      .then(res => {
        setMessage("Review submitted successfully!");
        setReviewText("");
      })
      .catch(err => {
        console.error(err);
        alert("Error submitting review. Is backend running?");
      });
  };

  return (
    <div>
      <h2>Create Review</h2>
      <div>
        <label>Your Review: </label>
        <textarea
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
        />
      </div>
      <button onClick={submitReview}>Submit Review</button>
      {message && <p>{message}</p>}
    </div>
  );
};

export default CreateReview;
