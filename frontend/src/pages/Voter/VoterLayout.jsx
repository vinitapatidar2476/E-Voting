import React from "react";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";

const VoterLayout = () => {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <div
        style={{ width: "240px", backgroundColor: "#2c3e50", color: "#fff" }}
      >
        <Sidebar />
      </div>

      <div style={{ flex: 1, padding: "2rem" }}>
        <Outlet />
      </div>
    </div>
  );
};

export default VoterLayout;
