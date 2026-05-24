'use client'

import { useState, useEffect } from 'react'

export interface AgentCardProps {
  id: string
  name: string
  icon: string
  status: 'idle' | 'processing' | 'completed' | 'error'
  currentTask: string
  progress: number
  result?: string
}

export default function AgentCard({ id, name, icon, status, currentTask, progress, result }: AgentCardProps) {
  const [pulse, setPulse] = useState(false)

  useEffect(() => {
    if (status === 'processing') {
      const interval = setInterval(() => setPulse(p => !p), 1000)
      return () => clearInterval(interval)
    }
  }, [status])

  const statusConfig = {
    idle: {
      bg: 'bg-gray-500/20',
      border: 'border-gray-500/30',
      text: 'text-gray-500',
      dot: 'bg-gray-500',
      label: '等待中'
    },
    processing: {
      bg: 'bg-soc-yellow-500/20',
      border: 'border-soc-yellow-500/50',
      text: 'text-soc-yellow-500',
      dot: 'bg-soc-yellow-500',
      label: '处理中'
    },
    completed: {
      bg: 'bg-soc-green-500/20',
      border: 'border-soc-green-500/50',
      text: 'text-soc-green-500',
      dot: 'bg-soc-green-500',
      label: '已完成'
    },
    error: {
      bg: 'bg-soc-red-500/20',
      border: 'border-soc-red-500/50',
      text: 'text-soc-red-500',
      dot: 'bg-soc-red-500',
      label: '异常'
    }
  }

  const config = statusConfig[status]

  return (
    <div className={`
      rounded-xl border-2 p-5 transition-all duration-500
      ${status === 'processing' ? `${config.bg} ${config.border} shadow-neon-blue ${pulse ? 'scale-[1.02]' : ''}` : `${config.bg} ${config.border}`}
    `}>
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="text-4xl">{icon}</div>
        <div className="flex-1">
          <div className="text-white font-semibold">{name}</div>
          <div className={`text-xs ${config.text} flex items-center gap-1`}>
            <div className={`w-2 h-2 rounded-full ${config.dot} ${status === 'processing' ? 'animate-ping' : ''}`} />
            {config.label}
          </div>
        </div>
      </div>

      {/* Current Task */}
      {currentTask && (
        <div className="mb-4">
          <div className="text-gray-400 text-xs mb-1">当前任务</div>
          <div className="text-white text-sm">{currentTask}</div>
        </div>
      )}

      {/* Progress Bar */}
      {status !== 'idle' && (
        <div className="mb-4">
          <div className="flex justify-between items-center mb-1">
            <span className="text-gray-400 text-xs">进度</span>
            <span className="text-white text-xs">{progress}%</span>
          </div>
          <div className="h-2 bg-soc-dark-800 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                status === 'completed' ? 'bg-soc-green-500' :
                status === 'error' ? 'bg-soc-red-500' : 'bg-soc-blue-500'
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Result */}
      {result && (
        <div className="mt-4 p-3 bg-soc-dark-800/50 rounded-lg border border-soc-blue-500/20">
          <div className="text-gray-400 text-xs mb-1">分析结果</div>
          <div className="text-soc-blue-400 text-sm">{result}</div>
        </div>
      )}

      {/* AI Thinking Animation */}
      {status === 'processing' && !result && (
        <div className="mt-4 p-3 bg-soc-dark-800/50 rounded-lg border border-soc-yellow-500/30">
          <div className="text-soc-yellow-500 text-xs flex items-center gap-2">
            <span className="animate-pulse">🤔</span>
            <span>AI分析中...</span>
          </div>
          <div className="mt-2 flex gap-1">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-1 w-4 bg-soc-yellow-500/50 rounded-full animate-pulse"
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}