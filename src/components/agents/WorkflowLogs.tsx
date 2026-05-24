'use client'

import { Clock, AlertCircle, CheckCircle, Info, Zap, Shield } from 'lucide-react'

export interface LogEntry {
  id: string
  timestamp: string
  level: 'info' | 'warning' | 'error' | 'success'
  source: string
  message: string
  details?: string
}

interface WorkflowLogsProps {
  logs: LogEntry[]
}

export default function WorkflowLogs({ logs }: WorkflowLogsProps) {
  const levelConfig = {
    info: {
      icon: <Info className="w-4 h-4" />,
      bg: 'bg-soc-blue-500/10',
      border: 'border-soc-blue-500/30',
      text: 'text-soc-blue-500',
      label: 'INFO'
    },
    warning: {
      icon: <AlertCircle className="w-4 h-4" />,
      bg: 'bg-soc-yellow-500/10',
      border: 'border-soc-yellow-500/30',
      text: 'text-soc-yellow-500',
      label: 'WARN'
    },
    error: {
      icon: <AlertCircle className="w-4 h-4" />,
      bg: 'bg-soc-red-500/10',
      border: 'border-soc-red-500/30',
      text: 'text-soc-red-500',
      label: 'ERROR'
    },
    success: {
      icon: <CheckCircle className="w-4 h-4" />,
      bg: 'bg-soc-green-500/10',
      border: 'border-soc-green-500/30',
      text: 'text-soc-green-500',
      label: 'SUCCESS'
    }
  }

  return (
    <div className="bg-soc-dark-600/50 backdrop-blur-sm rounded-xl border border-soc-blue-500/20 p-6 shadow-card h-full max-h-[500px] overflow-hidden flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2">
          <Clock className="w-5 h-5 text-soc-blue-400" />
          工作流日志
        </h3>
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <Zap className="w-3 h-3" />
          <span>{logs.length} 条记录</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2 pr-2">
        {logs.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-400">
            <Shield className="w-12 h-12 mb-3 opacity-50" />
            <div>暂无日志记录</div>
          </div>
        ) : (
          logs.map((log) => {
            const config = levelConfig[log.level]

            return (
              <div
                key={log.id}
                className={`p-3 rounded-lg border ${config.bg} ${config.border} transition-all duration-300 hover:border-opacity-50`}
              >
                <div className="flex items-start gap-3">
                  <div className={`mt-0.5 ${config.text}`}>{config.icon}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded ${config.bg} ${config.text}`}>
                        {config.label}
                      </span>
                      <span className="text-gray-500 text-xs">{log.timestamp}</span>
                      <span className="text-soc-blue-400 text-xs">[{log.source}]</span>
                    </div>
                    <div className="text-gray-200 text-sm">{log.message}</div>
                    {log.details && (
                      <div className="mt-2 p-2 bg-soc-dark-900/50 rounded text-gray-400 text-xs">
                        {log.details}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}