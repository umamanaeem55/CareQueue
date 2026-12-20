
import { useState, useEffect, useCallback } from "react";
import {
  Users,
  Clock,
  CheckCircle,
  PhoneCall
} from "lucide-react";

function AdminDashboard() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPatients = useCallback(async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/tokens/all"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch patients");
      }

      const data = await response.json();
      setPatients(data);
    } catch (error) {
      console.error(error);
      alert("Could not load patients from database.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPatients();
  }, [fetchPatients]);

  const waiting = patients.filter(
    p => p.status === "Waiting"
  ).length;

  const completed = patients.filter(
    p => p.status === "Completed"
  ).length;

  const serving = patients.find(
    p => p.status === "Serving"
  );

  const callNext = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/tokens/call-next",
        { method: "PATCH" }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      alert(`Now Serving: ${data.token_number}`);
      await fetchPatients();

    } catch (error) {
      alert("Server connection failed");
    }
  };

  const completePatient = async () => {
    if (!serving) return;

    try {
      const response = await fetch(
        `http://localhost:5000/api/tokens/complete/${serving.id}`,
        { method: "PATCH" }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      alert("Patient completed successfully!");
      await fetchPatients();

    } catch (error) {
      alert("Server connection failed");
    }
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">

        <h1>Admin Dashboard</h1>
        <p className="dashboard-subtitle">
          Manage hospital patients and queue.
        </p>

        <div className="dashboard-stats">
          <div className="stat-card">
            <Users />
            <h2>{patients.length}</h2>
            <p>Total Patients</p>
          </div>

          <div className="stat-card">
            <Clock />
            <h2>{waiting}</h2>
            <p>Waiting</p>
          </div>

          <div className="stat-card">
            <CheckCircle />
            <h2>{completed}</h2>
            <p>Completed</p>
          </div>
        </div>

        <div className="current-patient">
          <h2>Currently Serving</h2>

          {serving ? (
            <>
              <h1>{serving.token_number}</h1>
              <p>{serving.name} - {serving.service_name}</p>

              <button
                onClick={completePatient}
                className="primary-btn"
              >
                <CheckCircle size={18} /> Mark Completed
              </button>
            </>
          ) : (
            <p>No patient is currently being served.</p>
          )}
        </div>

        <button
          onClick={callNext}
          className="primary-btn call-btn"
          disabled={!!serving}
        >
          <PhoneCall size={18} /> Call Next Patient
        </button>

        <div className="queue-table">
          <h2>Patient Queue</h2>

          {loading ? (
            <p>Loading patients...</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Token</th>
                  <th>Patient</th>
                  <th>Service</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {patients.map(patient => (
                  <tr key={patient.id}>
                    <td>{patient.token_number}</td>
                    <td>{patient.name}</td>
                    <td>{patient.service_name}</td>
                    <td>
                      <span className={`status ${patient.status.toLowerCase()}`}>
                        {patient.status}
                      </span>
                    </td>
                  </tr>
                ))}

                {patients.length === 0 && (
                  <tr>
                    <td colSpan="4">No patients found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;
