import React, { useState } from "react";
import PokemonApplication from "./PokemonApplication";

export default function App() {
  const [started, setStarted] = useState(false);

  return (
    <div className="app">
      {!started ? (
        <div className="start-screen">
          <button className="start-btn" onClick={() => setStarted(true)}>
            Start Pokemon App
          </button>
        </div>
      ) : (
        <PokemonApplication />
      )}
    </div>
  );
}
