import React, { useState } from "react";
import { Container, Form, Button, Card, Alert } from "react-bootstrap";
import NavigationBar from "../NavBar";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const VoterLogin = () => {
  const [voterId, setVoterId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/voter/login",
        {
          voterId,
          password,
        }
      );

      localStorage.setItem("token", res.data.token);

      console.log("Voter Login successful");
      navigate("/voterLayout");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div>
      <NavigationBar />
      <Container
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: "80vh" }}
      >
        <Card
          className="p-4 shadow"
          style={{ width: "100%", maxWidth: "400px" }}
        >
          <h3 className="text-center mb-3">🗳️ Voter Login</h3>

          {error && <Alert variant="danger">{error}</Alert>}

          <Form onSubmit={handleLogin}>
            <Form.Group className="mb-3" controlId="voterId">
              <Form.Label>Voter ID</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter Voter ID"
                value={voterId}
                onChange={(e) => setVoterId(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-4" controlId="voterPassword">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </Form.Group>

            <div className="d-grid">
              <Button type="submit" variant="success">
                Login
              </Button>
            </div>
          </Form>
        </Card>
      </Container>
    </div>
  );
};

export default VoterLogin;
