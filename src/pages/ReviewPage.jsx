import questionsData from '../data/questions';
import ScoreBadge from '../components/review/ScoreBadge';
import QuestionNavigator from '../components/review/QuestionNavigator';
import ReviewPanel from '../components/review/ReviewPanel';
import { useLocation } from 'react-router-dom';

const ReviewPage = () => {
  const { state } = useLocation(); // Get state passed from ExamPage (userAnswers)
  const userAnswers = state ? state.userAnswers : []; // Default to empty if no state exists

  // Calculate score
  const calculateScore = () => {
    let correctCount = 0;
    questionsData.forEach((question, index) => {
      if (userAnswers[index] === question.correct) {
        correctCount++;
      }
    });
    return (correctCount / questionsData.length) * 100;
  };

  const score = calculateScore();

  return (
    <div className="review-container">
      <header className="header">
        <h1>Exam Portal</h1>
      </header>
      <ScoreBadge score={score} />
      <QuestionNavigator
        questions={questionsData}
        selectedQuestionIndex={0} // Set to 0 initially; you can add logic to highlight the question
        onClick={() => {}}
      />
      {questionsData.map((question, index) => (
        <ReviewPanel
          key={index}
          question={question.question}
          correctAnswer={question.correct}
          selectedAnswer={userAnswers[index]}
        />
      ))}
    </div>
  );
};

export default ReviewPage;
