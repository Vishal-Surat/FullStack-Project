import { useEffect, useState } from "react";
import { getAllFeedbacks } from "../../services/leaderService";
import { useNavigate } from "react-router-dom";
import "./LeaderDashboard.css";

const LeaderDashboard = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getAllFeedbacks().then(setFeedbacks);
  }, []);

  // ✅ THIS IS THE FIX
  // Total responses = total clients who submitted feedback
  const totalClientsSubmitted = feedbacks.length;

  return (
    <div className="leader-container">
      <h1 className="leader-title">Leader Dashboard</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <p>Total Clients Submitted</p>
          <h2>{totalClientsSubmitted}</h2>
        </div>
      </div>

      <div className="table-card">
        <table className="leader-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Department</th>
              <th>Role</th>
              <th>Total Questions</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {feedbacks.map((f) => (
              <tr key={f._id}>
                <td className="name-cell">{f.person.name}</td>
                <td>{f.person.department}</td>
                <td>
                  <span className="role-badge">{f.person.post}</span>
                </td>
                <td>{f.responses.length}</td>
                <td>
                  <button
                    className="view-btn"
                    onClick={() => navigate(`/leader/${f._id}`)}
                  >
                    View Details →
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {feedbacks.length === 0 && (
          <div className="empty-state">No feedback submitted yet.</div>
        )}
      </div>
    </div>
  );
};

export default LeaderDashboard;
