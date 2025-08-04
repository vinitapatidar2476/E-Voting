import React, { useEffect, useState } from "react";
import axios from "axios";
import { Table, Container } from "react-bootstrap";

const ViewVoters = () => {
  const [voters, setVoters] = useState([]);

  useEffect(() => {
    const fetchVoters = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get(
          "http://localhost:5000/api/candidates/voters",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setVoters(response.data);
      } catch (error) {
        console.error("Error fetching voters:", error);
      }
    };

    fetchVoters();
  }, []);

  return (
    <Container className="mt-4">
      <h3>All Registered Voters</h3>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>Voter ID</th>
            <th>Locked</th>
            <th>Login Attempts</th>
          </tr>
        </thead>
        <tbody>
          {voters.map((voter, index) => (
            <tr key={index}>
              <td>{voter.voterId}</td>
              <td>{voter.locked ? "Yes" : "No"}</td>
              <td>{voter.loginAttempts}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
};

export default ViewVoters;
