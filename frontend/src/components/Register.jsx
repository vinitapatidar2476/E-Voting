import React, { useState } from "react";
import { Form, Button, Container } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import NavigationBar from "../pages/NavBar";
import axios from "axios";

const Register = () => {
  const [role, setRole] = useState("voter");
  const [name, setName] = useState("");
  const [voterId, setVoterId] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(`http://localhost:5000/api/auth/register`, {
        role,
        username: role === "admin" ? voterId : undefined,
        voterId: role === "voter" ? voterId : undefined,
        password,
      });
      alert("Registered successfully");
      navigate(`/${role}-login`);
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div>
      <NavigationBar />
      <Container className="mt-5">
        <h2 className="text-center">
          Register as {role === "admin" ? "Admin" : "Voter"}
        </h2>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Register as</Form.Label>
            <Form.Select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="voter">Voter</option>
              <option value="admin">Admin</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Full Name</Form.Label>
            <Form.Control
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder={
                role === "admin" ? "Admin Full Name" : "Voter Full Name"
              }
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>
              {role === "admin" ? "Username" : "Voter ID"}
            </Form.Label>
            <Form.Control
              type="text"
              value={voterId}
              onChange={(e) => setVoterId(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </Form.Group>

          <Button variant="primary" type="submit">
            Register
          </Button>
        </Form>
      </Container>
    </div>
  );
};

export default Register;
