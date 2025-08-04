import React, { useEffect, useState } from "react";
import axios from "axios";
import { Container, Card, Button, Row, Col } from "react-bootstrap";

const VoteNow = () => {
  const [candidates, setCandidates] = useState([]);
  const [voted, setVoted] = useState(false);

  const fetchCandidates = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/candidates", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCandidates(res.data);
    } catch (err) {
      console.error("Error fetching candidates", err);
    }
  };

  const fetchVoteStatus = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/vote/status", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.data.voted) {
        setVoted(true);
      }
    } catch (err) {
      console.error("Error checking vote status", err);
    }
  };

  const castVote = async (candidateId) => {
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "http://localhost:5000/api/vote/cast",
        { candidateId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Vote submitted successfully!");
      setVoted(true);
    } catch (err) {
      alert("Failed to submit vote");
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCandidates();
    fetchVoteStatus();
  }, []);

  return (
    <Container className="mt-4">
      <h3 className="text-center mb-4">Vote Now</h3>
      {voted ? (
        <p className="text-success text-center">✅ You have already voted.</p>
      ) : (
        <Row>
          {candidates.map((c) => (
            <Col md={4} key={c._id}>
              <Card className="mb-4">
                <Card.Img
                  variant="top"
                  src={c.symbol}
                  alt={`${c.party} symbol`}
                  style={{
                    height: "150px",
                    objectFit: "contain",
                    padding: "10px",
                    background: "#f9f9f9",
                  }}
                />
                <Card.Body>
                  <Card.Title>{c.name}</Card.Title>
                  <Card.Text>Party: {c.party}</Card.Text>
                  <Button variant="success" onClick={() => castVote(c._id)}>
                    Vote
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default VoteNow;
