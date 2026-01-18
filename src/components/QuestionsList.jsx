import React from "react";

const QuestionsList = ({
  question,
  options,
  handleClick,
  currentAnswer,
  handleNextQuestion,
}) => {
  return (
    <>
      <div className="questions">
        <h3>{question}</h3>
        <ul>
          {options.map((option, index) => (
            <li
              key={index}
              onClick={() => handleClick(option)}
              className={currentAnswer === option ? "selected" : ""}
            >
              {option}
            </li>
          ))}
        </ul>
        <button
          onClick={handleNextQuestion}
          disabled={currentAnswer === null}
          className={currentAnswer === null ? "button-disable" : "button"}
        >
          Next Question
        </button>
      </div>
    </>
  );
};

export default QuestionsList;
