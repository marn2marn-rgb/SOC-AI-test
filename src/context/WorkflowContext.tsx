'use client'

import { createContext, useContext, useState, ReactNode } from 'react'

// 工作流阶段类型
export type WorkflowStage = 'detection' | 'analysis' | 'decision' | 'response' | 'report'

// 工作流阶段配置
export const workflowStages = {
  detection: {
    id: 'detection',
    name: '告警分析',
    emoji: '⚠️',
    color: 'status-error',
    agentId: 'AlertAnalysis',
  },
  analysis: {
    id: 'analysis',
    name: '威胁情报',
    emoji: '🔍',
    color: 'neon-blue',
    agentId: 'ThreatIntel',
  },
  decision: {
    id: 'decision',
    name: '决策生成',
    emoji: '🤖',
    color: 'neon-purple',
    agentId: 'Decision',
  },
  response: {
    id: 'response',
    name: '响应执行',
    emoji: '⚡',
    color: 'neon-cyan',
    agentId: 'Response',
  },
  report: {
    id: 'report',
    name: '报告生成',
    emoji: '✅',
    color: 'status-success',
    agentId: 'Report',
  },
} as const

// 工作流状态接口
export interface WorkflowState {
  currentStage: WorkflowStage | null
  completedStages: WorkflowStage[]
  isProcessing: boolean
}

// Workflow Context 接口
interface WorkflowContextType {
  state: WorkflowState
  setStage: (stage: WorkflowStage) => void
  completeStage: (stage: WorkflowStage) => void
  startWorkflow: () => void
  resetWorkflow: () => void
  nextStage: () => void
}

const WorkflowContext = createContext<WorkflowContextType | undefined>(undefined)

// 阶段顺序
const stageOrder: WorkflowStage[] = ['detection', 'analysis', 'decision', 'response', 'report']

interface WorkflowProviderProps {
  children: ReactNode
}

export function WorkflowProvider({ children }: WorkflowProviderProps) {
  const [state, setState] = useState<WorkflowState>({
    currentStage: null,
    completedStages: [],
    isProcessing: false,
  })

  const setStage = (stage: WorkflowStage) => {
    setState(prev => ({
      ...prev,
      currentStage: stage,
      isProcessing: stage !== null,
    }))
  }

  const completeStage = (stage: WorkflowStage) => {
    setState(prev => ({
      ...prev,
      completedStages: [...prev.completedStages, stage],
    }))
  }

  const startWorkflow = () => {
    setState({
      currentStage: stageOrder[0],
      completedStages: [],
      isProcessing: true,
    })
  }

  const resetWorkflow = () => {
    setState({
      currentStage: null,
      completedStages: [],
      isProcessing: false,
    })
  }

  const nextStage = () => {
    setState(prev => {
      if (!prev.currentStage) return prev

      const currentIndex = stageOrder.indexOf(prev.currentStage)
      const nextIndex = currentIndex + 1

      // 完成当前阶段
      const newCompleted = [...prev.completedStages, prev.currentStage]

      // 如果还有下一个阶段
      if (nextIndex < stageOrder.length) {
        return {
          ...prev,
          currentStage: stageOrder[nextIndex],
          completedStages: newCompleted,
        }
      }

      // 完成整个工作流
      return {
        ...prev,
        currentStage: null,
        completedStages: newCompleted,
        isProcessing: false,
      }
    })
  }

  return (
    <WorkflowContext.Provider
      value={{
        state,
        setStage,
        completeStage,
        startWorkflow,
        resetWorkflow,
        nextStage,
      }}
    >
      {children}
    </WorkflowContext.Provider>
  )
}

export function useWorkflow() {
  const context = useContext(WorkflowContext)
  if (context === undefined) {
    throw new Error('useWorkflow must be used within a WorkflowProvider')
  }
  return context
}