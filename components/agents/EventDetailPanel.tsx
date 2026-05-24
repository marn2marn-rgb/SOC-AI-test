'use client'

import { Shield, AlertTriangle, Skull, Zap, MapPin, CheckCircle, XCircle } from 'lucide-react'

export interface EventDetail {
  id: string
  type: 'ransomware' | 'ddos'
  status: 'detected' | 'analyzing' | 'responding' | 'resolved'
  severity: 'critical' | 'high' | 'medium' | 'low'
  timestamp: string
  sourceIP: string
  target: string
  attackVector?: string
  attackTechnique?: string
  confidence?: number
  decision?: string
  response?: string
}

interface EventDetailPanelProps {
  event: EventDetail | null
}

export default function EventDetailPanel({ event }: EventDetailPanelProps) {
  if (!event) {
    return (
      <div className="bg-soc-dark-600/50 backdrop-blur-sm rounded-xl border border-soc-blue-500/20 p-6 shadow-card h-full min-h-[400px] flex items-center justify-center">
        <div className="text-center text-gray-400">
          <div className="text-6xl mb-4">📋</div>
          <div>等待事件数据...</div>
        </div>
      </div>
    )
  }

  const severityConfig = {
    critical: { bg: 'bg-soc-red-500/20', text: 'text-soc-red-500', border: 'border-soc-red-500', label: '严重' },
    high: { bg: 'bg-orange-500/20', text: 'text-orange-500', border: 'border-orange-500', label: '高危' },
    medium: { bg: 'bg-soc-yellow-500/20', text: 'text-soc-yellow-500', border: 'border-soc-yellow-500', label: '中危' },
    low: { bg: 'bg-soc-blue-500/20', text: 'text-soc-blue-500', border: 'border-soc-blue-500', label: '低危' },
  }

  const severity = severityConfig[event.severity]

  return (
    <div className="bg-soc-dark-600/50 backdrop-blur-sm rounded-xl border border-soc-blue-500/20 p-6 shadow-card">
      <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
        <Shield className="w-5 h-5 text-soc-blue-400" />
        事件详情
      </h3>

      {/* Event Header */}
      <div className={`p-4 rounded-lg border-2 ${severity.bg} ${severity.border} mb-6`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {event.type === 'ransomware' ? (
              <Skull className="w-8 h-8 text-soc-red-500" />
            ) : (
              <Zap className="w-8 h-8 text-orange-500" />
            )}
            <div>
              <div className="text-white font-semibold text-lg">
                {event.type === 'ransomware' ? '勒索软件攻击' : 'DDoS攻击'}
              </div>
              <div className={severity.text + ' text-sm'}>{severity.label}</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-gray-400 text-xs">检测时间</div>
            <div className="text-white">{event.timestamp}</div>
          </div>
        </div>
      </div>

      {/* Event Details Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <DetailItem label="事件ID" value={event.id} />
        <DetailItem label="来源IP" value={event.sourceIP} icon={<MapPin className="w-4 h-4" />} />
        <DetailItem label="目标" value={event.target} />
        <DetailItem label="攻击向量" value={event.attackVector || '-'} />
      </div>

      {/* ATT&CK Mapping */}
      {event.attackTechnique && (
        <div className="mb-6 p-4 bg-soc-dark-800/50 rounded-lg border border-soc-blue-500/20">
          <div className="flex items-center gap-2 text-soc-blue-400 font-semibold mb-2">
            <Shield className="w-4 h-4" />
            <span>ATT&CK 映射</span>
          </div>
          <div className="text-white">{event.attackTechnique}</div>
        </div>
      )}

      {/* AI Analysis */}
      {event.confidence !== undefined && (
        <div className="mb-6 p-4 bg-soc-dark-800/50 rounded-lg border border-soc-yellow-500/20">
          <div className="flex items-center gap-2 text-soc-yellow-500 font-semibold mb-3">
            <AlertTriangle className="w-4 h-4" />
            <span>AI分析</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-400">置信度</span>
                <span className="text-white">{event.confidence}%</span>
              </div>
              <div className="h-2 bg-soc-dark-900 rounded-full overflow-hidden">
                <div
                  className="h-full bg-soc-yellow-500 rounded-full transition-all duration-500"
                  style={{ width: `${event.confidence}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Decision */}
      {event.decision && (
        <div className="mb-6 p-4 bg-soc-dark-800/50 rounded-lg border border-soc-cyan-500/20">
          <div className="flex items-center gap-2 text-soc-cyan-500 font-semibold mb-2">
            <CheckCircle className="w-4 h-4" />
            <span>AI决策</span>
          </div>
          <div className="text-white">{event.decision}</div>
        </div>
      )}

      {/* Response */}
      {event.response && (
        <div className="p-4 bg-soc-dark-800/50 rounded-lg border border-soc-green-500/20">
          <div className="flex items-center gap-2 text-soc-green-500 font-semibold mb-2">
            <CheckCircle className="w-4 h-4" />
            <span>自动响应</span>
          </div>
          <div className="text-white">{event.response}</div>
        </div>
      )}
    </div>
  )
}

function DetailItem({ label, value, icon }: { label: string; value: string; icon?: React.ReactNode }) {
  return (
    <div className="p-3 bg-soc-dark-800/50 rounded-lg">
      <div className="text-gray-400 text-xs mb-1 flex items-center gap-1">
        {icon}
        {label}
      </div>
      <div className="text-white text-sm font-medium">{value}</div>
    </div>
  )
}