import React from "react";
import { Nav } from "react-bootstrap";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div
      className="bg-dark text-white"
      style={{ minHeight: "100vh", marginLeft: 1 }}
    >
      <h4 className="mb-4">🛠️ Admin Panel</h4>
      <Nav className="flex-column">
        <Nav.Link as={Link} to="adminDashboard" className="text-white">
          Dashboard
        </Nav.Link>
        <Nav.Link as={Link} to="addCandidate" className="text-white">
          Add Candidate
        </Nav.Link>
        <Nav.Link as={Link} to="view-voters" className="text-white">
          view Voters
        </Nav.Link>
        <Nav.Link as={Link} to="manage-voting" className="text-white">
          Manage Voting
        </Nav.Link>
      </Nav>
    </div>
  );
};

export default Sidebar;
