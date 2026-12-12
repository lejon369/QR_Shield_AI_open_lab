
import { useEffect, useState } from "react";
import { fetchHistory } from "../services/api";

function History() {
  const [scans, setScans] = useState([]);

  useEffect(() => {
    fetchHistory()
      .then(setScans)
      .catch(console.error);
  }, []);

  return (
    <div className="container">
      <h1>Scan History</h1>

      {scans.map((scan) => (
        <div className="result-card" key={scan._id}>
          <h3>{scan.riskLevel}</h3>
          <p>{scan.content}</p>
          <p>Risk Score: {scan.riskScore}/100</p>
          <p>
            {new Date(scan.createdAt).toLocaleString()}
          </p>
        </div>
      ))}
    </div>
  );
}

export default History;
