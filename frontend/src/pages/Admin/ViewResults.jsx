import React, { useEffect, useState } from "react";
import axios from "axios";
import { Table, Spinner, Container } from "react-bootstrap";

const ViewResults = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchResults = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/api/vote/results"
      );
      setResults(data);
    } catch (err) {
      console.error("Error fetching results", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchResults();
  }, []);

  return (
    <Container className="mt-4">
      <h3 className="mb-4">🗳️ Voting Results</h3>
      {loading ? (
        <Spinner animation="border" />
      ) : (
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>Candidate </th>
              <th>Party</th>
              <th>Total Votes</th>
            </tr>
          </thead>
          <tbody>
            {results.map((res, i) => (
              <tr key={i}>
                <td>
                  <img
                    src={res.symbol}
                    alt={`${res.party} symbol`}
                    style={{
                      width: "40px",
                      height: "40px",
                      objectFit: "contain",
                      marginRight: "10px",
                    }}
                  />
                  {res.name}
                </td>
                <td>{res.party}</td>
                <td>{res.totalVotes}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
};

export default ViewResults;
