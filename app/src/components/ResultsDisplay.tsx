import { useMemo } from 'react'
import type { SimulationType } from '../types'
import { SIMULATIONS } from '../types'
import './ResultsDisplay.css'

interface Props {
  simulation: SimulationType
  results: number[]
  totalTrials: number
}

export default function ResultsDisplay({
  simulation,
  results,
  totalTrials,
}: Props) {
  const config = SIMULATIONS.find((s) => s.id === simulation)!

  const stats = useMemo(() => {
    const counts = new Map<number, number>()

    results.forEach((result) => {
      counts.set(result, (counts.get(result) || 0) + 1)
    })

    return config.outcomes.map((outcome) => {
      const count = counts.get(outcome.value) || 0
      const actualRate = totalTrials > 0 ? count / totalTrials : 0
      const diff = actualRate - outcome.probability

      return {
        ...outcome,
        count,
        actualRate,
        diff,
      }
    })
  }, [results, totalTrials, config.outcomes])

  const maxCount = Math.max(...stats.map((s) => s.count), 1)

  return (
    <div className="results-container">
      <h3 className="results-title">シミュレーション結果</h3>
      <p className="results-subtitle">試行回数: {totalTrials.toLocaleString()}回</p>

      <div className="results-grid">
        {stats.map((stat) => {
          const barWidth = (stat.count / maxCount) * 100
          const diffSign = stat.diff > 0 ? '+' : ''
          const diffPercent = (stat.diff * 100).toFixed(2)
          const isRare = stat.probability <= 0.05 && stat.count > 0
          const isUltraRare = stat.probability <= 0.001 && stat.count > 0

          return (
            <div key={stat.value} className={`result-item ${isRare ? 'rare' : ''} ${isUltraRare ? 'ultra-rare' : ''}`}>
              <div className="result-header">
                <span className="result-label">{stat.label}</span>
                <span className="result-count">{stat.count}回</span>
              </div>

              <div className="result-bar-container">
                <div
                  className="result-bar"
                  style={{
                    width: `${barWidth}%`,
                    background: stat.color,
                  }}
                />
              </div>

              <div className="result-stats">
                <div className="stat-item">
                  <span className="stat-label">実測値</span>
                  <span className="stat-value">
                    {(stat.actualRate * 100).toFixed(2)}%
                  </span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">理論値</span>
                  <span className="stat-value">
                    {(stat.probability * 100).toFixed(2)}%
                  </span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">差分</span>
                  <span
                    className={`stat-value ${
                      Math.abs(stat.diff) < 0.01
                        ? 'diff-good'
                        : Math.abs(stat.diff) < 0.05
                        ? 'diff-ok'
                        : 'diff-bad'
                    }`}
                  >
                    {diffSign}
                    {diffPercent}%
                  </span>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="insight-box">
        <h4 className="insight-title">💡 確率の不思議</h4>
        <p className="insight-text">
          試行回数が少ないと理論値からズレますが、<strong>回数を増やせば増やすほど本当の確率に近づいていきます</strong>。
        </p>
        <p className="insight-text">
          例えば、コイン投げ10回では表が7回出ることもありますが、10,000回投げると
          ほぼ50%に近づきます。これが「確率の面白いところ」です！
        </p>
      </div>
    </div>
  )
}
