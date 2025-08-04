import React, { useState } from "react";
import { Form, Button, Container, Alert } from "react-bootstrap";
import axios from "axios";

const AddCandidate = () => {
  const [name, setName] = useState("");
  const [party, setParty] = useState("");
  const [symbol, setSymbol] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        "http://localhost:5000/api/candidates/add",
        { name, party, symbol },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setMessage(res.data.message);
      setName("");
      setParty("");
    } catch (err) {
      setError(err.response?.data?.message || "Error adding candidate");
    }
  };

  return (
    <Container className="mt-4" style={{ maxWidth: "500px" }}>
      <h3>Add New Candidate</h3>
      {message && <Alert variant="success">{message}</Alert>}
      {error && <Alert variant="danger">{error}</Alert>}
      <Form onSubmit={handleSubmit}>
        <Form.Group controlId="name" className="mb-3">
          <Form.Label>Candidate Name</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter candidate name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group controlId="party" className="mb-3">
          <Form.Label>Party</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter party name"
            value={party}
            onChange={(e) => setParty(e.target.value)}
            required
          />
        </Form.Group>

        <Form.Group controlId="symbol" className="mb-3">
          <Form.Label>Party Symbol (Image URL)</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter image URL"
            value={symbol}
            onChange={(e) => setSymbol(e.target.value)}
          />
        </Form.Group>
        <Button variant="primary" type="submit">
          Add Candidate
        </Button>
      </Form>
    </Container>
  );
};

export default AddCandidate;
