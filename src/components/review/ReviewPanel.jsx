const ReviewPanel = ({ question, correctAnswer, selectedAnswer }) => {
    const isCorrect = selectedAnswer === correctAnswer;
  
    return (
      <div className="review-panel">
        <h3>Review</h3>
        <div>
          <h4>Selected Question</h4>
          <p>{question}</p>
          <h4>Correct Answer</h4>
          <p>{correctAnswer}</p>
          <h4>Selected Answer</h4>
          <p
            style={{
              color: isCorrect ? 'green' : 'red', // Green for correct, red for incorrect
            }}
          >
            {selectedAnswer}
          </p>
          <p
            style={{
              color: isCorrect ? 'green' : 'red', // Additional feedback for correctness
            }}
          >
            {isCorrect ? 'Correct' : 'Incorrect'}
          </p>
        </div>
      </div>
    );
  };
  
  export default ReviewPanel;
  