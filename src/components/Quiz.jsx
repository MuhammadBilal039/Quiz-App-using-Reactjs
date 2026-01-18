import React, { useState } from "react";
import "./Quiz.css";
import QuestionsList from "./QuestionsList";

const Quiz = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [currentAnswer, setCurrenAnswer] = useState(null);
  const [score, setScore] = useState(0);

  const questions = [
    {
      question: "Q.1: What is React?",
      options: [
        "A backend framework",
        "A JavaScript library for building user interfaces",
        "A database",
        "A programming language",
      ],
      answer: "A JavaScript library for building user interfaces",
    },
    {
      question: "Q.2: Which company developed React?",
      options: ["Google", "Facebook", "Microsoft", "Amazon"],
      answer: "Facebook",
    },
    {
      question: "Q.3: What is a React component?",
      options: [
        "A CSS file",
        "A reusable piece of UI",
        "A database table",
        "A server",
      ],
      answer: "A reusable piece of UI",
    },
    {
      question:
        "Q.4: Which hook is used to manage state in a functional component?",
      options: ["useEffect", "useContext", "useState", "useRef"],
      answer: "useState",
    },
    {
      question: "Q.5: What is JSX?",
      options: [
        "A JavaScript framework",
        "A syntax extension for JavaScript",
        "A database query language",
        "A CSS preprocessor",
      ],
      answer: "A syntax extension for JavaScript",
    },
    {
      question: "Q.6: Which hook is used to perform side effects in React?",
      options: ["useState", "useReducer", "useEffect", "useMemo"],
      answer: "useEffect",
    },
    {
      question:
        "Q.7: What is the default behavior of React when state changes?",
      options: [
        "Reloads the entire page",
        "Updates only the affected components",
        "Clears all data",
        "Stops the application",
      ],
      answer: "Updates only the affected components",
    },
    {
      question:
        "Q.8: Which prop is used to pass data from parent to child component?",
      options: ["state", "setState", "props", "context"],
      answer: "props",
    },
    {
      question: "Q.9: What is the purpose of keys in React lists?",
      options: [
        "To style elements",
        "To uniquely identify elements",
        "To store data",
        "To call APIs",
      ],
      answer: "To uniquely identify elements",
    },
    {
      question:
        "Q.10: Which method is used to render React elements to the DOM?",
      options: [
        "React.render()",
        "render()",
        "ReactDOM.render()",
        "DOM.render()",
      ],
      answer: "ReactDOM.render()",
    },
  ];

  const handleClick = (option) => {
    setCurrenAnswer(option);
    if (option === questions[currentQuestionIndex].answer) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    setCurrentQuestionIndex(currentQuestionIndex + 1);
    setCurrenAnswer(null);
  };

  return (
    <div className="quiz-container">
      {currentQuestionIndex < questions.length ? (
        <>
          <h2>Quiz App</h2>
          <QuestionsList
            question={questions[currentQuestionIndex].question}
            options={questions[currentQuestionIndex].options}
            handleClick={handleClick}
            currentAnswer={currentAnswer}
            handleNextQuestion={handleNextQuestion}
          />
        </>
      ) : (
        <div>
          <h2>Result:</h2>
          <h3>
            Your Total Score is {score}/{questions.length}
          </h3>
        </div>
      )}
    </div>
  );
};

export default Quiz;
