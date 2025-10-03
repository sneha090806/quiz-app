import { Link } from "react-router-dom";

const mockQuizzes = [
  { id: 1, title: "Java Basics", duration: 10 },
  { id: 2, title: "React Fundamentals", duration: 15 }
];

export default function QuizList() {
  return (
    <div>
      <h3>Available Quizzes</h3>
      <ul className="list-group">
        {mockQuizzes.map(q => (
          <li className="list-group-item d-flex justify-content-between align-items-center" key={q.id}>
            <div>{q.title} <small className="text-muted">({q.duration} min)</small></div>
            <Link to={`/quiz/${q.id}`} className="btn btn-primary btn-sm">Start</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
