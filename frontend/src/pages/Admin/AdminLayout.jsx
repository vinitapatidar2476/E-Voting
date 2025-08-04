import React from "react";
import Sidebar from "./sideBar";
import { Container, Row, Col } from "react-bootstrap";
import { Outlet } from "react-router-dom";

const AdminLayout = () => {
  return (
    <Container fluid>
      <Row>
        <Col md={4} style={{ width: "250px", padding: 0 }}>
          <Sidebar />
        </Col>
        <Col md={8} className="p-4">
          <Outlet />
        </Col>
      </Row>
    </Container>
  );
};

export default AdminLayout;
