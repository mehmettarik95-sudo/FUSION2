import { useState, useEffect } from "react";

// --- Question Bank ---
const QUESTION_BANK_EXPANDED_EXPANDED = {
  joints: [
    { q: "What joint allows rotation + sliding along a path?", options: ["Revolute", "Slider", "Pin-Slot", "Planar"], a: "Pin-Slot" },
    { q: "Which joint only allows rotation?", options: ["Rigid", "Revolute", "Slider", "Cylindrical"], a: "Revolute" },
    { q: "Which joint allows rotation AND sliding along the same axis?", options: ["Cylindrical", "Slider", "Rigid", "Ball"], a: "Cylindrical" },
    { q: "Which joint locks all motion?", options: ["Rigid", "Slider", "Ball", "Cylindrical"], a: "Rigid" },
    { q: "Which joint is best for a hinge?", options: ["Revolute", "Slider", "Planar", "Ball"], a: "Revolute" }
  ],
  sketches: [
    { q: "Which constraint makes lines stay at 90°?", options: ["Perpendicular", "Parallel", "Horizontal", "Collinear"], a: "Perpendicular" },
    { q: "Which constraint makes a point lie on a curve?", options: ["Tangent", "Concentric", "Coincident", "Fix"], a: "Coincident" },
    { q: "What color means fully constrained?", options: ["Black", "Blue", "Red", "Green"], a: "Black" },
    { q: "Which tool mirrors sketch geometry?", options: ["Mirror", "Pattern", "Offset", "Trim"], a: "Mirror" },
    { q: "Which constraint forces two curves to share a tangent?", options: ["Tangent", "Equal", "Coincident", "Fix"], a: "Tangent" }
  ],
  drawings: [
    { q: "What does the Base View do?", options: ["Creates the first view", "Creates all views automatically", "Adds dimensions", "Creates exploded views"], a: "Creates the first view" },
    { q: "What command creates a projected view?", options: ["Insert View", "Project View", "Auxiliary", "Section"], a: "Project View" },
    { q: "Which view shows a cut-through?", options: ["Section View", "Detail View", "Projected View", "Base View"], a: "Section View" },
    { q: "Which view zooms in on a small feature?", options: ["Detail View", "Section View", "Projected View", "Base View"], a: "Detail View" },
    { q: "Which tool adds centerlines?", options: ["Centerline", "Dimension", "Text", "Balloon"], a: "Centerline" }
  ]
};

function getRandomQuestions(num = 10) {
  const all = Object.values(QUESTION_BANK).flat();
  return [...all].sort(() => 0.5 - Math.random()).slice(0, num);
}

export default function FusionQuizApp() {
  const [mode, setMode] = useState("menu");
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [wrong, setWrong] = useState([]);
  const [finished, setFinished] = useState(false);
  const [historyWrong, setHistoryWrong] = useState([]);

  const startFull = () => {
    const q = getRandomQuestions(10);
    setQuestions(q);
    setIndex(0);
    setScore(0);
    setWrong([]);
    setFinished(false);
    setMode("quiz");
  };

  const startWrongOnly = () => {
    if (historyWrong.length === 0) return alert("You have no wrong-answer history yet.");
    const q = [...historyWrong].sort(() => 0.5 - Math.random()).slice(0, 10);
    setQuestions(q);
    setIndex(0);
    setScore(0);
    setWrong([]);
    setFinished(false);
    setMode("quiz");
  };

  const selectAnswer = (option) => {
    if (selected) return;
    setSelected(option);
    const correct = questions[index].a;
    if (option === correct) {
      setScore(score + 1);
    } else {
      setWrong([...wrong, questions[index]]);
    }
  };

  const next = () => {
    if (index + 1 >= questions.length) {
      setFinished(true);
      setHistoryWrong([...historyWrong, ...wrong]);
      return;
    }
    setIndex(index + 1);
    setSelected(null);
  };

  const retake = () => {
    startFull();
  };

  return (
    <div className="p-6 max-w-2xl mx-auto space-y-6">
      {mode === "menu" && (
        <div className="space-y-4">
          <h1 className="text-3xl font-bold">Fusion Certification Practice</h1>
          <button className="btn" onClick={startFull}>Start Full Test</button>
          <button className="btn" onClick={startWrongOnly}>Practice My Weak Topics</button>
        </div>
      )}

      {mode === "quiz" && !finished && (
        <div>
          <h2 className="text-xl font-bold">Question {index + 1}/{questions.length}</h2>
          <p className="text-lg mt-2">{questions[index].q}</p>
          <div className="mt-4 space-y-2">
            {questions[index].options.map((opt) => (
              <button
                key={opt}
                onClick={() => selectAnswer(opt)}
                className={`btn w-full ${selected === opt ? (opt === questions[index].a ? "bg-green-500" : "bg-red-500") : ""}`}
              >
                {opt}
              </button>
            ))}
          </div>
          {selected && (
            <button className="btn mt-4" onClick={next}>Next</button>
          )}
        </div>
      )}

      {finished && (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Results</h2>
          <p className="text-xl">Score: {score}/{questions.length} ({Math.round((score/questions.length)*100)}%)</p>

          <button className="btn" onClick={retake}>Retake Full Test</button>
          <button className="btn" onClick={() => setMode("menu")}>Main Menu</button>
        </div>
      )}
    </div>
  );
}
