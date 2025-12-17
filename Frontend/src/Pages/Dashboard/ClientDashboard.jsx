import { useState } from "react";
import "./ClientDashboard.css";
import clientQuestions from "../../data/clientQuestions";
import QuestionCard from "../../components/QuestionCard";

const ClientDashboard = () => {
  // Logged-in user
  const user = JSON.parse(localStorage.getItem("user"));

  const options = ["Very Low", "Low", "Medium", "High", "Very High"];

  // Question flow state
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [comment, setComment] = useState("");

  // Store all answers
  const [responses, setResponses] = useState([]);

  // Show final page
  const [showFinalSection, setShowFinalSection] = useState(false);

  // Person details
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [post, setPost] = useState("");

  // After submit block UI
  const [submitted, setSubmitted] = useState(false);

  const currentQuestion = clientQuestions[currentIndex];

  // Handle next / finish
  const handleNext = () => {
    const ratingText = options[selected];

    // Save current answer
    setResponses((prev) => [
      ...prev,
      {
        question: currentQuestion,
        rating: ratingText,
        comment: selected <= 2 ? comment : "",
      },
    ]);

    // Reset
    setSelected(null);
    setComment("");

    // Move forward or finish
    if (currentIndex < clientQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setShowFinalSection(true);
    }
  };

  // Final submit (ONE TIME)
  const handleFinalSubmit = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/client-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user._id, // IMPORTANT
          person: {
            name,
            department,
            post,
          },
          responses,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "You already submitted");
        return;
      }

      alert("Assessment submitted successfully!");
      setSubmitted(true);
    } catch (error) {
      console.error("Submission failed", error);
    }
  };

  // After submission UI
  if (submitted) {
    return (
      <div className="client-container">
        <h2>You have already submitted the assessment.</h2>
        <p>Thank you for your feedback.</p>
      </div>
    );
  }

  return (
    <div className="client-container">
      <h1>Client Assessment</h1>

      {/* QUESTION SECTION */}
      {!showFinalSection && (
        <QuestionCard
          question={currentQuestion}
          options={options}
          selected={selected}
          setSelected={setSelected}
          comment={comment}
          setComment={setComment}
          currentIndex={currentIndex}
          totalQuestions={clientQuestions.length}
          onNext={handleNext}
        />
      )}

      {/* FINAL SECTION (SAME PAGE) */}
      {showFinalSection && (
        <div className="final-wrapper">
          {/* LEFT: SUMMARY */}
          <div className="summary-section">
            <h3>Your Answers</h3>

            {responses.map((res, index) => (
              <div key={index} className="summary-card">
                <p className="summary-question">
                  {index + 1}. {res.question}
                </p>
                <p>
                  Rating: <strong>{res.rating}</strong>
                </p>
                {res.comment && (
                  <p className="summary-comment">
                    Comment: {res.comment}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* RIGHT: DETAILS FORM */}
          <div className="final-section">
            <h3>Final Details</h3>

            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="text"
              placeholder="Department"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            />

            <input
              type="text"
              placeholder="Your Post"
              value={post}
              onChange={(e) => setPost(e.target.value)}
            />

            <button
              onClick={handleFinalSubmit}
              disabled={!name || !department || !post}
            >
              Submit Assessment
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClientDashboard;
