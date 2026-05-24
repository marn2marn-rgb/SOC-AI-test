'use client'

import { Target } from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'
import { attackTrendData } from '@/data/mock-data'

export default function AttackTrend() {
  const totalAttacks = attackTrendData.reduce((sum, item) => sum + item.value, 0)

  return (
    <div className="glass-card tech-border p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-8 h-8 rounded-lg bg-status-error/20 flex items-center justify-center">
          <Target className="w-5 h-5 text-status-error" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">攻击趋势</h2>
          <p className="text-xs text-gray-400">各类攻击类型分布</p>
        </div>
      </div>

      {/* 环形图 */}
      <div className="h-56 mb-4">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={attackTrendData}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={70}
              paddingAngle={2}
              dataKey="value"
            >
              {attackTrendData.map((entry, index) => (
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
              formatter={(value: number) => [`${value} 次 (${((value / totalAttacks) * 100).toFixed(1)}%)`, '']}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* 攻击类型列表 */}
      <div className="space-y-2">
        {attackTrendData.map((item, index) => (
          <div key={item.name} className="flex items-center justify-between p-2 rounded-lg bg-background-700/20 hover:bg-background-700/40 transition-colors">
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }}
              ></div>
              <span className="text-sm text-gray-300">{item.name}</span>
            </div>
            <div className="text-right">
              <span className="text-sm font-semibold text-white">{item.value}</span>
              <span className="text-xs text-gray-400 ml-1">
                ({((item.value / totalAttacks) * 100).toFixed(0)}%)
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}