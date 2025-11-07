import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import CreateReviewPage from "./pages/CreateReviewPage";
import ManageReviewsPage from "./pages/ManageReviewsPage";

function App() {
  return (
    <Router>
      <nav style={{ padding: "10px", background: "#f2f2f2" }}>
        <Link to="/create-review" style={{ marginRight: "15px" }}>
          🏛 Create Review
        </Link>
        <Link to="/manage-reviews">🛠 Manage Reviews</Link>
      </nav>

      <Routes>
        <Route path="/create-review" element={<CreateReviewPage />} />
        <Route path="/manage-reviews" element={<ManageReviewsPage />} />
      </Routes>
    </Router>
  );
}

export default App;
