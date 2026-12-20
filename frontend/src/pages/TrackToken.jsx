
import { useState } from "react";
import { Search, Ticket, Clock, CheckCircle, AlertCircle } from "lucide-react";

function TrackToken() {
  const [token, setToken] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!token.trim()) {
      setError("Please enter your token number");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setResult(null);

      const response = await fetch(
        `http://localhost:5000/api/tokens/track/${encodeURIComponent(token.trim())}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Token not found");
      }

      setResult(data);

    } catch (err) {
      setError(err.message || "Server connection failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="tracking-page">
      <div className="tracking-container">

        <div className="tracking-heading">
          <Ticket size={35} />
          <h1>Track Your Token</h1>
          <p>Enter your token number to check your queue status.</p>
        </div>

        <form onSubmit={handleSearch} className="tracking-form">
          <label>Enter Token Number</label>

          <input
            type="text"
            placeholder="Example: H12345678"
            value={token}
            onChange={(e) => {
              setToken(e.target.value);
              setResult(null);
              setError("");
            }}
          />

          <button type="submit" className="primary-btn" disabled={loading}>
            <Search size={18} />
            {loading ? "Searching..." : "Track Token"}
          </button>
        </form>

        {error && (
          <div className="tracking-result">
            <AlertCircle size={30} />
            <p>{error}</p>
          </div>
        )}

        {result && (
          <div className="tracking-result">
            <CheckCircle size={35} />
            <h2>Token Found</h2>
            <h1>{result.token_number}</h1>
            <p><strong>Patient:</strong> {result.name}</p>
            <p><strong>Service:</strong> {result.service_name}</p>
            <p><strong>Status:</strong> {result.status}</p>
            <p><Clock size={16} /> Please wait for your turn.</p>
          </div>
        )}

      </div>
    </div>
  );
}

export default TrackToken;
