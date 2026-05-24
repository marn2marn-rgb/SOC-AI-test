'use client'

import { useState } from 'react'
import { Terminal, Info, AlertCircle, AlertTriangle, ChevronDown, ChevronUp } from 'lucide-react'

const agentLogs = [
  {
    id: 1,
    agent: '决策Agent',
    level: 'INFO',
    time: '20:45:10',
    message: '正在评估响应策略...',
    details: '分析告警#127的威胁等级和历史数据',
  },
  {
    id: 2,
    agent: '决策Agent',
    level: 'INFO',
    time: '20:45:08',
    message: '接收到威胁情报分析结果',
    details: '威胁情报匹配度: 89%',
  },
  {
    id: 3,
    agent: '威胁情报Agent',
    level: 'INFO',
    time: '20:45:06',
    message: '威胁情报分析完成',
    details: '识别到3个相关威胁指标',
  },
  {
    id: 4,
    agent: '告警分析Agent',
    level: 'SUCCESS',
    time: '20:45:04',
    message: '告警分析任务完成',
    details: '成功解析告警数据并提取关键特征',
  },
  {
    id: 5,
    agent: '告警分析Agent',
    level: 'INFO',
    time: '20:45:02',
    message: '开始分析告警#127',
    details: '告警类型: 勒索软件 | 威胁等级: 高',
  },
  {
    id: 6,
    agent: '威胁情报Agent',
    level: 'INFO',
    time: '20:45:00',
    message: '获取外部威胁情报数据',
    details: '查询来源: 恶意IP数据库、勒索软件签名库',
  },
]

function getLogIcon(level: string) {
  switch (level) {
    case 'SUCCESS':
      return <AlertCircle className="w-4 h-4 text-status-success" />
    case 'WARNING':
      return <AlertTriangle className="w-4 h-4 text-status-warning" />
    case 'ERROR':
      return <AlertCircle className="w-4 h-4 text-status-error" />
    default:
      return <Info className="w-4 h-4 text-neon-blue" />
  }
}

function getLogLevelColor(level: string): string {
  switch (level) {
    case 'SUCCESS':
      return 'text-status-success'
    case 'WARNING':
      return 'text-status-warning'
    case 'ERROR':
      return 'text-status-error'
    default:
      return 'text-neon-blue'
  }
}

function getAgentBadgeClass(agent: string): string {
  const classes: { [key: string]: string } = {
    '告警分析Agent': 'bg-neon-blue/20 text-neon-blue border-neon-blue/30',
    '威胁情报Agent': 'bg-neon-purple/20 text-neon-purple border-neon-purple/30',
    '决策Agent': 'bg-neon-cyan/20 text-neon-cyan border-neon-cyan/30',
    '响应Agent': 'bg-status-success/20 text-status-success border-status-success/30',
    '报告Agent': 'bg-status-warning/20 text-status-warning border-status-warning/30',
  }
  return classes[agent] || 'bg-background-700 text-gray-400 border-background-600'
}

export default function AgentLogPanel() {
  const [selectedLogId, setSelectedLogId] = useState<number | null>(null)

  return (
    <div className="glass-card tech-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-neon-cyan/20 flex items-center justify-center">
            <Terminal className="w-5 h-5 text-neon-cyan" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white">Agent 执行日志</h2>
            <p className="text-xs text-gray-400">实时监控所有Agent的执行情况</p>
          </div>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <span className="status-dot status-dot-processing"></span>
            <span className="text-gray-400">实时更新</span>
          </div>
          <div className="text-gray-400">|</div>
          <span className="text-neon-blue font-mono">6 条日志</span>
        </div>
      </div>

      {/* 日志列表 */}
      <div className="space-y-2 max-h-96 overflow-y-auto scrollbar-thin">
        {agentLogs.map((log) => (
          <div
            key={log.id}
            className={`
              bg-background-900/80 border rounded-lg overflow-hidden transition-all duration-200
              ${selectedLogId === log.id ? 'border-neon-blue' : 'border-background-700 hover:border-neon-blue/50'}
            `}
          >
            {/* 日志头部 */}
            <div
              className="p-4 cursor-pointer hover:bg-background-700/30 transition-colors"
              onClick={() => setSelectedLogId(selectedLogId === log.id ? null : log.id)}
            >
              <div className="flex items-start gap-4">
                {getLogIcon(log.level)}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <span className={`text-xs px-2 py-1 rounded-full border ${getAgentBadgeClass(log.agent)}`}>
                      {log.agent}
                    </span>
                    <span className={`text-xs ${getLogLevelColor(log.level)}`}>
                      [{log.level}]
                    </span>
                    <span className="text-xs text-gray-400 font-mono">{log.time}</span>
                  </div>
                  <p className="text-sm text-gray-300">{log.message}</p>
                </div>
                {selectedLogId === log.id ? (
                  <ChevronUp className="w-5 h-5 text-neon-blue flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                )}
              </div>
            </div>

            {/* 日志详情（展开） */}
            {selectedLogId === log.id && (
              <div className="px-4 pb-4">
                <div className="bg-background-800 rounded-lg p-3 border-l-2 border-neon-blue">
                  <p className="text-xs text-gray-400 mb-1">详细信息:</p>
                  <p className="text-sm text-gray-300 font-mono">{log.details}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* 底部状态栏 */}
      <div className="mt-4 pt-4 border-t border-background-700 flex items-center justify-between text-xs">
        <div className="flex items-center gap-4">
          <span className="text-gray-400">自动滚动:</span>
          <span className="text-status-success">已启用</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-gray-400">日志级别:</span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-status-success"></span>
            <span className="text-gray-400">成功</span>
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-neon-blue"></span>
            <span className="text-gray-400">信息</span>
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-status-warning"></span>
            <span className="text-gray-400">警告</span>
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-status-error"></span>
            <span className="text-gray-400">错误</span>
          </span>
        </div>
      </div>
    </div>
  )
}