
import { useState, useEffect, useCallback } from "react";
import { Activity, Clock, Users, Monitor } from "lucide-react";

function PublicDisplayBoard() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTokens = useCallback(async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/tokens/all"
      );

      if (!response.ok) {
        throw new Error("Could not fetch tokens");
      }

      const data = await response.json();
      setPatients(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTokens();

    const interval = setInterval(fetchTokens, 5000);

    return () => clearInterval(interval);
  }, [fetchTokens]);

  const currentToken = patients.find(
    (p) => p.status === "Serving"
  );

  const upcomingTokens = patients
    .filter((p) => p.status === "Waiting")
    .sort((a, b) => {
      return new Date(a.created_at) - new Date(b.created_at);
    })
    .slice(0, 4);

  return (
    <div className="display-page">
      <div className="display-container">

        <div className="display-header">
          <div>
            <h1>CAREQUEUE HOSPITAL</h1>
            <p>Smart Hospital Queue Management System</p>
          </div>
          <Monitor size={35} />
        </div>

        <div className="live-status">
          <Activity size={18} />
          LIVE QUEUE DISPLAY
        </div>

        <div className="current-token-card">
          <p>CURRENTLY SERVING</p>

          <h1>
            {loading
              ? "Loading..."
              : currentToken
                ? currentToken.token_number
                : "No Token"}
          </h1>

          <h3>
            {currentToken
              ? currentToken.service_name
              : "PLEASE WAIT"}
          </h3>

          <p>Please proceed to the counter.</p>
        </div>

        <div className="upcoming-section">
          <h2>
            <Users size={22} />
            Upcoming Tokens
          </h2>

          <div className="upcoming-grid">
            {upcomingTokens.map((patient, index) => (
              <div
                className="upcoming-card"
                key={patient.id}
              >
                <span>{index + 1}</span>
                <h2>{patient.token_number}</h2>
                {index === 0 && <small>NEXT</small>}
              </div>
            ))}

            {!loading && upcomingTokens.length === 0 && (
              <p>No upcoming tokens.</p>
            )}
          </div>
        </div>

        <div className="display-footer">
          <Clock size={17} />
          Please wait for your token number.
        </div>

      </div>
    </div>
  );
}

export default PublicDisplayBoard;
