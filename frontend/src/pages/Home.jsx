import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import NavigationBar from "../pages/NavBar";
import "../App.css";

const Home = () => {
  return (
    <div className="home-background">
      <NavigationBar />

      <Container className="text-center hero-section">
        <h1 className="display-4 fw-bold text-white">
          Welcome to the Madhya Pradesh e-Voting System
        </h1>
        <p className="lead text-light">
          Empowering Democracy through Secure, Transparent & Digital Elections
        </p>
      </Container>

      <Container className="mt-5 mb-5">
        <Row className="justify-content-center g-4">
          <Col md={4}>
            <Card className="text-center option-card shadow-lg">
              <Card.Body>
                <Card.Title className="fs-3 fw-semibold">
                  🛠️ Admin Portal
                </Card.Title>
                <Card.Text className="text-muted">
                  Manage campaigns, add candidates, and publish results.
                </Card.Text>
                <Link to="/admin-login">
                  <Button variant="primary" size="lg">
                    Login as Admin
                  </Button>
                </Link>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="text-center option-card shadow-lg">
              <Card.Body>
                <Card.Title className="fs-3 fw-semibold">
                  🗳️ Voter Portal
                </Card.Title>
                <Card.Text className="text-muted">
                  Log in to vote and view live election campaigns securely.
                </Card.Text>
                <Link to="/voter-login">
                  <Button variant="success" size="lg">
                    Login as Voter
                  </Button>
                </Link>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Home;
