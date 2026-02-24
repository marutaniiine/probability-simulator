import type { SimulationType } from '../types'
import { SIMULATIONS } from '../types'
import './SimulationSelector.css'

interface Props {
  onSelect: (type: SimulationType) => void
}

export default function SimulationSelector({ onSelect }: Props) {
  return (
    <div className="selector-container">
      <h2 className="selector-title">シミュレーションを選択</h2>
      <p className="selector-description">
        確率の不思議を体験しよう。試行回数を増やすほど、理論値に近づいていきます。
      </p>

      <div className="simulation-grid">
        {SIMULATIONS.map((sim) => (
          <button
            key={sim.id}
            className="simulation-card"
            onClick={() => onSelect(sim.id)}
          >
            <div className="card-icon">{sim.icon}</div>
            <h3 className="card-title">{sim.name}</h3>
            <p className="card-description">{sim.description}</p>
            <div className="card-footer">
              <span className="outcome-count">
                {sim.outcomes.length}種類の結果
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
