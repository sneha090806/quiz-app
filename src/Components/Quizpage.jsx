import { useParams } from "react-router-dom";
import { useState } from "react";

const mockQuestions = {
  1: [
    { id: 101, text: "What is JVM?", options: ["Java Virtual Machine", "Java Very Much", "Just Virtual Memory", "None"], correct: 0 },
    { id: 102, text: "Which is not a Java feature?", options: ["Object-Oriented", "Portable", "Pointers", "Secure"], correct: 2 },
    { id: 103, text: "Which company developed Java?", options: ["Microsoft", "Sun Microsystems", "Oracle", "Google"], correct: 1 },
    { id: 104, text: "Which keyword is used to inherit a class in Java?", options: ["this", "super", "extends", "inherits"], correct: 2 },
    { id: 105, text: "What is the extension of Java bytecode files?", options: [".java", ".class", ".jar", ".exe"], correct: 1 },
    { id: 106, text: "Which method is the entry point in Java programs?", options: ["start()", "main()", "run()", "init()"], correct: 1 },
    { id: 107, text: "Java is a ___ language?", options: ["Low-level", "Middle-level", "High-level", "Machine"], correct: 2 }
  ],
  2: [
    { id: 201, text: "React is a ___ ?", options: ["Library", "Framework", "Language", "Database"], correct: 0 },
    { id: 202, text: "Which hook is used for state?", options: ["useData", "useState", "useClass", "useVar"], correct: 1 },
    { id: 203, text: "React is developed by ___ ?", options: ["Google", "Microsoft", "Facebook", "Amazon"], correct: 2 },
    { id: 204, text: "Which file extension is common in React?", options: [".js", ".jsx", ".html", ".ts"], correct: 1 },
    { id: 205, text: "Which hook is used for side effects?", options: ["useTask", "useSide", "useEffect", "useAction"], correct: 2 },
    { id: 206, text: "JSX stands for ___ ?", options: ["JavaScript XML", "Java Syntax Extension", "JavaScript Execute", "JSON XML"], correct: 0 },
    { id: 207, text: "Virtual DOM improves ___ ?", options: ["Speed", "Security", "Memory", "Complexity"], correct: 0 }
  ]
};

export default function QuizPage() {
  const { id } = useParams();
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  const questions = mockQuestions[id] || [];

  function choose(qid, index) {
    setAnswers(prev => ({ ...prev, [qid]: index }));
  }

  function submit() {
    let correct = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correct) correct++;
    });
    setResult({ total: questions.length, correct });
  }

  if (result) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
        <div className="card shadow-lg p-4 text-center" style={{ maxWidth: "500px", width: "100%" }}>
          <h3 className="mb-3 text-success">🎉 Result</h3>
          <p className="lead">
            Score: <strong>{result.correct}/{result.total}</strong><br />
            Percentage: <strong>{((result.correct / result.total) * 100).toFixed(2)}%</strong>
          </p>
          <button className="btn btn-primary mt-3" onClick={() => setResult(null)}>Try Again</button>
        </div>
      </div>
    );
  }

  return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
      <div className="card shadow-lg p-4" style={{ maxWidth: "700px", width: "100%" }}>
        <h3 className="mb-4 text-center text-primary">📝 Quiz</h3>
        {questions.map((q, idx) => (
          <div key={q.id} className="mb-4">
            <p><strong>{idx + 1}.</strong> {q.text}</p>
            {q.options.map((opt, i) => (
              <div className="form-check" key={i}>
                <input
                  className="form-check-input"
                  type="radio"
                  name={`q-${q.id}`}
                  onChange={() => choose(q.id, i)}
                  checked={answers[q.id] === i}
                />
                <label className="form-check-label">{opt}</label>
              </div>
            ))}
          </div>
        ))}
        <button className="btn btn-success w-100" onClick={submit}>Submit</button>
      </div>
    </div>
  );
}
