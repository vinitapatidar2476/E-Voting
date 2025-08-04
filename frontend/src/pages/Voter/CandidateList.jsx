import React, { useState, useEffect } from "react";
import { Container, Card, Row, Col, Alert } from "react-bootstrap";
import axios from "axios";

const CandidateList = () => {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCandidates = async () => {
      const token = localStorage.getItem("token");
      try {
        const res = await axios.get("http://localhost:5000/api/candidates", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setCandidates(res.data);
      } catch (err) {
        setError("Error fetching candidates.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCandidates();
  }, []);

  if (loading) {
    return <Container className="mt-4">Loading candidates...</Container>;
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
      <h3 className="mb-4">Available Candidates</h3>
      {candidates.length === 0 ? (
        <Alert variant="info">No candidates added yet.</Alert>
      ) : (
        <Row>
          {candidates.map((candidate) => (
            <Col key={candidate._id} sm={12} md={6} lg={4} className="mb-4">
              <Card>
                <Card.Body>
                  <Card.Img
                    variant="top"
                    src={candidate.symbol}
                    alt={`${candidate.party} symbol`}
                    style={{
                      height: "150px",
                      objectFit: "contain",
                      padding: "10px",
                      background: "#f9f9f9",
                    }}
                  />
                  <Card.Title>{candidate.name}</Card.Title>
                  <Card.Text as="div">
                    <strong>Party:</strong>
                    <ul>
                      {Array.isArray(candidate.party) ? (
                        candidate.party.map((p, idx) => <li key={idx}>{p}</li>)
                      ) : (
                        <li>{candidate.party}</li>
                      )}
                    </ul>
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};

export default CandidateList;
