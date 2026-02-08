const OptionItem = ({ option, isSelected, handleOptionChange }) => {
    return (
      <label className={`option-item ${isSelected ? 'selected' : ''}`}>
        <input
          type="radio"
          name="option"
          value={option}
          checked={isSelected}
          onChange={handleOptionChange}
        />
        {option}
      </label>
    );
  };
  
  export default OptionItem;
  