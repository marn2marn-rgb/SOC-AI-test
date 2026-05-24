'use client'

import { Terminal, Info, AlertCircle, AlertTriangle } from 'lucide-react'
import { realtimeLogs } from '@/data/mock-data'

function getLogIcon(level: string) {
  switch (level) {
    case 'INFO':
      return <Info className="w-4 h-4 text-neon-blue" />
    case 'WARNING':
      return <AlertTriangle className="w-4 h-4 text-status-warning" />
    case 'ERROR':
      return <AlertCircle className="w-4 h-4 text-status-error" />
    default:
      return <Info className="w-4 h-4 text-gray-400" />
  }
}

function getLogLevelColor(level: string): string {
  switch (level) {
    case 'INFO':
      return 'text-neon-blue'
    case 'WARNING':
      return 'text-status-warning'
    case 'ERROR':
      return 'text-status-error'
    default:
      return 'text-gray-400'
  }
}

export default function RealtimeLogs() {
  return (
    <div className="glass-card tech-border p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-8 h-8 rounded-lg bg-neon-cyan/20 flex items-center justify-center">
          <Terminal className="w-5 h-5 text-neon-cyan" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">实时日志</h2>
          <p className="text-xs text-gray-400">系统运行日志流</p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span className="status-dot status-dot-processing"></span>
          <span className="text-xs text-neon-blue">实时更新</span>
        </div>
      </div>

      {/* 日志列表 */}
      <div className="space-y-2 max-h-80 overflow-y-auto scrollbar-thin">
        {realtimeLogs.map((log) => (
          <div
            key={log.id}
            className="bg-background-900/80 border border-background-700 rounded-lg p-3 font-mono text-sm hover:border-neon-blue/30 transition-colors"
          >
            <div className="flex items-start gap-3">
              {getLogIcon(log.level)}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-xs ${getLogLevelColor(log.level)}`}>[{log.level}]</span>
                  <span className="text-xs text-gray-400">{log.time}</span>
                  <span className="text-xs text-neon-purple">{log.source}</span>
                </div>
                <p className="text-gray-300 text-xs break-all">{log.message}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 底部状态 */}
      <div className="mt-4 pt-4 border-t border-background-700">
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-400">日志总数: 5</span>
          <span className="text-neon-blue">自动滚动已启用</span>
        </div>
      </div>
    </div>
  )
}