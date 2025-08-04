import React, { useEffect, useState } from "react";
import { Card, Row, Col, Button, Spinner, Alert } from "react-bootstrap";
import axios from "axios";

const VoterDashboard = () => {
  const [voterInfo, setVoterInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchVoterInfo = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("Token not found. Please login again.");
        setLoading(false);
        return;
      }

      const { data } = await axios.get(
        "http://localhost:5000/api/vote/profile",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setVoterInfo({
        voterId: data.voterId || "Unknown",
        hasVoted: data.hasVoted || false,
        electionDate: "2025-08-10",
        totalCandidates: 5,
      });
    } catch (err) {
      console.error("Failed to fetch voter info:", err);
      setError("Failed to load voter information.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVoterInfo();
  }, []);

  if (loading) {
    return (
      <div className="text-center mt-4">
        <Spinner animation="border" />
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="danger" className="mt-4">
        {error}
      </Alert>
    );
  }

  return (
    <div>
      <h2 className="mb-4">🗳️ Voter Dashboard</h2>

      <Row className="mb-4">
        <Col md={6}>
          <Card bg="light" className="shadow-sm h-100 d-flex flex-column">
            <Card.Body className="d-flex flex-column">
              <Card.Title>👤 Voter Info</Card.Title>
              <Card.Text className="flex-grow-1">
                <strong>voterId:</strong> {voterInfo.voterId} <br />
                <strong>Voting Status:</strong>{" "}
                {voterInfo.hasVoted ? (
                  <span className="text-success">Voted</span>
                ) : (
                  <span className="text-danger">Not Voted</span>
                )}
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <Card bg="light" className="shadow-sm h-100 d-flex flex-column">
            <Card.Body className="d-flex flex-column">
              <Card.Title>📅 Election Info</Card.Title>
              <Card.Text className="flex-grow-1">
                <strong>Date:</strong> {voterInfo.electionDate} <br />
                <strong>Total Candidates:</strong> {voterInfo.totalCandidates}
              </Card.Text>
              <Button variant="primary" href="/voterLayout/vote-now">
                {voterInfo.hasVoted ? "View Vote" : "Vote Now"}
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col>
          <Card bg="light" className="shadow-sm">
            <Card.Body>
              <Card.Title>ℹ️ Instructions</Card.Title>
              <Card.Text as="div">
                <ul>
                  <li>Vote once — no second chance!</li>
                  <li>Click on "Vote Now" to cast your vote.</li>
                  <li>
                    Make sure your vote is submitted before{" "}
                    {voterInfo.electionDate}.
                  </li>
                </ul>
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default VoterDashboard;
