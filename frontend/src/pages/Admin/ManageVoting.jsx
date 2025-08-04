import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Container,
  Button,
  Row,
  Col,
  Alert,
  Spinner,
  Form,
} from "react-bootstrap";

const ManageVoting = () => {
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState(null);
  const [error, setError] = useState("");
  const [electionDate, setElectionDate] = useState("");
  const [actionLoading, setActionLoading] = useState(false);
  const adminToken = localStorage.getItem("token");

  const fetchStatus = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:5000/api/voting/status", {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      setStatus(res.data.isVotingActive);
      setElectionDate(
        new Date(res.data.electionDate).toISOString().slice(0, 10)
      );
      setError("");
    } catch (err) {
      setError("Failed to fetch voting status");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchStatus();
  }, []);

  const startVoting = async () => {
    setActionLoading(true);
    try {
      await axios.post(
        "http://localhost:5000/api/voting/start",
        {},
        { headers: { Authorization: `Bearer ${adminToken}` } }
      );
      setStatus(true);
      setError("");
    } catch {
      setError("Failed to start voting");
    }
    setActionLoading(false);
  };

  const stopVoting = async () => {
    setActionLoading(true);
    try {
      await axios.post(
        "http://localhost:5000/api/voting/stop",
        {},
        { headers: { Authorization: `Bearer ${adminToken}` } }
      );
      setStatus(false);
      setError("");
    } catch {
      setError("Failed to stop voting");
    }
    setActionLoading(false);
  };

  const updateElectionDate = async () => {
    setActionLoading(true);
    try {
      await axios.post(
        "http://localhost:5000/api/voting/update-date",
        { electionDate },
        { headers: { Authorization: `Bearer ${adminToken}` } }
      );
      setError("");
    } catch {
      setError("Failed to update election date");
    }
    setActionLoading(false);
  };

  const resetVotes = async () => {
    if (!window.confirm("Are you sure you want to reset all votes?")) return;

    setActionLoading(true);
    try {
      await axios.post(
        "http://localhost:5000/api/voting/reset-votes",
        {},
        { headers: { Authorization: `Bearer ${adminToken}` } }
      );
      setError("");
      alert("Votes reset successfully");
    } catch {
      setError("Failed to reset votes");
    }
    setActionLoading(false);
  };

  if (loading) return <Spinner animation="border" className="m-4" />;

  return (
    <Container className="mt-4">
      <h2>Manage Voting</h2>
      {error && <Alert variant="danger">{error}</Alert>}

      <Row className="my-3 align-items-center">
        <Col md={4}>
          <strong>Election Date:</strong>
          <Form.Control
            type="date"
            value={electionDate}
            onChange={(e) => setElectionDate(e.target.value)}
          />
        </Col>
        <Col md={2}>
          <Button
            variant="primary"
            onClick={updateElectionDate}
            disabled={actionLoading}
          >
            Update Date
          </Button>
        </Col>
      </Row>

      <Row className="my-3">
        <Col>
          <strong>Voting Status:</strong>{" "}
          {status ? (
            <span className="text-success">Active</span>
          ) : (
            <span className="text-danger">Inactive</span>
          )}
        </Col>
      </Row>

      <Row className="my-3">
        <Col md={3}>
          <Button
            variant="success"
            onClick={startVoting}
            disabled={status || actionLoading}
            className="w-100"
          >
            Start Voting
          </Button>
        </Col>
        <Col md={3}>
          <Button
            variant="danger"
            onClick={stopVoting}
            disabled={!status || actionLoading}
            className="w-100"
          >
            Stop Voting
          </Button>
        </Col>
        <Col md={3}>
          <Button
            variant="warning"
            onClick={resetVotes}
            disabled={actionLoading}
            className="w-100"
          >
            Reset Votes
          </Button>
        </Col>
      </Row>
    </Container>
  );
};

export default ManageVoting;
