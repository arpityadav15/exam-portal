import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import questionsData from '../data/questions';
import QuestionCard from '../components/exam/QuestionCard';
import NavigationBar from '../components/exam/NavigationBar';
import LastQuestionAlert from '../components/exam/LastQuestionAlert';

const ExamPage = () => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [userAnswers, setUserAnswers] = useState([]); // Track user's answers

  // Store selected answer for the current question
  const handleOptionChange = (event) => {
    setSelectedOption(event.target.value);
  };

  // Save the answer to userAnswers array
  const saveAnswer = () => {
    const updatedAnswers = [...userAnswers];
    updatedAnswers[currentQuestion] = selectedOption;
    setUserAnswers(updatedAnswers);
  };

  const nextQuestion = () => {
    if (currentQuestion < questionsData.length - 1) {
      saveAnswer();
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
    } else {
      saveAnswer();
      navigate('/review', { state: { userAnswers } }); // Navigate to ReviewPage and pass userAnswers
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      saveAnswer();
      setCurrentQuestion(currentQuestion - 1);
      setSelectedOption(null);
    }
  };

  const handleEnd = () => {
    saveAnswer();
    navigate('/review', { state: { userAnswers } }); // Navigate to ReviewPage and pass userAnswers
  };

  const current = questionsData[currentQuestion];
  const isLastQuestion = currentQuestion === questionsData.length - 1;

  return (
    <div className="exam-container">
      <header className="header">
        <h1>Exam Portal</h1>
      </header>
      <QuestionCard
        question={current.question}
        options={current.options}
        selectedOption={selectedOption}
        handleOptionChange={handleOptionChange}
      />
      {isLastQuestion && <LastQuestionAlert />}
      <NavigationBar
        prevQuestion={prevQuestion}
        nextQuestion={nextQuestion}
        handleEnd={handleEnd}
        isLastQuestion={isLastQuestion}
      />
    </div>
  );
};

export default ExamPage;
