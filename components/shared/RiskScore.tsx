'use client'

import { Shield, AlertTriangle, TrendingUp, Activity } from 'lucide-react'

export interface RiskScoreProps {
  score: number
  level: 'low' | 'medium' | 'high' | 'critical'
  trend: 'up' | 'down' | 'stable'
  change?: number
}

export default function RiskScore({ score, level, trend, change }: RiskScoreProps) {
  const levelConfig = {
    low: {
      color: 'text-soc-green-500',
      bg: 'bg-soc-green-500/10',
      border: 'border-soc-green-500',
      shadow: 'shadow-neon-green',
      label: '低风险',
      gradient: 'from-soc-green-500/20 to-transparent'
    },
    medium: {
      color: 'text-soc-blue-500',
      bg: 'bg-soc-blue-500/10',
      border: 'border-soc-blue-500',
      shadow: 'shadow-neon-blue',
      label: '中风险',
      gradient: 'from-soc-blue-500/20 to-transparent'
    },
    high: {
      color: 'text-orange-500',
      bg: 'bg-orange-500/10',
      border: 'border-orange-500',
      shadow: 'shadow-neon-orange',
      label: '高风险',
      gradient: 'from-orange-500/20 to-transparent'
    },
    critical: {
      color: 'text-soc-red-500',
      bg: 'bg-soc-red-500/10',
      border: 'border-soc-red-500',
      shadow: 'shadow-neon-red',
      label: '严重',
      gradient: 'from-soc-red-500/20 to-transparent'
    }
  }

  const config = levelConfig[level]

  const trendIcon = trend === 'up' ? (
    <TrendingUp className="w-4 h-4 text-soc-red-500" />
  ) : trend === 'down' ? (
    <TrendingUp className="w-4 h-4 text-soc-green-500 rotate-180" />
  ) : (
    <Activity className="w-4 h-4 text-soc-blue-500" />
  )

  const scoreColor = score >= 80 ? 'text-soc-red-500' :
                     score >= 60 ? 'text-orange-500' :
                     score >= 40 ? 'text-soc-yellow-500' :
                     'text-soc-green-500'

  return (
    <div className="bg-gradient-to-br from-soc-dark-600/50 to-soc-dark-700/50 backdrop-blur-sm rounded-xl border-2 border-soc-blue-500/20 p-6 shadow-card hover:${config.shadow} transition-all duration-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Shield className={`w-5 h-5 ${config.color}`} />
          <span className="text-gray-400 font-medium">风险指数</span>
        </div>
        <div className={`flex items-center gap-1 px-2 py-1 rounded-lg ${config.bg} border ${config.border}`}>
          <span className={`text-xs font-medium ${config.color}`}>{config.label}</span>
        </div>
      </div>

      {/* Score Display */}
      <div className="flex items-baseline gap-3 mb-4">
        <div className={`text-5xl font-bold ${scoreColor} transition-colors duration-300`}>
          {score}
        </div>
        <div className="text-gray-500 text-xl">/100</div>
      </div>

      {/* Change Indicator */}
      {change !== undefined && (
        <div className="flex items-center gap-2 mb-4">
          {trendIcon}
          <span className={`text-sm ${trend === 'up' ? 'text-soc-red-500' : trend === 'down' ? 'text-soc-green-500' : 'text-soc-blue-500'}`}>
            {trend === 'up' ? '+' : trend === 'down' ? '-' : ''}{change}
          </span>
          <span className="text-gray-500 text-sm">较上周期</span>
        </div>
      )}

      {/* Progress Bar */}
      <div className="h-3 bg-soc-dark-800 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${config.border.replace('border-', 'bg-')}`}
          style={{ width: `${score}%` }}
        />
      </div>

      {/* Risk Indicators */}
      <div className="mt-4 grid grid-cols-4 gap-2">
        <RiskIndicator label="低" threshold={40} score={score} color="soc-green" />
        <RiskIndicator label="中" threshold={60} score={score} color="soc-blue" />
        <RiskIndicator label="高" threshold={80} score={score} color="orange" />
        <RiskIndicator label="严重" threshold={100} score={score} color="soc-red" />
      </div>
    </div>
  )
}

function RiskIndicator({ label, threshold, score, color }: { label: string; threshold: number; score: number; color: string }) {
  const isActive = score >= threshold && (label === '严重' || score < (label === '高' ? 80 : label === '中' ? 60 : 40))
  const colorClass = color === 'soc-red' ? 'bg-soc-red-500' :
                     color === 'orange' ? 'bg-orange-500' :
                     color === 'soc-blue' ? 'bg-soc-blue-500' :
                     'bg-soc-green-500'

  return (
    <div className="text-center">
      <div className={`h-1.5 rounded-full mb-1 transition-all duration-300 ${isActive ? colorClass : 'bg-soc-dark-800'}`} />
      <div className={`text-xs ${isActive ? 'text-white' : 'text-gray-500'}`}>{label}</div>
    </div>
  )
}