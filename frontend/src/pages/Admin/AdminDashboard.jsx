import React from "react";
import { Container, Card, Button, Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();

  return (
    <Container className="mt-5">
      <h2 className="text-center mb-4">Admin Dashboard</h2>
      <Row className="g-4">
        <Col md={4}>
          <Card>
            <Card.Body>
              <Card.Title>Add Candidate</Card.Title>
              <Button
                variant="primary"
                onClick={() => navigate("/adminLayout/addCandidate")}
              >
                Add
              </Button>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card>
            <Card.Body>
              <Card.Title>View Results</Card.Title>
              <Button
                variant="success"
                onClick={() => navigate("/adminLayout/view-results")}
              >
                View
              </Button>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card>
            <Card.Body>
              <Card.Title>Manage Voting</Card.Title>
              <Button
                variant="warning"
                onClick={() => navigate("/adminLayout/manage-voting")}
              >
                Manage
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AdminDashboard;
