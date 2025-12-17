import "./QuestionCard.css";

const QuestionCard = ({
  question,
  options,
  selected,
  setSelected,
  comment,
  setComment,
  currentIndex,
  totalQuestions,
  onNext,
}) => {
  return (
    <div className="client-card">
      <h3>
        Question {currentIndex + 1} of {totalQuestions}
      </h3>

      <p className="question-text">{question}</p>

      <div className="options">
        {options.map((opt, index) => (
          <div
            key={index}
            className={selected === index ? "option selected" : "option"}
            onClick={() => setSelected(index)}
          >
            {opt}
          </div>
        ))}
      </div>

      {/* ✅ FIXED COMMENT SECTION */}
      {selected !== null && selected <= 2 && (
        <div className="comment-box">
          <label>Tell us why you selected this:</label>
          <textarea
            placeholder="Explain your choice (min 10 characters)"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
        </div>
      )}

      {selected !== null && (
        <button
          className="next-btn"
          onClick={onNext}
          disabled={selected <= 2 && comment.trim().length < 10}
        >
          {currentIndex === totalQuestions - 1
            ? "Finish"
            : "Next Question"}
        </button>
      )}
    </div>
  );
};

export default QuestionCard;
