import React, { useEffect, useState } from "react";
import axios from "axios";
import { Card, Container, Spinner, Alert } from "react-bootstrap";

const VoterProfile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProfile = async () => {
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
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log(data);
      setProfile(data);
    } catch (err) {
      console.error("Profile fetch failed:", err);
      setError("Failed to load profile.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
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
      <Container className="mt-4">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <Card>
        <Card.Header>Voter Profile</Card.Header>
        <Card.Body>
          <p>
            <strong>Voter ID:</strong> {profile?.voterId}
          </p>

          <p>
            <strong>Status:</strong>{" "}
            {profile?.hasVoted ? "Voted ✅" : "Not Voted ❌"}
          </p>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default VoterProfile;
