import { useState } from 'react'
import type { SimulationType } from '../types'
import { SIMULATIONS } from '../types'
import './SimulationRunner.css'

interface Props {
  simulation: SimulationType
  isRunning: boolean
  onStart: (trials: number, speed: number) => void
  onReset: () => void
  progress: number
}

export default function SimulationRunner({
  simulation,
  isRunning,
  onStart,
  onReset,
  progress,
}: Props) {
  const [trials, setTrials] = useState(100)
  const [speed, setSpeed] = useState(2)

  const config = SIMULATIONS.find((s) => s.id === simulation)!

  const handleStart = () => {
    onStart(trials, speed)
  }

  const trialPresets = [
    { label: '100回', value: 100 },
    { label: '500回', value: 500 },
    { label: '1,000回', value: 1000 },
    { label: '5,000回', value: 5000 },
    { label: '10,000回', value: 10000 },
  ]

  const speedOptions = [
    { label: '遅い', value: 1 },
    { label: '標準', value: 2 },
    { label: '高速', value: 3 },
  ]

  return (
    <div className="runner-container">
      <div className="runner-header">
        <div className="runner-icon">{config.icon}</div>
        <div>
          <h2 className="runner-title">{config.name}</h2>
          <p className="runner-description">{config.description}</p>
        </div>
      </div>

      <div className="controls-section">
        <div className="control-group">
          <label className="control-label">試行回数</label>
          <div className="preset-buttons">
            {trialPresets.map((preset) => (
              <button
                key={preset.value}
                className={`preset-btn ${trials === preset.value ? 'active' : ''}`}
                onClick={() => setTrials(preset.value)}
                disabled={isRunning}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="control-group">
          <label className="control-label">速度</label>
          <div className="speed-buttons">
            {speedOptions.map((option) => (
              <button
                key={option.value}
                className={`speed-btn ${speed === option.value ? 'active' : ''}`}
                onClick={() => setSpeed(option.value)}
                disabled={isRunning}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="action-buttons">
          {!isRunning ? (
            <button className="start-btn" onClick={handleStart}>
              シミュレーション開始
            </button>
          ) : (
            <div className="running-state">
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="progress-text">実行中... {progress}%</p>
            </div>
          )}

          {!isRunning && progress > 0 && (
            <button className="reset-btn" onClick={onReset}>
              リセット
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
