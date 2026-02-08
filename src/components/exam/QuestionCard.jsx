import OptionItem from './OptionItem';

const QuestionCard = ({ question, options, selectedOption, handleOptionChange }) => {
  return (
    <div className="question-card">
      <h2>{question}</h2>
      <div className="options">
        {options.map((option, index) => (
          <OptionItem
            key={index}
            option={option}
            isSelected={selectedOption === option}
            handleOptionChange={handleOptionChange}
          />
        ))}
      </div>
    </div>
  );
};

export default QuestionCard;
