'use client'

import { useState, useEffect } from 'react'
import { ArrowLeft, Play, Pause, RefreshCw, Clock, Activity, Zap, FileText, Brain, Globe, Bot } from 'lucide-react'
import Link from 'next/link'
import AgentCard from '@/components/AgentCard'
import WorkflowFlow from '@/components/WorkflowFlow'
import AgentLogPanel from '@/components/AgentLogPanel'
import { WorkflowProvider } from '@/context/WorkflowContext'

export default function AgentWorkbench() {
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
          <div className="flex items-center gap-4">
            <Link href="/" className="p-2 rounded-lg bg-background-700 hover:bg-background-600 transition-colors">
              <ArrowLeft className="w-5 h-5 text-neon-blue" />
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-neon-glow">Agent 工作台</h1>
                <p className="text-xs text-gray-400">智能AI代理管理系统</p>
              </div>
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
              <button className="px-3 py-1.5 rounded-lg bg-neon-blue/20 text-neon-blue text-sm hover:bg-neon-blue/30 transition-colors flex items-center gap-2">
                <Play className="w-4 h-4" />
                启动所有Agent
              </button>
              <button className="px-3 py-1.5 rounded-lg bg-background-700 text-gray-300 text-sm hover:bg-background-600 transition-colors flex items-center gap-2">
                <Pause className="w-4 h-4" />
                暂停所有
              </button>
              <button className="p-2 rounded-lg bg-background-700 text-gray-300 hover:bg-background-600 transition-colors">
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* 主内容区 */}
      <main className="px-6 pb-6 space-y-6">
        {/* 工作流流转 */}
        <div>
          <WorkflowFlow />
        </div>

        {/* Agent卡片区域 */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-white">Agent 状态监控</h2>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <span className="status-dot status-dot-online"></span>
                <span className="text-gray-400">在线</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="status-dot status-dot-processing"></span>
                <span className="text-gray-400">处理中</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="status-dot status-dot-warning"></span>
                <span className="text-gray-400">警告</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-5 gap-4">
            <AgentCard
              id="alert-analysis"
              name="告警分析Agent"
              icon={Activity}
              color="neon-blue"
              status="online"
              task="正在分析告警 #127"
              uptime="2h 34m"
              processedTasks={342}
              successRate={98.5}
            />
            <AgentCard
              id="threat-intel"
              name="威胁情报Agent"
              icon={Globe}
              color="neon-purple"
              status="online"
              task="更新威胁情报数据库"
              uptime="5h 12m"
              processedTasks={89}
              successRate={99.2}
            />
            <AgentCard
              id="decision"
              name="决策Agent"
              icon={Brain}
              color="neon-cyan"
              status="processing"
              task="生成响应决策中..."
              uptime="1h 08m"
              processedTasks={156}
              successRate={95.8}
            />
            <AgentCard
              id="response"
              name="响应Agent"
              icon={Zap}
              color="status-success"
              status="online"
              task="等待新指令"
              uptime="3h 45m"
              processedTasks={234}
              successRate={97.1}
            />
            <AgentCard
              id="report"
              name="报告Agent"
              icon={FileText}
              color="status-warning"
              status="warning"
              task="正在生成安全报告"
              uptime="0h 56m"
              processedTasks={67}
              successRate={94.5}
            />
          </div>
        </div>

        {/* Agent日志面板 */}
        <div>
          <AgentLogPanel />
        </div>
      </main>
    </div>
    </WorkflowProvider>
  )
}