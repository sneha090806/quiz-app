import logo from './logo.svg';
import './App.css';
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import QuizList from "./Components/QuizList";
import QuizPage from "./Components/Quizpage";

function App() {
  return (
    <>
    <Router>
      <nav className="navbar navbar-expand-lg navbar-light bg-light px-3">
        <Link className="navbar-brand" to="/">Online Quiz</Link>
      </nav>
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<QuizList />} />
          <Route path="/quiz/:id" element={<QuizPage />} />
        </Routes>
      </div>
    </Router>
    
    </>
  );
}

export default App;
