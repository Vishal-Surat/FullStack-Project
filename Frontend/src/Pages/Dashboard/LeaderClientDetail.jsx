import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getFeedbackById } from "../../services/leaderService";
import "./LeaderClientDetail.css";

const LeaderClientDetail = () => {
  const { id } = useParams();
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    getFeedbackById(id).then(setFeedback);
  }, [id]);

  const handleComplete = async (index) => {
    const response = feedback.responses[index];

    const res = await fetch(
      `http://localhost:5000/api/leader/feedbacks/${id}/response/${index}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leaderSuggestion: response.leaderSuggestion,
          status: "completed",
        }),
      }
    );

    if (res.ok) {
      setFeedback((prev) => ({
        ...prev,
        responses: prev.responses.map((r, i) =>
          i === index
            ? { ...r, status: "completed" }
            : r
        ),
      }));
    }
  };

  if (!feedback) return <h3>Loading...</h3>;

  return (
    <div className="leader-detail-container">
      {/* CLIENT INFO */}
      <div className="client-info">
        <p><strong>Name:</strong> {feedback.person.name}</p>
        <p><strong>Department:</strong> {feedback.person.department}</p>
        <p><strong>Role:</strong> {feedback.person.post}</p>
      </div>

      {/* RESPONSES */}
      <div className="responses-section">
        {feedback.responses.map((r, index) => (
          <div key={index} className="response-card">
            <p><strong>Q:</strong> {r.question}</p>
            <p className="rating">Rating: {r.rating}</p>

            {r.comment ? (
              <>
                <p className="comment">
                  <strong>Client Comment:</strong> {r.comment}
                </p>

                {r.status === "pending" ? (
                  <>
                    <textarea
                      className="leader-input"
                      placeholder="Leader suggestion"
                      value={r.leaderSuggestion}
                      onChange={(e) => {
                        const value = e.target.value;
                        setFeedback((prev) => ({
                          ...prev,
                          responses: prev.responses.map((res, i) =>
                            i === index
                              ? { ...res, leaderSuggestion: value }
                              : res
                          ),
                        }));
                      }}
                    />

                    <button
                      className="complete-btn"
                      disabled={!r.leaderSuggestion.trim()}
                      onClick={() => handleComplete(index)}
                    >
                      Mark Completed
                    </button>
                  </>
                ) : (
                  <span className="completed-badge">
                    Completed ✔
                  </span>
                )}
              </>
            ) : (
              <p className="no-comment">
                No comment from client
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default LeaderClientDetail;
