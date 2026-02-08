const NavigationBar = ({ prevQuestion, nextQuestion, handleEnd, isLastQuestion }) => {
    return (
      <div className="navigation-buttons">
        <button onClick={prevQuestion}>Prev</button>
        <button onClick={nextQuestion}>{isLastQuestion ? 'Submit' : 'Next'}</button>
        <button onClick={handleEnd}>End</button>
      </div>
    );
  };
  
  export default NavigationBar;
  