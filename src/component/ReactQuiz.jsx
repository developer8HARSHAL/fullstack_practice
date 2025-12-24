import React, { useState } from 'react';
import { CheckCircle, XCircle, RotateCcw } from 'lucide-react';

const questions = [
  {
    id: 1,
    question: "What is the purpose of useEffect's dependency array?",
    options: [
      "To prevent the effect from running",
      "To control when the effect runs based on value changes",
      "To pass props to the effect",
      "To optimize component rendering"
    ],
    correct: 1,
    explanation: "The dependency array controls when the effect runs. The effect re-runs only when values in the array change."
  },
  {
    id: 2,
    question: "Which hook would you use to preserve a value between renders without causing re-renders?",
    options: ["useState", "useEffect", "useRef", "useMemo"],
    correct: 2,
    explanation: "useRef returns a mutable object that persists across renders and doesn't trigger re-renders when changed."
  },
  {
    id: 3,
    question: "What does React.memo do?",
    options: [
      "Memoizes computed values",
      "Prevents component re-render if props haven't changed",
      "Stores component state",
      "Creates a reference to a DOM element"
    ],
    correct: 1,
    explanation: "React.memo is a HOC that prevents re-renders if props are shallowly equal to previous props."
  },
  {
    id: 4,
    question: "When should you use useCallback?",
    options: [
      "To cache expensive calculations",
      "To memoize function references between renders",
      "To handle side effects",
      "To manage component state"
    ],
    correct: 1,
    explanation: "useCallback memoizes function references, useful when passing callbacks to optimized child components."
  },
  {
    id: 5,
    question: "What's the difference between controlled and uncontrolled components?",
    options: [
      "Controlled use state, uncontrolled use refs",
      "Controlled are class components, uncontrolled are functional",
      "Controlled use Redux, uncontrolled use Context",
      "There is no difference"
    ],
    correct: 0,
    explanation: "Controlled components manage form data through React state, while uncontrolled components store data in the DOM."
  },
  {
    id: 6,
    question: "What does the 'key' prop do in lists?",
    options: [
      "Encrypts the component data",
      "Helps React identify which items changed",
      "Creates a unique ID for styling",
      "Links components together"
    ],
    correct: 1,
    explanation: "Keys help React identify which items have changed, been added, or removed, optimizing re-renders."
  },
  {
    id: 7,
    question: "What is the purpose of useReducer?",
    options: [
      "To reduce bundle size",
      "To manage complex state logic with actions",
      "To optimize performance",
      "To reduce the number of components"
    ],
    correct: 1,
    explanation: "useReducer is useful for managing complex state logic, especially when next state depends on previous state."
  },
  {
    id: 8,
    question: "When does a component unmount?",
    options: [
      "When state changes",
      "When props change",
      "When it's removed from the DOM",
      "When re-rendering occurs"
    ],
    correct: 2,
    explanation: "A component unmounts when it's removed from the DOM. Cleanup functions in useEffect run at this time."
  },
  {
    id: 9,
    question: "What's the difference between useMemo and useCallback?",
    options: [
      "No difference, they're aliases",
      "useMemo returns a memoized value, useCallback returns a memoized function",
      "useMemo is for objects, useCallback is for arrays",
      "useMemo is faster than useCallback"
    ],
    correct: 1,
    explanation: "useMemo memoizes the result of a computation, useCallback memoizes the function itself."
  },
  {
    id: 10,
    question: "What is prop drilling?",
    options: [
      "Optimizing props for performance",
      "Passing props through multiple component layers",
      "Creating dynamic props",
      "Validating props with TypeScript"
    ],
    correct: 1,
    explanation: "Prop drilling is passing props through intermediate components that don't need them to reach deeply nested components."
  },
  {
    id: 11,
    question: "What does the useContext hook do?",
    options: [
      "Creates a new context",
      "Consumes a context value",
      "Updates context providers",
      "Deletes unused contexts"
    ],
    correct: 1,
    explanation: "useContext lets you read and subscribe to context from your component without nesting."
  },
  {
    id: 12,
    question: "What is the Virtual DOM?",
    options: [
      "A backup copy of the DOM",
      "A lightweight representation of the real DOM",
      "A testing environment",
      "A browser API"
    ],
    correct: 1,
    explanation: "The Virtual DOM is a lightweight copy of the actual DOM that React uses to optimize updates."
  },
  {
    id: 13,
    question: "When should you use useLayoutEffect instead of useEffect?",
    options: [
      "Always, it's better",
      "When you need to measure DOM elements before paint",
      "For async operations",
      "For event handlers"
    ],
    correct: 1,
    explanation: "useLayoutEffect runs synchronously after DOM mutations but before paint, useful for DOM measurements."
  },
  {
    id: 14,
    question: "What is React Suspense used for?",
    options: [
      "Pausing component rendering",
      "Handling loading states for async operations",
      "Error boundaries",
      "Component lifecycle management"
    ],
    correct: 1,
    explanation: "Suspense lets you display a fallback while waiting for async operations like code splitting or data fetching."
  },
  {
    id: 15,
    question: "What's the correct way to update state based on previous state?",
    options: [
      "setState(state + 1)",
      "setState(prevState => prevState + 1)",
      "state = state + 1",
      "setState(new State())"
    ],
    correct: 1,
    explanation: "Use the functional form setState(prev => prev + 1) to ensure you're working with the latest state."
  }
];

export default function ReactQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState([]);

  const handleAnswer = (index) => {
    if (selectedAnswer !== null) return;
    
    setSelectedAnswer(index);
    const isCorrect = index === questions[currentQuestion].correct;
    
    if (isCorrect) {
      setScore(score + 1);
    }
    
    setAnsweredQuestions([...answeredQuestions, {
      question: currentQuestion,
      correct: isCorrect
    }]);
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setAnsweredQuestions([]);
  };

  const getScoreMessage = () => {
    const percentage = (score / questions.length) * 100;
    if (percentage >= 90) return "Excellent! You're a React expert! 🚀";
    if (percentage >= 70) return "Great job! You know React well! 👍";
    if (percentage >= 50) return "Good effort! Keep practicing! 💪";
    return "Keep learning! Review the concepts and try again! 📚";
  };

  if (showResult) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-3xl font-bold text-center text-indigo-600 mb-6">
            Quiz Complete!
          </h1>
          
          <div className="text-center mb-8">
            <div className="text-6xl font-bold text-indigo-600 mb-4">
              {score}/{questions.length}
            </div>
            <div className="text-xl text-gray-700 mb-2">
              {Math.round((score / questions.length) * 100)}% Correct
            </div>
            <div className="text-lg text-gray-600 font-medium">
              {getScoreMessage()}
            </div>
          </div>

          <div className="space-y-4 mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Review:</h2>
            {answeredQuestions.map((ans, idx) => (
              <div key={idx} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                {ans.correct ? (
                  <CheckCircle className="text-green-500 flex-shrink-0" size={24} />
                ) : (
                  <XCircle className="text-red-500 flex-shrink-0" size={24} />
                )}
                <span className="text-gray-700">Question {ans.question + 1}</span>
              </div>
            ))}
          </div>

          <button
            onClick={resetQuiz}
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition flex items-center justify-center gap-2"
          >
            <RotateCcw size={20} />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const q = questions[currentQuestion];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="flex justify-between items-center mb-6">
            <span className="text-sm font-semibold text-indigo-600">
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <span className="text-sm font-semibold text-gray-600">
              Score: {score}
            </span>
          </div>

          <div className="mb-2">
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-indigo-600 transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-8 mt-8">
            {q.question}
          </h2>

          <div className="space-y-3 mb-8">
            {q.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrect = index === q.correct;
              const showCorrect = selectedAnswer !== null && isCorrect;
              const showIncorrect = selectedAnswer !== null && isSelected && !isCorrect;

              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  disabled={selectedAnswer !== null}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                    showCorrect
                      ? 'border-green-500 bg-green-50'
                      : showIncorrect
                      ? 'border-red-500 bg-red-50'
                      : isSelected
                      ? 'border-indigo-500 bg-indigo-50'
                      : 'border-gray-200 hover:border-indigo-300 hover:bg-indigo-50'
                  } ${selectedAnswer !== null ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-800">{option}</span>
                    {showCorrect && <CheckCircle className="text-green-500" size={24} />}
                    {showIncorrect && <XCircle className="text-red-500" size={24} />}
                  </div>
                </button>
              );
            })}
          </div>

          {selectedAnswer !== null && (
            <div className="mb-6 p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
              <p className="text-sm font-semibold text-blue-900 mb-1">Explanation:</p>
              <p className="text-sm text-blue-800">{q.explanation}</p>
            </div>
          )}

          {selectedAnswer !== null && (
            <button
              onClick={nextQuestion}
              className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
            >
              {currentQuestion < questions.length - 1 ? 'Next Question' : 'See Results'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}