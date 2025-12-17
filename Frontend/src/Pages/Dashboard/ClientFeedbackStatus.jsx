import { useEffect, useState } from "react";
import { getMyFeedback } from "../../services/clientService";
import "./ClientFeedbackStatus.css";

const ClientFeedbackStatus = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    getMyFeedback(user._id).then(setFeedback);
  }, [user]);

  if (!feedback) return <h3>Loading...</h3>;

  return (
    <div className="client-status-container">
      <h2>Your Feedback Status</h2>

      {feedback.responses.map((r, index) => (
        <div key={index} className="status-card">
          <p><strong>Q:</strong> {r.question}</p>
          <p><strong>Your Rating:</strong> {r.rating}</p>

          {r.comment && (
            <p className="client-comment">
              <strong>Your Comment:</strong> {r.comment}
            </p>
          )}

          {r.leaderSuggestion ? (
            <>
              <p className="leader-suggestion">
                <strong>Leader Suggestion:</strong> {r.leaderSuggestion}
              </p>
              <span className="completed-badge">✔ Completed</span>
            </>
          ) : (
            <span className="pending-badge">⏳ Pending Review</span>
          )}
        </div>
      ))}
    </div>
  );
};

export default ClientFeedbackStatus;
