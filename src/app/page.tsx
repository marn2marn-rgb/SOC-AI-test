'use client'

import { useState, useEffect } from 'react'
import { Activity, Shield, AlertTriangle, TrendingUp, Clock, Zap } from 'lucide-react'
import { WorkflowProvider } from '@/context/WorkflowContext'
import WorkflowFlow from '@/components/WorkflowFlow'
import WorkflowTrigger from '@/components/WorkflowTrigger'
import RiskTrendChart from '@/components/RiskTrendChart'
import AlertStats from '@/components/AlertStats'
import AgentStatus from '@/components/AgentStatus'
import AttackTrend from '@/components/AttackTrend'
import RealtimeLogs from '@/components/RealtimeLogs'
import ThreatTimeline from '@/components/ThreatTimeline'

export default function Dashboard() {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <WorkflowProvider>
      <div className="min-h-screen bg-background-900 grid-bg">
        {/* 顶部导航 */}
        <header className="glass-card border-b border-neon-blue/20 px-6 py-4 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-neon-glow">AI-SOC</h1>
                <p className="text-xs text-gray-400">智能安全运营中心</p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4 text-neon-blue" />
                <span className="text-gray-300 font-mono">
                  {currentTime.toLocaleTimeString('zh-CN', {
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                  })}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-400">系统状态:</span>
                <span className="text-status-success font-semibold">运行中</span>
                <span className="status-dot status-dot-online"></span>
              </div>
              <WorkflowTrigger />
            </div>
          </div>
        </header>

        {/* 主内容区 */}
        <main className="px-6 pb-6 space-y-6">
          {/* 工作流流转 */}
          <WorkflowFlow />

          {/* 第一行：风险态势图 + 告警统计 */}
          <div className="grid grid-cols-12 gap-6">
            {/* 风险态势图 */}
            <div className="col-span-8">
              <RiskTrendChart />
            </div>

            {/* 告警统计 */}
            <div className="col-span-4">
              <AlertStats />
            </div>
          </div>

          {/* 第二行：Agent运行状态 + 攻击趋势 */}
          <div className="grid grid-cols-12 gap-6">
            {/* Agent运行状态 */}
            <div className="col-span-7">
              <AgentStatus />
            </div>

            {/* 攻击趋势 */}
            <div className="col-span-5">
              <AttackTrend />
            </div>
          </div>

          {/* 第三行：实时日志 + 威胁事件时间线 */}
          <div className="grid grid-cols-12 gap-6">
            {/* 实时日志 */}
            <div className="col-span-5">
              <RealtimeLogs />
            </div>

            {/* 威胁事件时间线 */}
            <div className="col-span-7">
              <ThreatTimeline />
            </div>
          </div>
        </main>
      </div>
    </WorkflowProvider>
  )
}