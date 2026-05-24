'use client'

import { Bot, Cpu, Activity, Globe, FileText } from 'lucide-react'
import { useWorkflow, workflowStages } from '@/context/WorkflowContext'

const agents = [
  {
    id: 'AlertAnalysis',
    name: '告警分析Agent',
    icon: Bot,
    description: '自动分析安全告警，识别威胁类型和级别',
    workflowStage: 'detection',
  },
  {
    id: 'ThreatIntel',
    name: '威胁情报Agent',
    icon: Globe,
    description: '获取并分析外部威胁情报数据',
    workflowStage: 'analysis',
  },
  {
    id: 'Decision',
    name: '决策Agent',
    icon: Cpu,
    description: '基于AI分析生成响应策略和处置建议',
    workflowStage: 'decision',
  },
  {
    id: 'Response',
    name: '响应Agent',
    icon: Activity,
    description: '执行自动化响应操作和远程处置',
    workflowStage: 'response',
  },
  {
    id: 'Report',
    name: '报告Agent',
    icon: FileText,
    description: '生成详细的安全事件报告和审计日志',
    workflowStage: 'report',
  },
]

function getAgentState(workflowStage: string, currentStage: string | null, completedStages: string[]) {
  // 该阶段已完成
  if (completedStages.includes(workflowStage)) {
    return 'completed'
  }
  // 该阶段正在活跃
  if (currentStage === workflowStage) {
    return 'active'
  }
  // 该阶段未到达
  return 'pending'
}

function getAgentCardStyle(state: string) {
  switch (state) {
    case 'active':
      return {
        container: 'border-neon-blue shadow-[0_0_20px_rgba(0,212,255,0.3)] animate-pulse',
        iconBg: 'bg-neon-blue/20',
        iconColor: 'text-neon-blue',
        statusBadge: 'bg-neon-blue/20 text-neon-blue border-neon-blue/30',
        statusText: 'AI Processing...',
      }
    case 'completed':
      return {
        container: 'border-status-success/50',
        iconBg: 'bg-status-success/20',
        iconColor: 'text-status-success',
        statusBadge: 'bg-status-success/20 text-status-success border-status-success/30',
        statusText: '已完成',
      }
    default:
      return {
        container: 'border-background-600',
        iconBg: 'bg-background-700',
        iconColor: 'text-gray-500',
        statusBadge: 'bg-gray-700/20 text-gray-500 border-gray-700/30',
        statusText: '待处理',
      }
  }
}

export default function AgentStatus() {
  const { state } = useWorkflow()

  return (
    <div className="glass-card tech-border p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-8 h-8 rounded-lg bg-neon-purple/20 flex items-center justify-center">
          <Bot className="w-5 h-5 text-neon-purple" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">Agent工作台</h2>
          <p className="text-xs text-gray-400">智能Agent实时运行状态</p>
        </div>
      </div>

      {/* Agent列表 */}
      <div className="space-y-3">
        {agents.map((agent) => {
          const agentState = getAgentState(agent.workflowStage, state.currentStage, state.completedStages)
          const styles = getAgentCardStyle(agentState)
          const Icon = agent.icon

          return (
            <div
              key={agent.id}
              className={`
                bg-background-700/30 border rounded-lg p-4 transition-all duration-500
                ${styles.container}
              `}
            >
              <div className="flex items-start gap-4">
                {/* Agent图标 */}
                <div
                  className={`
                    w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-500
                    ${styles.iconBg}
                  `}
                >
                  <Icon className={`w-5 h-5 ${styles.iconColor}`} />
                </div>

                {/* Agent信息 */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h3 className="text-sm font-semibold text-white">{agent.name}</h3>
                      <p className="text-xs text-gray-400">{agent.description}</p>
                    </div>
                    <span className={`text-xs px-3 py-1 rounded-full border ${styles.statusBadge} font-medium`}>
                      {styles.statusText}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}