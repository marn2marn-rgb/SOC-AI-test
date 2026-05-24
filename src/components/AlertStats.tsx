'use client'

import { AlertTriangle, Shield, CheckCircle2, XCircle } from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'
import { alertStats } from '@/data/mock-data'

const alertData = [
  { name: '高危', value: alertStats.high, color: '#ff4757' },
  { name: '中危', value: alertStats.medium, color: '#ffb800' },
  { name: '低危', value: alertStats.low, color: '#00ff9d' },
]

export default function AlertStats() {
  return (
    <div className="glass-card tech-border p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-8 h-8 rounded-lg bg-status-error/20 flex items-center justify-center">
          <AlertTriangle className="w-5 h-5 text-status-error" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">告警统计</h2>
          <p className="text-xs text-gray-400">实时告警状态概览</p>
        </div>
      </div>

      {/* 饼图 */}
      <div className="h-48 mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={alertData}
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={60}
              paddingAngle={5}
              dataKey="value"
            >
              {alertData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#111827',
                border: '1px solid #374151',
                borderRadius: '8px',
              }}
              itemStyle={{ color: '#fff' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-status-error/10 border border-status-error/20 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1">
            <XCircle className="w-4 h-4 text-status-error" />
            <span className="text-xs text-gray-400">高危告警</span>
          </div>
          <p className="text-2xl font-bold text-status-error">{alertStats.high}</p>
        </div>

        <div className="bg-status-warning/10 border border-status-warning/20 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1">
            <AlertTriangle className="w-4 h-4 text-status-warning" />
            <span className="text-xs text-gray-400">中危告警</span>
          </div>
          <p className="text-2xl font-bold text-status-warning">{alertStats.medium}</p>
        </div>

        <div className="bg-status-success/10 border border-status-success/20 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1">
            <CheckCircle2 className="w-4 h-4 text-status-success" />
            <span className="text-xs text-gray-400">已解决</span>
          </div>
          <p className="text-2xl font-bold text-status-success">{alertStats.resolved}</p>
        </div>

        <div className="bg-neon-blue/10 border border-neon-blue/20 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1">
            <Shield className="w-4 h-4 text-neon-blue" />
            <span className="text-xs text-gray-400">总告警</span>
          </div>
          <p className="text-2xl font-bold text-neon-blue">{alertStats.total}</p>
        </div>
      </div>
    </div>
  )
}