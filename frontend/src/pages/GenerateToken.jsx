
import { useState } from "react";
import { ArrowLeft, User, Phone, Stethoscope, Ticket } from "lucide-react";
import { Link } from "react-router-dom";

function GenerateToken() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const services = [
    { id: 1, name: "General Checkup" },
    { id: 2, name: "Dental" },
    { id: 3, name: "Eye Specialist" },
    { id: 4, name: "Child Specialist" }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!name || !phone || !service) {
      setError("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/tokens/generate",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name,
            phone,
            service_id: Number(service)
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Token generation failed");
      }

      setToken(data.token_number);

    } catch (error) {
      setError(error.message || "Server connection failed");
    } finally {
      setLoading(false);
    }
  };

  const selectedService = services.find(
    (item) => item.id === Number(service)
  );

  return (
    <div className="token-page">
      <div className="token-container">
        <Link to="/" className="back-link">
          <ArrowLeft size={18} /> Back to Home
        </Link>

        <div className="token-heading">
          <Ticket size={35} />
          <h1>Generate Your Token</h1>
          <p>Enter your details to join the hospital queue.</p>
        </div>

        {!token ? (
          <form onSubmit={handleSubmit} className="token-form">

            <label>Patient Name</label>
            <div className="input-box">
              <User size={19} />
              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <label>Mobile Number</label>
            <div className="input-box">
              <Phone size={19} />
              <input
                type="tel"
                placeholder="Enter mobile number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <label>Select Hospital Service</label>
            <div className="input-box">
              <Stethoscope size={19} />
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                required
              >
                <option value="">Choose a service</option>
                {services.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            {error && <p className="error-message">{error}</p>}

            <button
              type="submit"
              className="primary-btn submit-btn"
              disabled={loading}
            >
              {loading ? "Generating..." : "Generate Token"}
            </button>

          </form>
        ) : (
          <div className="token-success">
            <Ticket size={35} />
            <h2>Your Token Generated!</h2>
            <h1>{token}</h1>
            <p>Patient: {name}</p>
            <p>Service: {selectedService?.name}</p>
            <p>Please wait for your turn.</p>
            <button
              onClick={() => {
                setToken("");
                setName("");
                setPhone("");
                setService("");
                setError("");
              }}
              className="primary-btn"
            >
              Generate Another Token
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default GenerateToken;
