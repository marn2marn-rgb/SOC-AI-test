'use client'

import { createContext, useContext, ReactNode } from 'react'

// 工作流阶段
export type WorkflowPhase = 'idle' | 'attack_detected' | 'analyzing' | 'containing' | 'isolating' | 'neutralized'

// 工作流状态
export type WorkflowStatus = 'idle' | 'detected' | 'analyzing' | 'responding' | 'resolved'

// 风险等级
export type RiskLevel = 'low' | 'medium' | 'high' | 'critical'

// 风险趋势
export type RiskTrend = 'up' | 'down' | 'stable'

// 全局状态接口
export interface SOCState {
  // 工作流相关
  isRunning: boolean
  workflowPhase: WorkflowPhase
  workflowStatus: WorkflowStatus
  currentScenario: 'idle' | 'ransomware' | 'ddos'
  currentStep: number

  // 风险相关
  riskScore: number
  riskLevel: RiskLevel
  riskTrend: RiskTrend
  riskChange: number

  // 事件相关
  eventId: string
  targetIP: string
  sourceIP: string
  attackVector: string

  // Agent相关
  activeAgents: string[]
}

// 状态更新接口
export interface SOCActions {
  setIsRunning: (running: boolean) => void
  setWorkflowPhase: (phase: WorkflowPhase) => void
  setWorkflowStatus: (status: WorkflowStatus) => void
  setCurrentScenario: (scenario: 'idle' | 'ransomware' | 'ddos') => void
  setCurrentStep: (step: number) => void
  setRiskScore: (score: number) => void
  setRiskLevel: (level: RiskLevel) => void
  setRiskTrend: (trend: RiskTrend) => void
  setRiskChange: (change: number) => void
  setActiveAgents: (agents: string[]) => void
  resetState: () => void
}

// Context接口
interface SOCContextType {
  state: SOCState
  actions: SOCActions
}

// 默认状态
const defaultState: SOCState = {
  isRunning: false,
  workflowPhase: 'idle',
  workflowStatus: 'idle',
  currentScenario: 'idle',
  currentStep: -1,
  riskScore: 25,
  riskLevel: 'low',
  riskTrend: 'stable',
  riskChange: 0,
  eventId: '',
  targetIP: '',
  sourceIP: '',
  attackVector: '',
  activeAgents: [],
}

// 默认动作
const defaultActions: SOCActions = {
  setIsRunning: () => {},
  setWorkflowPhase: () => {},
  setWorkflowStatus: () => {},
  setCurrentScenario: () => {},
  setCurrentStep: () => {},
  setRiskScore: () => {},
  setRiskLevel: () => {},
  setRiskTrend: () => {},
  setRiskChange: () => {},
  setActiveAgents: () => {},
  resetState: () => {},
}

// 创建Context
const SOCContext = createContext<SOCContextType>({
  state: defaultState,
  actions: defaultActions,
})

// Provider Props
interface SOCProviderProps {
  children: ReactNode
  initialState?: Partial<SOCState>
}

// Provider组件
export function SOCProvider({ children, initialState }: SOCProviderProps) {
  const [state, setState] = React.useState<SOCState>({
    ...defaultState,
    ...initialState,
  })

  const actions: SOCActions = {
    setIsRunning: (running) => setState(prev => ({ ...prev, isRunning: running })),
    setWorkflowPhase: (phase) => setState(prev => ({ ...prev, workflowPhase: phase })),
    setWorkflowStatus: (status) => setState(prev => ({ ...prev, workflowStatus: status })),
    setCurrentScenario: (scenario) => setState(prev => ({ ...prev, currentScenario: scenario })),
    setCurrentStep: (step) => setState(prev => ({ ...prev, currentStep: step })),
    setRiskScore: (score) => setState(prev => ({ ...prev, riskScore: score })),
    setRiskLevel: (level) => setState(prev => ({ ...prev, riskLevel: level })),
    setRiskTrend: (trend) => setState(prev => ({ ...prev, riskTrend: trend })),
    setRiskChange: (change) => setState(prev => ({ ...prev, riskChange: change })),
    setActiveAgents: (agents) => setState(prev => ({ ...prev, activeAgents: agents })),
    resetState: () => setState({ ...defaultState }),
  }

  return (
    <SOCContext.Provider value={{ state, actions }}>
      {children}
    </SOCContext.Provider>
  )
}

// Hook to use SOC Context
export function useSOCState() {
  const context = useContext(SOCContext)
  if (!context) {
    throw new Error('useSOCState must be used within SOCProvider')
  }
  return context.state
}

// Hook to use SOC Actions
export function useSOCActions() {
  const context = useContext(SOCContext)
  if (!context) {
    throw new Error('useSOCActions must be used within SOCProvider')
  }
  return context.actions
}

// Combined hook
export function useSOC() {
  const context = useContext(SOCContext)
  if (!context) {
    throw new Error('useSOC must be used within SOCProvider')
  }
  return context
}

// 阶段配置
export const phaseConfig: Record<WorkflowPhase, {
  score: number
  level: RiskLevel
  trend: RiskTrend
  change: number
  status: WorkflowStatus
}> = {
  idle: { score: 25, level: 'low', trend: 'stable', change: 0, status: 'idle' },
  attack_detected: { score: 85, level: 'critical', trend: 'up', change: 60, status: 'detected' },
  analyzing: { score: 90, level: 'critical', trend: 'up', change: 5, status: 'analyzing' },
  containing: { score: 70, level: 'high', trend: 'down', change: -20, status: 'responding' },
  isolating: { score: 45, level: 'medium', trend: 'down', change: -25, status: 'responding' },
  neutralized: { score: 15, level: 'low', trend: 'down', change: -30, status: 'resolved' },
}

// 阶段文本
export const phaseText: Record<WorkflowPhase, string> = {
  idle: '系统正常 - 监控中',
  attack_detected: '⚠️ Attack Detected - 检测到勒索软件攻击',
  analyzing: '🔍 Analyzing ATT&CK behavior - 正在分析攻击行为',
  containing: '🤖 AI approved automated containment - AI已批准自动封堵',
  isolating: '🔒 Host isolation in progress - 主机隔离进行中',
  neutralized: '✅ Threat successfully neutralized - 威胁已成功清除',
}

// 阶段颜色
export const phaseColor: Record<WorkflowPhase, string> = {
  idle: 'border-soc-blue-500',
  attack_detected: 'border-soc-red-500',
  analyzing: 'border-soc-red-500',
  containing: 'border-orange-500',
  isolating: 'border-yellow-500',
  neutralized: 'border-soc-green-500',
}

// 阶段背景
export const phaseBg: Record<WorkflowPhase, string> = {
  idle: 'bg-soc-dark-900',
  attack_detected: 'bg-red-950/30',
  analyzing: 'bg-red-950/20',
  containing: 'bg-orange-950/20',
  isolating: 'bg-yellow-950/20',
  neutralized: 'bg-green-950/20',
}

import React from 'react'