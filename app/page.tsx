'use client'

import { Area, AreaChart, Bar, BarChart, Line, LineChart, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { Shield, AlertTriangle, Activity, TrendingUp, Zap, Clock } from 'lucide-react'
import { riskTrendData, alertStats, attackTrendData, recentLogs, timelineEvents, agents } from '@/lib/mock-data'

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-soc-dark-900 via-soc-dark-800 to-soc-dark-700 p-6">
      {/* Header */}
      <div className="mb-8 border-b border-soc-blue-500/20 pb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-soc-blue-500/20 border border-soc-blue-500 flex items-center justify-center shadow-neon-blue">
              <Shield className="w-7 h-7 text-soc-blue-400" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white tracking-wide">AI-SOC</h1>
              <p className="text-soc-blue-400 text-sm">智能安全运营中心</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <div className="text-xs text-gray-400">系统状态</div>
              <div className="text-soc-green-500 font-semibold flex items-center gap-2 justify-end">
                <span className="w-2 h-2 bg-soc-green-500 rounded-full animate-pulse"></span>
                正常运行
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-gray-400">当前时间</div>
              <div className="text-white font-semibold">{new Date().toLocaleTimeString('zh-CN')}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatCard
          icon={<AlertTriangle className="w-6 h-6" />}
          title="今日告警"
          value={alertStats.total}
          change="+12%"
          color="red"
        />
        <StatCard
          icon={<Activity className="w-6 h-6" />}
          title="风险指数"
          value={riskTrendData[riskTrendData.length - 1].risk}
          change="+5%"
          color="yellow"
          suffix="/100"
        />
        <StatCard
          icon={<TrendingUp className="w-6 h-6" />}
          title="已处理"
          value={156}
          change="+23%"
          color="green"
        />
        <StatCard
          icon={<Zap className="w-6 h-6" />}
          title="活跃Agent"
          value="3/5"
          change=""
          color="blue"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Risk Trend Chart */}
        <div className="lg:col-span-2 bg-soc-dark-600/50 backdrop-blur-sm rounded-xl border border-soc-blue-500/20 p-6 shadow-card">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-soc-blue-400" />
            风险态势趋势
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={riskTrendData}>
              <defs>
                <linearGradient id="riskGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00b4ff" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#00b4ff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a2338" />
              <XAxis dataKey="time" stroke="#666" tick={{ fill: '#999' }} />
              <YAxis stroke="#666" tick={{ fill: '#999' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#161b2d',
                  border: '1px solid #00b4ff',
                  borderRadius: '8px',
                  color: '#fff'
                }}
              />
              <Area type="monotone" dataKey="risk" stroke="#00b4ff" strokeWidth={2} fillOpacity={1} fill="url(#riskGradient)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Alert Stats */}
        <div className="bg-soc-dark-600/50 backdrop-blur-sm rounded-xl border border-soc-blue-500/20 p-6 shadow-card">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-soc-blue-400" />
            告警统计
          </h3>
          <div className="space-y-4">
            <AlertBar label="严重" count={alertStats.critical} total={alertStats.total} color="red" />
            <AlertBar label="高危" count={alertStats.high} total={alertStats.total} color="orange" />
            <AlertBar label="中危" count={alertStats.medium} total={alertStats.total} color="yellow" />
            <AlertBar label="低危" count={alertStats.low} total={alertStats.total} color="blue" />
          </div>
        </div>
      </div>

      {/* Second Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Attack Trend */}
        <div className="bg-soc-dark-600/50 backdrop-blur-sm rounded-xl border border-soc-blue-500/20 p-6 shadow-card">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-soc-blue-400" />
            攻击趋势分析
          </h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={attackTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a2338" />
              <XAxis dataKey="month" stroke="#666" tick={{ fill: '#999' }} />
              <YAxis stroke="#666" tick={{ fill: '#999' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#161b2d',
                  border: '1px solid #00b4ff',
                  borderRadius: '8px',
                  color: '#fff'
                }}
              />
              <Legend />
              <Bar dataKey="ddos" name="DDoS" fill="#ff4d4d" radius={[4, 4, 0, 0]} />
              <Bar dataKey="sql" name="SQL注入" fill="#ffcc00" radius={[4, 4, 0, 0]} />
              <Bar dataKey="xss" name="XSS" fill="#00b4ff" radius={[4, 4, 0, 0]} />
              <Bar dataKey="phishing" name="钓鱼" fill="#00ff88" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Logs */}
        <div className="bg-soc-dark-600/50 backdrop-blur-sm rounded-xl border border-soc-blue-500/20 p-6 shadow-card">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-soc-blue-400" />
            实时日志
          </h3>
          <div className="space-y-2 max-h-[260px] overflow-y-auto">
            {recentLogs.map((log) => (
              <LogItem key={log.id} log={log} />
            ))}
          </div>
        </div>
      </div>

      {/* Third Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Agent Status */}
        <div className="bg-soc-dark-600/50 backdrop-blur-sm rounded-xl border border-soc-blue-500/20 p-6 shadow-card">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5 text-soc-blue-400" />
            Agent 运行状态
          </h3>
          <div className="space-y-3">
            {agents.map((agent) => (
              <AgentStatus key={agent.id} agent={agent} />
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="bg-soc-dark-600/50 backdrop-blur-sm rounded-xl border border-soc-blue-500/20 p-6 shadow-card">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-soc-blue-400" />
            威胁事件时间线
          </h3>
          <div className="space-y-4 max-h-[280px] overflow-y-auto">
            {timelineEvents.map((event, index) => (
              <TimelineItem key={event.id} event={event} isLast={index === timelineEvents.length - 1} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function StatCard({ icon, title, value, change, color, suffix = '' }: any) {
  const colorClasses = {
    red: { text: 'text-soc-red-500', bg: 'bg-soc-red-500/10', border: 'border-soc-red-500/30' },
    yellow: { text: 'text-soc-yellow-500', bg: 'bg-soc-yellow-500/10', border: 'border-soc-yellow-500/30' },
    green: { text: 'text-soc-green-500', bg: 'bg-soc-green-500/10', border: 'border-soc-green-500/30' },
    blue: { text: 'text-soc-blue-500', bg: 'bg-soc-blue-500/10', border: 'border-soc-blue-500/30' },
  }

  const classes = colorClasses[color as keyof typeof colorClasses]

  return (
    <div className={`bg-soc-dark-600/50 backdrop-blur-sm rounded-xl border ${classes.border} p-6 shadow-card hover:shadow-neon-blue transition-all duration-300`}>
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg ${classes.bg} ${classes.text}`}>
          {icon}
        </div>
        {change && (
          <span className={`text-sm font-medium ${change.startsWith('+') ? 'text-soc-green-500' : 'text-soc-red-500'}`}>
            {change}
          </span>
        )}
      </div>
      <div className="text-3xl font-bold text-white mb-1">
        {value}{suffix}
      </div>
      <div className="text-gray-400 text-sm">{title}</div>
    </div>
  )
}

function AlertBar({ label, count, total, color }: any) {
  const percentage = (count / total) * 100
  const colorMap = {
    red: 'bg-soc-red-500',
    orange: 'bg-orange-500',
    yellow: 'bg-soc-yellow-500',
    blue: 'bg-soc-blue-500',
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <span className="text-gray-300 text-sm">{label}</span>
        <span className="text-white font-semibold">{count}</span>
      </div>
      <div className="h-2 bg-soc-dark-800 rounded-full overflow-hidden">
        <div
          className={`h-full ${colorMap[color as keyof typeof colorMap]} rounded-full transition-all duration-500`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

function LogItem({ log }: any) {
  const levelColors = {
    CRITICAL: 'text-soc-red-500 bg-soc-red-500/10',
    HIGH: 'text-orange-500 bg-orange-500/10',
    MEDIUM: 'text-soc-yellow-500 bg-soc-yellow-500/10',
    LOW: 'text-soc-blue-500 bg-soc-blue-500/10',
  }

  return (
    <div className="flex items-start gap-3 p-3 bg-soc-dark-800/50 rounded-lg border border-soc-blue-500/10 hover:border-soc-blue-500/30 transition-colors">
      <span className={`px-2 py-0.5 text-xs font-medium rounded ${levelColors[log.level as keyof typeof levelColors]}`}>
        {log.level}
      </span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-gray-400 text-xs">{log.time}</span>
          <span className="text-soc-blue-400 text-xs">[{log.source}]</span>
        </div>
        <p className="text-gray-200 text-sm truncate">{log.message}</p>
      </div>
    </div>
  )
}

function AgentStatus({ agent }: any) {
  const statusColors = {
    active: { dot: 'bg-soc-green-500', text: 'text-soc-green-500', border: 'border-soc-green-500/30' },
    processing: { dot: 'bg-soc-yellow-500', text: 'text-soc-yellow-500', border: 'border-soc-yellow-500/30' },
    idle: { dot: 'bg-gray-500', text: 'text-gray-500', border: 'border-gray-500/30' },
  }

  const status = statusColors[agent.status as keyof typeof statusColors]

  return (
    <div className={`flex items-center gap-4 p-4 bg-soc-dark-800/50 rounded-lg border ${status.border} hover:border-soc-blue-500/30 transition-colors`}>
      <div className="flex items-center gap-2">
        <div className={`w-2 h-2 rounded-full ${status.dot} ${agent.status === 'active' ? 'animate-pulse' : ''}`} />
        <span className="text-sm text-gray-400">{status.text === 'text-soc-green-500' ? '运行中' : status.text === 'text-soc-yellow-500' ? '处理中' : '空闲'}</span>
      </div>
      <div className="flex-1">
        <div className="text-white font-medium">{agent.name}</div>
        <div className="text-gray-400 text-xs">{agent.currentTask}</div>
      </div>
      <div className="text-right">
        <div className="text-soc-blue-400 font-semibold">{agent.accuracy}%</div>
        <div className="text-gray-500 text-xs">准确率</div>
      </div>
    </div>
  )
}

function TimelineItem({ event, isLast }: any) {
  const typeIcons = {
    attack: '🔴',
    analysis: '🔵',
    decision: '🟡',
    response: '🟢',
  }

  const severityColors = {
    critical: 'text-soc-red-500',
    high: 'text-orange-500',
    medium: 'text-soc-yellow-500',
    low: 'text-soc-blue-500',
  }

  return (
    <div className="relative pl-8">
      {!isLast && <div className="absolute left-3 top-8 bottom-0 w-0.5 bg-soc-blue-500/20" />}
      <div className="absolute left-2 top-2 w-3 h-3 rounded-full bg-soc-blue-500 shadow-neon-blue" />
      <div className="bg-soc-dark-800/50 rounded-lg p-4 border border-soc-blue-500/10">
        <div className="flex items-center gap-2 mb-2">
          <span>{typeIcons[event.type as keyof typeof typeIcons]}</span>
          <span className="text-gray-400 text-xs">{event.time}</span>
          <span className={`text-xs font-medium ${severityColors[event.severity as keyof typeof severityColors]}`}>
            {event.severity.toUpperCase()}
          </span>
        </div>
        <div className="text-white font-medium mb-1">{event.title}</div>
        <div className="text-gray-400 text-sm mb-2">{event.description}</div>
        <div className="text-soc-blue-400 text-xs">🤖 {event.agent}</div>
      </div>
    </div>
  )
}