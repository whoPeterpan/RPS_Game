import React, { useState } from "react";

function App() {
  const choices = ["rock", "paper", "scissors"];

  const [userChoice, setUserChoice] = useState("");
  const [computerChoice, setComputerChoice] = useState("");
  const [result, setResult] = useState("");

  const [userScore, setUserScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);

  const [rounds, setRounds] = useState(0);
  const [history, setHistory] = useState([]);
  const [streak, setStreak] = useState(0);

  function play(choice) {
    let comp = choices[Math.floor(Math.random() * 3)];

    setUserChoice(choice);
    setComputerChoice(comp);
    setRounds(rounds + 1);

    let res = "";

    if (choice === comp) {
      res = "Draw";
      setStreak(0);
    } else if (
      (choice === "rock" && comp === "scissors") ||
      (choice === "paper" && comp === "rock") ||
      (choice === "scissors" && comp === "paper")
    ) {
      res = "You Win";
      setUserScore(userScore + 1);
      setStreak(streak + 1);
    } else {
      res = "Computer Wins";
      setComputerScore(computerScore + 1);
      setStreak(0);
    }

    setResult(res);

    setHistory([
      ...history,
      {
        r: rounds + 1,
        u: choice,
        c: comp,
        res: res,
      },
    ]);
  }

  function reset() {
    setUserChoice("");
    setComputerChoice("");
    setResult("");
    setUserScore(0);
    setComputerScore(0);
    setRounds(0);
    setHistory([]);
    setStreak(0);
  }

  return (
    <div>
      <h1>Computer : You</h1>

      <h2>
        {computerChoice} : {userChoice}
      </h2>

      <h3>
        {computerScore} : {userScore}
      </h3>

      <p>Rounds: {rounds}</p>
      <p>🔥 Streak: {streak}</p>

      <h2>{result}</h2>

      <div style={{ margin: "15px" }}>
        <button onClick={() => play("rock")}>🪨</button>
        <button onClick={() => play("paper")}>📄</button>
        <button onClick={() => play("scissors")}>✂️</button>
      </div>

      <button onClick={reset}>Reset</button>

      <h3 style={{ marginTop: "20px" }}>History</h3>
      
      <ul>
        {history.map((h, i) => (
          <li key={i}>
            {h.r}. {h.u} vs {h.c} → {h.res}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;