import React from "react";
import { Nav } from "react-bootstrap";
import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname.includes(path);

  return (
    <div className="p-3 bg-dark vh-100 shadow-sm" style={{ width: "250px" }}>
      <h4 className="mb-4 text-primary fw-bold">🗳️ Voter Panel</h4>
      <Nav className="flex-column gap-2">
        <Nav.Link
          as={Link}
          to="voterDashboard"
          className={`rounded px-3 py-2 fw-medium ${
            isActive("voterDashboard") ? "bg-primary text-dark" : "text-white"
          }`}
        >
          🏠 Dashboard
        </Nav.Link>
        <Nav.Link
          as={Link}
          to="candidate"
          className={`rounded px-3 py-2 fw-medium ${
            isActive("candidate") ? "bg-primary text-dark" : "text-white"
          }`}
        >
          📋 Candidate List
        </Nav.Link>
        <Nav.Link
          as={Link}
          to="vote-now"
          className={`rounded px-3 py-2 fw-medium ${
            isActive("vote-now") ? "bg-primary text-dark" : "text-white"
          }`}
        >
          🗳️ Vote Now
        </Nav.Link>
        <Nav.Link
          as={Link}
          to="profile"
          className={`rounded px-3 py-2 fw-medium ${
            isActive("profile") ? "bg-primary text-dark" : "text-white"
          }`}
        >
          👤 Profile
        </Nav.Link>
      </Nav>
    </div>
  );
};

export default Sidebar;
