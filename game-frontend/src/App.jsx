import { Routes, Route } from 'react-router-dom'
import GamePage from './pages/GamePage'
import ConfigurationPage from './pages/ConfigurationPage'
import { useState, useEffect } from 'react'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [configuration, setConfiguration] = useState(null);
  useEffect(() => {
    async function loadConfiguration() {
      const response = await fetch(`${API_URL}/configuration/default`);
      if (!response.ok) {
        throw new Error('Failed to load configuration');
      }

      const data = await response.json();
      setConfiguration(data);
    }

    loadConfiguration().catch(console.error);
  }, []);

  return (
    <Routes>
      <Route path="/" element={<GamePage 
      configuration={configuration}
      />} />

      <Route path="/configuration" element={<ConfigurationPage 
      configuration={configuration}
      setConfiguration={setConfiguration} />} />
    </Routes>
  )
}

export default App
