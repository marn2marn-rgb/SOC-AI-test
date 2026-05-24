'use client'

import { TrendingUp } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts'
import { riskTrendData } from '@/data/mock-data'

export default function RiskTrendChart() {
  return (
    <div className="glass-card tech-border p-6 scan-line">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-neon-blue/20 flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-neon-blue" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white">风险态势图</h2>
            <p className="text-xs text-gray-400">24小时威胁风险趋势</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400">当前风险值:</span>
          <span className="text-2xl font-bold text-neon-glow">68</span>
          <span className="text-xs text-gray-400">/ 100</span>
        </div>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={riskTrendData}>
            <defs>
              <linearGradient id="riskGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#00d4ff" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" strokeOpacity={0.3} />
            <XAxis
              dataKey="time"
              stroke="#9ca3af"
              strokeWidth={1}
              tick={{ fill: '#9ca3af', fontSize: 12 }}
            />
            <YAxis
              stroke="#9ca3af"
              strokeWidth={1}
              tick={{ fill: '#9ca3af', fontSize: 12 }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#111827',
                border: '1px solid #00d4ff',
                borderRadius: '8px',
              }}
              itemStyle={{ color: '#fff' }}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#00d4ff"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#riskGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* 底部统计 */}
      <div className="grid grid-cols-3 gap-4 mt-6">
        <div className="bg-background-700/50 rounded-lg p-3">
          <p className="text-xs text-gray-400 mb-1">峰值风险</p>
          <p className="text-xl font-bold text-status-error">85</p>
        </div>
        <div className="bg-background-700/50 rounded-lg p-3">
          <p className="text-xs text-gray-400 mb-1">平均风险</p>
          <p className="text-xl font-bold text-status-warning">43</p>
        </div>
        <div className="bg-background-700/50 rounded-lg p-3">
          <p className="text-xs text-gray-400 mb-1">当前趋势</p>
          <p className="text-xl font-bold text-neon-blue">↑ 15%</p>
        </div>
      </div>
    </div>
  )
}