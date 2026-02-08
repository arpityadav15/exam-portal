const QuestionNavigator = ({ questions, selectedQuestionIndex, onClick }) => {
    return (
      <div className="question-navigator">
        {questions.map((question, index) => (
          <div
            key={index}
            className={`question-nav ${index === selectedQuestionIndex ? 'selected' : ''}`}
            onClick={() => onClick(index)}
          >
            {index + 1}
          </div>
        ))}
      </div>
    );
  };
  
  export default QuestionNavigator;
  