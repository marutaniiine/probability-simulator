import { useState } from 'react'
import type { SimulationType } from './types'
import SimulationSelector from './components/SimulationSelector'
import SimulationRunner from './components/SimulationRunner'
import ResultsDisplay from './components/ResultsDisplay'
import './App.css'

function App() {
  const [selectedSimulation, setSelectedSimulation] = useState<SimulationType | null>(null)
  const [isRunning, setIsRunning] = useState(false)
  const [results, setResults] = useState<number[]>([])
  const [totalTrials, setTotalTrials] = useState(0)
  const [progress, setProgress] = useState(0)

  const resetSimulation = () => {
    setIsRunning(false)
    setResults([])
    setTotalTrials(0)
    setProgress(0)
  }

  const startSimulation = (trials: number, speed: number) => {
    resetSimulation()
    setIsRunning(true)
    runSimulation(trials, speed)
  }

  const runSimulation = (trials: number, speed: number) => {
    const tempResults: number[] = []
    let completed = 0
    const batchSize = Math.max(1, Math.floor(trials / 100))
    const delay = speed === 3 ? 0 : speed === 2 ? 10 : 30

    const processBatch = () => {
      const end = Math.min(completed + batchSize, trials)

      for (let i = completed; i < end; i++) {
        const result = simulateOnce(selectedSimulation!)
        tempResults.push(result)
      }

      completed = end
      setResults([...tempResults])
      setTotalTrials(completed)
      setProgress(Math.floor((completed / trials) * 100))

      if (completed < trials) {
        setTimeout(processBatch, delay)
      } else {
        setIsRunning(false)
      }
    }

    processBatch()
  }

  const simulateOnce = (type: SimulationType): number => {
    switch (type) {
      case 'coin':
        return Math.random() < 0.5 ? 0 : 1 // 0: 表, 1: 裏

      case 'dice':
        return Math.floor(Math.random() * 6) + 1

      case 'dice2':
        const d1 = Math.floor(Math.random() * 6) + 1
        const d2 = Math.floor(Math.random() * 6) + 1
        return d1 + d2

      case 'gacha-ssr':
        return Math.random() < 0.03 ? 1 : 0 // 3% SSR

      case 'gacha-sr':
        const rand = Math.random()
        if (rand < 0.03) return 2 // SSR 3%
        if (rand < 0.15) return 1 // SR 12%
        return 0 // R 85%

      case 'lottery':
        const lottoRand = Math.random()
        if (lottoRand < 0.0001) return 5 // 1等 0.01%
        if (lottoRand < 0.001) return 4 // 2等 0.09%
        if (lottoRand < 0.01) return 3 // 3等 0.9%
        if (lottoRand < 0.1) return 2 // 4等 9%
        if (lottoRand < 0.3) return 1 // 5等 20%
        return 0 // ハズレ 70.01%

      default:
        return 0
    }
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1 className="title">
            <span className="icon">🎲</span>
            確率シミュレーター
          </h1>
          <p className="subtitle">確率を目で見て体感しよう</p>
        </div>
      </header>

      <main className="main">
        {!selectedSimulation ? (
          <SimulationSelector onSelect={setSelectedSimulation} />
        ) : (
          <div className="simulation-area">
            <button
              className="back-button"
              onClick={() => {
                setSelectedSimulation(null)
                resetSimulation()
              }}
            >
              ← シミュレーションを選び直す
            </button>

            <SimulationRunner
              simulation={selectedSimulation}
              isRunning={isRunning}
              onStart={startSimulation}
              onReset={resetSimulation}
              progress={progress}
            />

            {totalTrials > 0 && (
              <ResultsDisplay
                simulation={selectedSimulation}
                results={results}
                totalTrials={totalTrials}
              />
            )}
          </div>
        )}
      </main>

      <footer className="footer">
        <p>© 2026 確率シミュレーター</p>
      </footer>
    </div>
  )
}

export default App
