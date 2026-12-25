
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL;

function GamePage({ configuration }) {
  const [playerMove, setPlayerMove] = useState("");
  const [gameResult, setGameResult] = useState(null);
  const [commitment, setCommitment] = useState(null);
  const [roundStarted, setRoundStarted] = useState(false);
  const [configurationError, setConfigurationError] = useState(null);
  const [calculatedHash, setCalculatedHash] = useState(null);
  const [verificationError, setVerificationError] = useState(null);

  const moves = configuration?.moves ?? [];

  const outcomeNames = {
    0: 'Win',
    1: 'Lose',
    2: 'Draw'
  };

  useEffect(() => {
    if (!configuration) return;

    async function startRound() {
      setPlayerMove("");
      setGameResult(null);
      setCommitment(null);
      setCalculatedHash(null);
      setRoundStarted(false);
      setConfigurationError(null);
      setVerificationError(null);

      const response = await fetch(`${API_URL}/game/start`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(configuration)
      });

      if (!response.ok) {
        const error = await response.text();
        setConfigurationError(error);
        return;
      }

      const data = await response.json();

      setCommitment(data.commitment);
      setRoundStarted(true);
    }

    startRound().catch(error => {
      console.error(error);
      setConfigurationError('Failed to start the round');
    });

  }, [configuration]);

  async function handleCalculate() {
    try {
      const response = await fetch(`${API_URL}/game/play`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(playerMove)
      });

      if (!response.ok) {
        throw new Error('Failed to calculate result');
      }

      const data = await response.json();
      setGameResult(data);

    } catch (error) {
      console.error(error);
      setConfigurationError('Failed to calculate result');
    }
  }

  async function handleStartAgain() {
    setPlayerMove("");
    setGameResult(null);
    setCommitment(null);
    setRoundStarted(false);
    setCalculatedHash(null);
    setVerificationError(null);
    setConfigurationError(null);

    try {
      const response = await fetch(`${API_URL}/game/start`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(configuration)
      });

      if (!response.ok) {
        throw new Error('Failed to load commitment');
      }

      const data = await response.json();

      setCommitment(data.commitment);
      setRoundStarted(true);

    } catch (error) {
      console.error(error);
      setConfigurationError('Failed to start a new round');
    }
  }

  async function handleVerification() {
    setVerificationError(null);

    if (gameResult === null) return;

    try {
      const response = await fetch(`${API_URL}/game/verify`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          computerMove: gameResult.computerMove,
          secret: gameResult.secret
        })
      });

      if (!response.ok) {
        throw new Error('Failed to verify the game');
      }

      const data = await response.json();
      setCalculatedHash(data.calculatedHash);

    } catch (error) {
      console.error(error);
      setVerificationError('Failed to verify the game');
    }
  }

  return (
    <main className="game">
      <h1>My Game</h1>

      {configurationError && (
        <p className="error">{configurationError}</p>
      )}

      {verificationError && (
        <p className="error">{verificationError}</p>
      )}

      <section className="move-selection">
        <label htmlFor="move">Choose your move</label>

        <select
          id="move"
          value={playerMove}
          onChange={(event) => setPlayerMove(event.target.value)}
          disabled={!roundStarted || gameResult !== null}
        >
          <option value="">Select your move</option>

          {moves.map(move => (
            <option key={move.id} value={move.id}>
              {move.name}
            </option>
          ))}
        </select>
      </section>

      <section className="game-result">
        <div className="player">
          <h2>You</h2>
          <p>{gameResult?.playerMove?.name ?? '?'}</p>
        </div>

        <div className="result">
          <h2>Vs</h2>
          <p>{outcomeNames[gameResult?.outcome] ?? ''}</p>
        </div>

        <div className="computer">
          <h2>Computer</h2>
          <p>
            {gameResult ? '' : roundStarted
              ? 'Move confirmed'
              : 'Preparing round...'}
          </p>
          <p>{gameResult?.computerMove?.name ?? ''}</p>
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

      <hr />

      <section className="commitment">
        <h2>Fairness of the game</h2>

        <p>Original commitment: {commitment ?? ''}</p>

        {calculatedHash && (
          <>
            <p>Calculated hash: {calculatedHash}</p>
            <p className={calculatedHash === commitment ? 'success' : 'error'}>
              Verification result:{' '}
              {calculatedHash === commitment
                ? 'The game was played fairly'
                : 'Verification failed'}
            </p>
          </>
        )}

        {gameResult && (
          <>
            <p>Computer move: {gameResult.computerMove.name}</p>
            <p>Secret key: {gameResult.secret}</p>
          </>
        )}

        <button
          type="button"
          onClick={handleVerification}
          disabled={!gameResult || calculatedHash !== null}
        >
          Check fairness
        </button>
      </section>

      <hr />

      <section className="current-configuration">
        <h2>Current configuration</h2>
        <Link to="/configuration">
          Edit configuration
        </Link>
        <ol>
          {moves.map(move => (
            <li key={move.id}>{move.name}</li>
          ))}
        </ol>
      </section>

      <hr />

      <p>Each chosen move defeats (n - 1)/2 of the subsequent moves.</p>
    </main>
  );
}

export default GamePage;
