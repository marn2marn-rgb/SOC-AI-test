'use client'

import { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface AgentCardProps {
  id: string
  name: string
  icon: LucideIcon
  color: string
  status: 'online' | 'processing' | 'warning' | 'error'
  task: string
  uptime: string
  processedTasks: number
  successRate: number
}

function getStatusColor(status: string): string {
  const colors = {
    online: 'status-dot-online',
    processing: 'status-dot-processing',
    warning: 'status-dot-warning',
    error: 'status-dot-error',
  }
  return colors[status as keyof typeof colors] || 'status-dot-warning'
}

function getStatusText(status: string): string {
  const texts = {
    online: '在线',
    processing: '处理中',
    warning: '警告',
    error: '离线',
  }
  return texts[status as keyof typeof texts] || '未知'
}

function getStatusBadgeClass(status: string): string {
  const classes = {
    online: 'bg-status-success/20 text-status-success border-status-success/30',
    processing: 'bg-neon-blue/20 text-neon-blue border-neon-blue/30',
    warning: 'bg-status-warning/20 text-status-warning border-status-warning/30',
    error: 'bg-status-error/20 text-status-error border-status-error/30',
  }
  return classes[status as keyof typeof classes] || 'bg-gray-500/20 text-gray-400 border-gray-500/30'
}

function getColorClass(color: string): string {
  const colors = {
    'neon-blue': 'text-neon-blue bg-neon-blue/20',
    'neon-purple': 'text-neon-purple bg-neon-purple/20',
    'neon-cyan': 'text-neon-cyan bg-neon-cyan/20',
    'status-success': 'text-status-success bg-status-success/20',
    'status-warning': 'text-status-warning bg-status-warning/20',
  }
  return colors[color as keyof typeof colors] || 'text-gray-400 bg-gray-500/20'
}

function getBorderColor(status: string): string {
  const colors = {
    online: 'border-status-success/30 hover:border-status-success/50',
    processing: 'border-neon-blue/30 hover:border-neon-blue/50',
    warning: 'border-status-warning/30 hover:border-status-warning/50',
    error: 'border-status-error/30 hover:border-status-error/50',
  }
  return colors[status as keyof typeof colors] || 'border-background-600 hover:border-neon-blue/30'
}

export default function AgentCard({ name, icon: Icon, color, status, task, uptime, processedTasks, successRate }: AgentCardProps) {
  const statusColorClass = getStatusColor(status)
  const statusBadgeClass = getStatusBadgeClass(status)
  const colorClass = getColorClass(color)
  const borderColorClass = getBorderColor(status)

  return (
    <div className={cn(
      'glass-card rounded-xl p-4 transition-all duration-300',
      borderColorClass,
      'hover:shadow-neon-blue'
    )}>
      {/* 顶部状态栏 */}
      <div className="flex items-center justify-between mb-3">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${colorClass}`}>
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex items-center gap-2">
          <span className={`status-dot ${statusColorClass}`}></span>
          <span className={`text-xs px-2 py-1 rounded-full border ${statusBadgeClass}`}>
            {getStatusText(status)}
          </span>
        </div>
      </div>

      {/* Agent信息 */}
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-white mb-1">{name}</h3>
        <p className="text-xs text-gray-400 truncate" title={task}>{task}</p>
      </div>

      {/* 统计数据 */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-400">运行时间</span>
          <span className="text-gray-300 font-mono">{uptime}</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-400">处理任务</span>
          <span className="text-neon-blue font-mono">{processedTasks}</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-400">成功率</span>
          <span className={successRate >= 95 ? 'text-status-success' : successRate >= 90 ? 'text-status-warning' : 'text-status-error'}>
            {successRate.toFixed(1)}%
          </span>
        </div>
      </div>

      {/* 成功率进度条 */}
      <div className="mt-3">
        <div className="h-1.5 bg-background-700 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${successRate >= 95 ? 'bg-status-success' : successRate >= 90 ? 'bg-status-warning' : 'bg-status-error'}`}
            style={{ width: `${successRate}%` }}
          ></div>
        </div>
      </div>

      {/* CPU/内存使用 */}
      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="bg-background-900/50 rounded p-2">
          <p className="text-xs text-gray-400 mb-1">CPU</p>
          <div className="flex items-center gap-1">
            <div className="flex-1 h-1.5 bg-background-700 rounded-full overflow-hidden">
              <div className="h-full bg-neon-blue rounded-full" style={{ width: '45%' }}></div>
            </div>
            <span className="text-xs text-gray-300 font-mono">45%</span>
          </div>
        </div>
        <div className="bg-background-900/50 rounded p-2">
          <p className="text-xs text-gray-400 mb-1">内存</p>
          <div className="flex items-center gap-1">
            <div className="flex-1 h-1.5 bg-background-700 rounded-full overflow-hidden">
              <div className="h-full bg-neon-purple rounded-full" style={{ width: '62%' }}></div>
            </div>
            <span className="text-xs text-gray-300 font-mono">62%</span>
          </div>
        </div>
      </div>
    </div>
  )
}