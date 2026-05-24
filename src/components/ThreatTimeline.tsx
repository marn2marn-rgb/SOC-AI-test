'use client'

import { Shield, Search, Brain, Zap, FileText } from 'lucide-react'
import { threatTimeline } from '@/data/mock-data'

function getTimelineIcon(type: string) {
  switch (type) {
    case '攻击检测':
      return <Shield className="w-4 h-4" />
    case '威胁分析':
      return <Search className="w-4 h-4" />
    case '决策生成':
      return <Brain className="w-4 h-4" />
    case '响应执行':
      return <Zap className="w-4 h-4" />
    default:
      return <FileText className="w-4 h-4" />
  }
}

function getTimelineIconBg(type: string): string {
  switch (type) {
    case '攻击检测':
      return 'bg-status-error/20 text-status-error'
    case '威胁分析':
      return 'bg-neon-blue/20 text-neon-blue'
    case '决策生成':
      return 'bg-neon-purple/20 text-neon-purple'
    case '响应执行':
      return 'bg-neon-cyan/20 text-neon-cyan'
    default:
      return 'bg-background-700 text-gray-400'
  }
}

function getLevelBadge(level: string): string {
  switch (level) {
    case '高':
      return 'bg-status-error/20 text-status-error border-status-error/30'
    case '中':
      return 'bg-status-warning/20 text-status-warning border-status-warning/30'
    case '低':
      return 'bg-status-success/20 text-status-success border-status-success/30'
    default:
      return 'bg-background-700 text-gray-400 border-background-600'
  }
}

export default function ThreatTimeline() {
  return (
    <div className="glass-card tech-border p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-8 h-8 rounded-lg bg-neon-cyan/20 flex items-center justify-center">
          <Shield className="w-5 h-5 text-neon-cyan" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">威胁事件时间线</h2>
          <p className="text-xs text-gray-400">安全事件处理全流程</p>
        </div>
      </div>

      {/* 时间线 */}
      <div className="relative">
        {/* 垂直线 */}
        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-status-error via-neon-blue to-neon-cyan"></div>

        <div className="space-y-4">
          {threatTimeline.map((event, index) => (
            <div key={event.id} className="relative pl-12">
              {/* 时间点图标 */}
              <div
                className={`absolute left-0 w-8 h-8 rounded-full flex items-center justify-center ${getTimelineIconBg(event.type)}`}
              >
                {getTimelineIcon(event.type)}
              </div>

              {/* 事件卡片 */}
              <div className="bg-background-700/30 border border-background-600 rounded-lg p-4 hover:border-neon-blue/30 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-neon-blue font-mono">{event.time}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${getLevelBadge(event.level)}`}>
                      {event.level}
                    </span>
                    <span className="text-sm font-medium text-white">{event.type}</span>
                  </div>
                  <span className="text-xs text-gray-400">#{index + 1}</span>
                </div>

                <p className="text-sm text-gray-300 mb-2">{event.description}</p>

                <div className="bg-background-900/50 rounded p-2">
                  <p className="text-xs text-gray-400 font-mono">{event.details}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}