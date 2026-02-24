export type SimulationType = 'coin' | 'dice' | 'dice2' | 'gacha-ssr' | 'gacha-sr' | 'lottery'

export interface SimulationConfig {
  id: SimulationType
  name: string
  description: string
  icon: string
  outcomes: OutcomeConfig[]
}

export interface OutcomeConfig {
  label: string
  value: number
  probability: number
  color: string
}

export const SIMULATIONS: SimulationConfig[] = [
  {
    id: 'coin',
    name: 'コイン投げ',
    description: '表か裏か。確率50%ずつの最もシンプルな確率実験',
    icon: '🪙',
    outcomes: [
      { label: '表', value: 0, probability: 0.5, color: '#fbbf24' },
      { label: '裏', value: 1, probability: 0.5, color: '#60a5fa' },
    ],
  },
  {
    id: 'dice',
    name: 'サイコロ（1個）',
    description: '1〜6の目が出る。各目の確率は16.67%',
    icon: '🎲',
    outcomes: [
      { label: '1', value: 1, probability: 1 / 6, color: '#ef4444' },
      { label: '2', value: 2, probability: 1 / 6, color: '#f97316' },
      { label: '3', value: 3, probability: 1 / 6, color: '#fbbf24' },
      { label: '4', value: 4, probability: 1 / 6, color: '#22c55e' },
      { label: '5', value: 5, probability: 1 / 6, color: '#3b82f6' },
      { label: '6', value: 6, probability: 1 / 6, color: '#a855f7' },
    ],
  },
  {
    id: 'dice2',
    name: 'サイコロ（2個）',
    description: '2個のサイコロの合計値。7が最も出やすい',
    icon: '🎲🎲',
    outcomes: [
      { label: '2', value: 2, probability: 1 / 36, color: '#dc2626' },
      { label: '3', value: 3, probability: 2 / 36, color: '#ea580c' },
      { label: '4', value: 4, probability: 3 / 36, color: '#f59e0b' },
      { label: '5', value: 5, probability: 4 / 36, color: '#facc15' },
      { label: '6', value: 6, probability: 5 / 36, color: '#84cc16' },
      { label: '7', value: 7, probability: 6 / 36, color: '#22c55e' },
      { label: '8', value: 8, probability: 5 / 36, color: '#14b8a6' },
      { label: '9', value: 9, probability: 4 / 36, color: '#06b6d4' },
      { label: '10', value: 10, probability: 3 / 36, color: '#3b82f6' },
      { label: '11', value: 11, probability: 2 / 36, color: '#6366f1' },
      { label: '12', value: 12, probability: 1 / 36, color: '#8b5cf6' },
    ],
  },
  {
    id: 'gacha-ssr',
    name: 'ガチャ（SSR 3%）',
    description: 'SSRが当たるか外れるか。SSR確率3%',
    icon: '🎁',
    outcomes: [
      { label: 'R（ハズレ）', value: 0, probability: 0.97, color: '#9ca3af' },
      { label: 'SSR', value: 1, probability: 0.03, color: '#fbbf24' },
    ],
  },
  {
    id: 'gacha-sr',
    name: 'ガチャ（3段階）',
    description: 'R/SR/SSRの3段階ガチャ。SSR 3%, SR 12%, R 85%',
    icon: '✨',
    outcomes: [
      { label: 'R', value: 0, probability: 0.85, color: '#9ca3af' },
      { label: 'SR', value: 1, probability: 0.12, color: '#c084fc' },
      { label: 'SSR', value: 2, probability: 0.03, color: '#fbbf24' },
    ],
  },
  {
    id: 'lottery',
    name: '宝くじ',
    description: '1等〜5等＋ハズレ。1等確率0.01%の超低確率',
    icon: '🎫',
    outcomes: [
      { label: 'ハズレ', value: 0, probability: 0.7001, color: '#9ca3af' },
      { label: '5等', value: 1, probability: 0.2, color: '#a3e635' },
      { label: '4等', value: 2, probability: 0.09, color: '#facc15' },
      { label: '3等', value: 3, probability: 0.009, color: '#fb923c' },
      { label: '2等', value: 4, probability: 0.0009, color: '#f472b6' },
      { label: '1等', value: 5, probability: 0.0001, color: '#fbbf24' },
    ],
  },
]
