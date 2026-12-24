import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL;

function GamePage({ configuration }) {
  const [playerMove, setPlayerMove] = useState("");
  const [gameResult, setGameResult] = useState(null);
  const [commitment, setCommitment] = useState(null);
  const [roundStarted, setRoundStarted] = useState(false);
  const [configurationError, setConfigurationError] = useState(null);

  const moves = configuration?.moves ?? [];
  const outcomeNames = {
  0: 'Win',
  1: 'Lose',
  2: 'Draw'
  };

  useEffect(() => {
    if (!configuration) return;
    async function startRound() {
        const startResponse = await fetch(`${API_URL}/game/start`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(configuration)
        });
        if (!startResponse.ok) {
            const error = await startResponse.text();
            setConfigurationError(error);
            setRoundStarted(false);
            return;
        }
        setConfigurationError(null);
        const startData = await startResponse.json();
        setCommitment(startData);
        setRoundStarted(true);
    }

    startRound().catch(error => {
      console.error(error);
    });
    
  }, [configuration]);

  async function handleCalculate(){
    const response = await fetch(`${API_URL}/game/play`,
      {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type' : 'application/json'
        },
        body: JSON.stringify(playerMove)
      });
    if (!response.ok) {
      throw new Error('Failed to calculate result');
    }
    const data = await response.json();
    setGameResult(data);
  }

  async function handleStartAgain()
  {
    setPlayerMove("");
    setGameResult(null);
    setCommitment(null);
    setRoundStarted(false);

    const startResponse = await fetch(`${API_URL}/game/start`, {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(configuration)
    });
    if (!startResponse.ok) {
      throw new Error('Failed to load commitment');
    }
    const startData = await startResponse.json();
    setCommitment(startData);

    setRoundStarted(true);
  }
 
  return (
    <main className="game">
      <h1>My Game</h1>
      {configurationError && (
        <p className="error">{configurationError}</p>
        )}
      <section className="move-selection">
        <label htmlFor="move">Choose your move</label>
        <select id="move"
                value={playerMove}
                onChange={(event)=> setPlayerMove(event.target.value)}
                disabled={!roundStarted || gameResult !== null}
        >
          <option value="">Select your move</option>
          {moves.map((move) => (
          <option key={move.id} value={move.id}>
            {move.name}
          </option>
        ))}
        </select>
      </section>

      <section className="game-result">
        <div className="player">
          <h2>You</h2>
          <p>
            {moves.find(move => move.id === playerMove)?.name || '?'}
          </p>
        </div>
        <div className="result">
          <h2>Vs</h2>
          <p>{outcomeNames[gameResult?.outcome] ?? ''}</p>
        </div>
        <div className="computer">
          <h2>Computer</h2>
          
          <p>{gameResult ? "" : roundStarted ? 'Move confirmed' : 'Preparing round...'}</p>
          <p>{gameResult?.computerMove ?? ''}</p>
        </div>
      </section>

      <button
        type="button"
        onClick={handleCalculate}
        disabled={!playerMove || !roundStarted || gameResult !== null}
      >
        Calculate result
      </button>

      {gameResult && (
        <button type="button" onClick={handleStartAgain}>
          Start again
        </button>
      )}

      <section className="current-configuration">
        <h2>Current configuration</h2>

        <ol>
            {moves.map((move) => (
            <li key={move.id}>
                {move.name}
            </li>
            ))}
        </ol>

        <Link to="/configuration">
            Edit configuration
        </Link>
        </section>
        <hr></hr>
        <p>each chosen move defeats (n - 1)/2 of the subsequent moves</p>
    </main>
    )
}

export default GamePage;