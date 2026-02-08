import { useNavigate } from 'react-router-dom';

const StartPage = () => {
  const navigate = useNavigate();

  const startExam = () => {
    navigate('/exam');
  };

  return (
    <div className="container">
      <header className="header">
        <h1>Exam Portal</h1>
      </header>
      <button onClick={startExam} className="start-button">
        Start Assessment
      </button>
    </div>
  );
};

export default StartPage;
