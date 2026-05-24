'use client'

import { useState, useEffect, useRef } from 'react'
import { Shield, Zap, Play, Pause, RotateCcw, Activity, AlertTriangle } from 'lucide-react'
import AgentCard, { AgentCardProps } from '@/components/agents/AgentCard'
import WorkflowCanvas, { WorkflowStep } from '@/components/agents/WorkflowCanvas'
import EventDetailPanel, { EventDetail } from '@/components/agents/EventDetailPanel'
import WorkflowLogs, { LogEntry } from '@/components/agents/WorkflowLogs'
import RiskScore from '@/components/shared/RiskScore'

// 工作流阶段
type WorkflowPhase = 'idle' | 'attack_detected' | 'analyzing' | 'containing' | 'isolating' | 'neutralized'

// 工作流状态
type WorkflowStatus = 'idle' | 'detected' | 'analyzing' | 'responding' | 'resolved'

// 阶段配置
const phaseConfig = {
  idle: { score: 25, level: 'low' as const, trend: 'stable' as const, change: 0 },
  attack_detected: { score: 85, level: 'critical' as const, trend: 'up' as const, change: 60 },
  analyzing: { score: 90, level: 'critical' as const, trend: 'up' as const, change: 5 },
  containing: { score: 70, level: 'high' as const, trend: 'down' as const, change: -20 },
  isolating: { score: 45, level: 'medium' as const, trend: 'down' as const, change: -25 },
  neutralized: { score: 15, level: 'low' as const, trend: 'down' as const, change: -30 },
}

// 阶段文本
const phaseText = {
  idle: '系统正常 - 监控中',
  attack_detected: '⚠️ Attack Detected - 检测到勒索软件攻击',
  analyzing: '🔍 Analyzing ATT&CK behavior - 正在分析攻击行为',
  containing: '🤖 AI approved automated containment - AI已批准自动封堵',
  isolating: '🔒 Host isolation in progress - 主机隔离进行中',
  neutralized: '✅ Threat successfully neutralized - 威胁已成功清除',
}

export default function AgentsPage() {
  const [isRunning, setIsRunning] = useState(false)
  const [currentScenario, setCurrentScenario] = useState<'idle' | 'ransomware' | 'ddos'>('idle')
  const [workflowStatus, setWorkflowStatus] = useState<WorkflowStatus>('idle')
  const [workflowPhase, setWorkflowPhase] = useState<WorkflowPhase>('idle')

  // 风险分数状态
  const [riskScore, setRiskScore] = useState(25)
  const [riskLevel, setRiskLevel] = useState<'low' | 'medium' | 'high' | 'critical'>('low')
  const [riskTrend, setRiskTrend] = useState<'up' | 'down' | 'stable'>('stable')
  const [riskChange, setRiskChange] = useState(0)

  // Agent 状态
  const [agents, setAgents] = useState<AgentCardProps[]>([
    { id: 'alert-analysis', name: 'Alert Analysis Agent', icon: '🔍', status: 'idle', currentTask: '', progress: 0 },
    { id: 'threat-intel', name: 'Threat Intelligence Agent', icon: '🌐', status: 'idle', currentTask: '', progress: 0 },
    { id: 'decision', name: 'Decision Agent', icon: '🧠', status: 'idle', currentTask: '', progress: 0 },
    { id: 'response', name: 'Response Agent', icon: '⚡', status: 'idle', currentTask: '', progress: 0 },
    { id: 'report', name: 'Report Agent', icon: '📊', status: 'idle', currentTask: '', progress: 0 },
  ])

  // 工作流步骤
  const [workflowSteps, setWorkflowSteps] = useState<WorkflowStep[]>([
    { id: 'detect', name: '攻击检测', agent: 'Alert Analysis Agent', status: 'pending' },
    { id: 'analysis', name: '威胁分析', agent: 'Threat Intelligence Agent', status: 'pending' },
    { id: 'decision', name: 'AI决策', agent: 'Decision Agent', status: 'pending' },
    { id: 'response', name: '自动响应', agent: 'Response Agent', status: 'pending' },
    { id: 'report', name: '报告生成', agent: 'Report Agent', status: 'pending' },
  ])

  const [currentStep, setCurrentStep] = useState(-1)

  // 事件详情
  const [eventDetail, setEventDetail] = useState<EventDetail | null>(null)

  // 日志
  const [logs, setLogs] = useState<LogEntry[]>([])

  // 风险分数动画
  const targetRiskScoreRef = useRef(25)
  const animationFrameRef = useRef<number>()

  // 平滑过渡风险分数
  const animateRiskScore = (target: number) => {
    targetRiskScoreRef.current = target

    const animate = () => {
      setRiskScore(current => {
        const diff = targetRiskScoreRef.current - current
        if (Math.abs(diff) < 0.5) {
          return targetRiskScoreRef.current
        }
        return current + diff * 0.1
      })

      animationFrameRef.current = requestAnimationFrame(animate)
    }

    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current)
    }
    animationFrameRef.current = requestAnimationFrame(animate)
  }

  // 更新风险阶段
  const updateRiskPhase = (phase: WorkflowPhase) => {
    const config = phaseConfig[phase]
    setWorkflowPhase(phase)
    setRiskLevel(config.level)
    setRiskTrend(config.trend)
    setRiskChange(config.change)
    animateRiskScore(config.score)
  }

  // 清理动画
  useEffect(() => {
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [])

  // 添加日志
  const addLog = (level: LogEntry['level'], source: string, message: string, details?: string) => {
    const timestamp = new Date().toLocaleTimeString('zh-CN', { hour12: false })
    setLogs(prev => [...prev, { id: Date.now().toString(), timestamp, level, source, message, details }])
  }

  // 更新Agent状态
  const updateAgent = (id: string, updates: Partial<AgentCardProps>) => {
    setAgents(prev => prev.map(a => a.id === id ? { ...a, ...updates } : a))
  }

  // 更新工作流步骤
  const updateStep = (id: string, updates: Partial<WorkflowStep>) => {
    setWorkflowSteps(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s))
  }

  // 模拟进度更新
  const simulateProgress = (agentId: string, duration: number) => {
    let progress = 0
    const interval = setInterval(() => {
      progress += Math.random() * 15 + 5
      if (progress >= 100) {
        progress = 100
        clearInterval(interval)
      }
      updateAgent(agentId, { progress })
    }, duration / 10)
    return interval
  }

  // 勒索攻击工作流
  const runRansomwareWorkflow = async () => {
    // 阶段1: Attack Detected
    setWorkflowStatus('detected')
    updateRiskPhase('attack_detected')

    setCurrentStep(0)
    updateStep('detect', { status: 'active' })
    updateAgent('alert-analysis', {
      status: 'processing',
      currentTask: '检测到文件加密行为'
    })
    addLog('warning', 'IDS', '检测到异常文件加密行为', '目标: /data/backup/*.enc')
    simulateProgress('alert-analysis', 2000)

    await new Promise(resolve => setTimeout(resolve, 2000))
    if (!isRunning) return

    updateAgent('alert-analysis', {
      status: 'completed',
      currentTask: '攻击检测完成',
      progress: 100,
      result: '发现勒索软件特征'
    })
    updateStep('detect', { status: 'completed', result: '检测到勒索软件加密行为' })
    setEventDetail({
      id: 'INC-2024-0524-001',
      type: 'ransomware',
      status: 'analyzing',
      severity: 'critical',
      timestamp: new Date().toLocaleString('zh-CN'),
      sourceIP: '45.88.xx.xx',
      target: '192.168.1.100',
      attackVector: '文件加密',
      confidence: 85
    })
    addLog('success', 'Alert Analysis Agent', '攻击检测完成', '勒索软件特征匹配成功')

    // 阶段2: Analyzing ATT&CK behavior
    setWorkflowStatus('analyzing')
    updateRiskPhase('analyzing')
    setCurrentStep(1)
    updateStep('detect', { status: 'completed' })
    updateStep('analysis', { status: 'active' })
    updateAgent('threat-intel', {
      status: 'processing',
      currentTask: '查询IP信誉与威胁情报'
    })
    addLog('info', 'Threat Intelligence Agent', '开始查询威胁情报', 'IP: 45.88.xx.xx')
    simulateProgress('threat-intel', 2500)

    await new Promise(resolve => setTimeout(resolve, 1500))
    if (!isRunning) return
    addLog('info', 'Threat Intelligence', 'IP已列入黑名单', '来源: 多个威胁情报源')

    await new Promise(resolve => setTimeout(resolve, 1000))
    if (!isRunning) return

    updateAgent('threat-intel', {
      status: 'completed',
      currentTask: '威胁分析完成',
      progress: 100,
      result: '确认恶意IP，属于已知勒索团伙'
    })
    updateStep('analysis', { status: 'completed', result: '确认恶意IP 45.88.xx.xx' })
    setEventDetail(prev => prev ? {
      ...prev,
      attackTechnique: 'T1486 - Data Encrypted for Impact',
      confidence: 92
    } : null)
    addLog('success', 'Threat Intelligence Agent', '威胁分析完成', 'ATT&CK: T1486')

    // 阶段3: AI approved automated containment
    setCurrentStep(2)
    updateRiskPhase('containing')
    updateStep('analysis', { status: 'completed' })
    updateStep('decision', { status: 'active' })
    updateAgent('decision', {
      status: 'processing',
      currentTask: '评估威胁并制定响应策略'
    })
    addLog('info', 'Decision Agent', '开始AI决策分析', '评估风险等级与响应方案')
    simulateProgress('decision', 2000)

    await new Promise(resolve => setTimeout(resolve, 2000))
    if (!isRunning) return

    updateAgent('decision', {
      status: 'completed',
      currentTask: '决策完成',
      progress: 100,
      result: '高风险等级，建议立即响应'
    })
    updateStep('decision', { status: 'completed', result: '决策：立即执行自动响应' })
    setEventDetail(prev => prev ? {
      ...prev,
      decision: '检测到勒索软件加密行为，风险等级CRITICAL，立即执行自动响应：Kill恶意进程、阻断来源IP、隔离受感染主机'
    } : null)
    addLog('success', 'Decision Agent', 'AI决策完成', '立即执行Kill、阻断、隔离')

    // 阶段4: Host isolation in progress
    setWorkflowStatus('responding')
    setCurrentStep(3)
    updateRiskPhase('isolating')
    updateStep('decision', { status: 'completed' })
    updateStep('response', { status: 'active' })
    updateAgent('response', {
      status: 'processing',
      currentTask: '执行自动响应动作'
    })
    addLog('warning', 'Response Agent', '开始执行自动响应', 'Kill Process → Block IP → Isolate Host')
    simulateProgress('response', 3000)

    // Kill Process
    await new Promise(resolve => setTimeout(resolve, 800))
    if (!isRunning) return
    addLog('success', 'Response Agent', 'Kill恶意进程成功', '进程: encryptor.exe PID: 12345')

    // Block IP
    await new Promise(resolve => setTimeout(resolve, 800))
    if (!isRunning) return
    addLog('success', 'Response Agent', '阻断恶意IP成功', 'IP: 45.88.xx.xx 已加入防火墙黑名单')

    // Isolate Host
    await new Promise(resolve => setTimeout(resolve, 800))
    if (!isRunning) return
    addLog('success', 'Response Agent', '隔离主机成功', '主机: 192.168.1.100 已从网络隔离')

    updateAgent('response', {
      status: 'completed',
      currentTask: '响应完成',
      progress: 100,
      result: '已完成：Kill进程、阻断IP、隔离主机'
    })
    updateStep('response', { status: 'completed', result: 'Kill进程、阻断IP、隔离主机 已完成' })
    setEventDetail(prev => prev ? {
      ...prev,
      status: 'resolved',
      response: '✅ Kill恶意进程 encryptor.exe\n✅ 阻断IP 45.88.xx.xx\n✅ 隔离主机 192.168.1.100'
    } : null)

    // 阶段5: Threat successfully neutralized
    setCurrentStep(4)
    updateRiskPhase('neutralized')
    updateStep('response', { status: 'completed' })
    updateStep('report', { status: 'active' })
    updateAgent('report', {
      status: 'processing',
      currentTask: '生成事件报告'
    })
    addLog('info', 'Report Agent', '正在生成事件报告', '包含攻击详情、处理过程、处置结果')
    simulateProgress('report', 1500)

    await new Promise(resolve => setTimeout(resolve, 1500))
    if (!isRunning) return

    updateAgent('report', {
      status: 'completed',
      currentTask: '报告生成完成',
      progress: 100,
      result: '事件报告已生成'
    })
    updateStep('report', { status: 'completed', result: '事件报告已生成并归档' })
    setWorkflowStatus('resolved')
    addLog('success', 'Report Agent', '报告生成完成', '事件已闭环处置')
  }

  // 启动场景
  useEffect(() => {
    if (isRunning && currentScenario === 'ransomware') {
      runRansomwareWorkflow()
    }
  }, [isRunning, currentScenario])

  const handleStartScenario = (scenarioId: 'ransomware' | 'ddos') => {
    if (isRunning) return
    // 重置状态
    updateRiskPhase('idle')
    setAgents(agents.map(a => ({ ...a, status: 'idle' as const, currentTask: '', progress: 0, result: undefined })))
    setWorkflowSteps(workflowSteps.map(s => ({ ...s, status: 'pending' as const, result: undefined })))
    setCurrentStep(-1)
    setEventDetail(null)
    setLogs([])
    setWorkflowStatus('idle')
    setCurrentScenario(scenarioId)
    setIsRunning(true)
  }

  const handleStop = () => {
    setIsRunning(false)
  }

  const handleReset = () => {
    setIsRunning(false)
    setCurrentScenario('idle')
    setWorkflowStatus('idle')
    updateRiskPhase('idle')
    setAgents(agents.map(a => ({ ...a, status: 'idle' as const, currentTask: '', progress: 0, result: undefined })))
    setWorkflowSteps(workflowSteps.map(s => ({ ...s, status: 'pending' as const, result: undefined })))
    setCurrentStep(-1)
    setEventDetail(null)
    setLogs([])
  }

  const scenarios = [
    {
      id: 'ransomware' as const,
      name: '模拟勒索攻击',
      icon: '💀',
      description: '检测到文件加密行为，目标 /data/backup，来源IP: 45.88.xx.xx',
      severity: 'critical'
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-soc-dark-900 via-soc-dark-800 to-soc-dark-700 p-6">
      {/* Header */}
      <div className="mb-6 border-b border-soc-blue-500/20 pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`w-14 h-14 rounded-xl border-2 flex items-center justify-center transition-all duration-300 ${
              isRunning
                ? 'bg-soc-red-500/20 border-soc-red-500 shadow-neon-red animate-pulse'
                : 'bg-soc-blue-500/20 border-soc-blue-500 shadow-neon-blue'
            }`}>
              {isRunning ? (
                <AlertTriangle className="w-8 h-8 text-soc-red-500" />
              ) : (
                <Shield className="w-8 h-8 text-soc-blue-400" />
              )}
            </div>
            <div>
              <h1 className={`text-3xl font-bold tracking-wide transition-colors ${
                isRunning ? 'text-soc-red-500' : 'text-white'
              }`}>
                AI-SOC 智能响应中心
              </h1>
              <p className={`text-sm transition-colors ${
                isRunning ? 'text-soc-red-400 animate-pulse' : 'text-soc-blue-400'
              }`}>
                {isRunning ? '⚠️ AI正在自动处理安全事件...' : 'AI智能体协同工作中心'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {isRunning && (
              <>
                <button onClick={handleStop} className="px-5 py-2.5 bg-soc-red-500/20 border border-soc-red-500 rounded-lg text-soc-red-500 hover:bg-soc-red-500/30 transition-all flex items-center gap-2 font-medium">
                  <Pause className="w-4 h-4" />
                  紧急停止
                </button>
                <button onClick={handleReset} className="px-5 py-2.5 bg-soc-yellow-500/20 border border-soc-yellow-500 rounded-lg text-soc-yellow-500 hover:bg-soc-yellow-500/30 transition-all flex items-center gap-2 font-medium">
                  <RotateCcw className="w-4 h-4" />
                  重置场景
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* 攻击模拟区 */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5 text-soc-blue-400" />
          攻击模拟场景
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {scenarios.map((scenario) => (
            <button
              key={scenario.id}
              onClick={() => handleStartScenario(scenario.id)}
              disabled={isRunning}
              className={`
                p-6 rounded-xl border-2 transition-all duration-300 group relative overflow-hidden
                ${currentScenario === scenario.id && isRunning
                  ? 'border-soc-red-500 bg-soc-red-500/10 shadow-neon-red'
                  : 'border-soc-blue-500/20 bg-soc-dark-600/50 hover:border-soc-blue-500/50 hover:shadow-neon-blue'
                }
                ${isRunning && currentScenario !== scenario.id ? 'opacity-40 cursor-not-allowed' : ''}
                disabled:opacity-50
              `}
            >
              {currentScenario === scenario.id && isRunning && (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-soc-red-500/10 to-transparent animate-pulse" />
              )}
              <div className="relative flex items-center gap-4">
                <div className={`text-5xl transition-transform ${currentScenario === scenario.id && isRunning ? 'animate-bounce' : 'group-hover:scale-110'}`}>
                  {scenario.icon}
                </div>
                <div className="text-left flex-1">
                  <div className="text-white font-semibold text-lg">{scenario.name}</div>
                  <div className="text-gray-400 text-sm mt-1">{scenario.description}</div>
                  {scenario.severity === 'critical' && (
                    <div className="mt-2 inline-flex items-center gap-1 px-2 py-0.5 bg-soc-red-500/20 rounded text-soc-red-500 text-xs font-medium">
                      <Activity className="w-3 h-3" />
                      CRITICAL
                    </div>
                  )}
                </div>
                {currentScenario === scenario.id && isRunning && (
                  <div className="ml-auto">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-soc-red-500 rounded-full animate-ping" />
                      <div className="w-3 h-3 bg-soc-red-500 rounded-full animate-pulse" />
                    </div>
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 主工作区 */}
      {isRunning ? (
        <div className="space-y-6">
          {/* 实时攻击横幅 */}
          <div className={`
            border-2 rounded-xl p-6 relative overflow-hidden
            ${currentScenario === 'ransomware'
              ? 'border-soc-red-500 bg-gradient-to-r from-soc-red-500/20 to-orange-500/10'
              : 'border-orange-500 bg-gradient-to-r from-orange-500/20 to-yellow-500/10'
            }
          `}>
            <div className="absolute inset-0 animate-pulse opacity-20" />
            <div className="relative flex items-center gap-6">
              <div className="text-6xl animate-pulse">
                {currentScenario === 'ransomware' ? '💀' : '🌊'}
              </div>
              <div className="flex-1">
                <div className={`font-bold text-xl mb-1 ${currentScenario === 'ransomware' ? 'text-soc-red-500' : 'text-orange-500'}`}>
                  {currentScenario === 'ransomware' ? '⚠️ 勒索软件攻击正在发生！' : '⚠️ DDoS攻击正在发生！'}
                </div>
                <div className="text-gray-300 text-sm">
                  {currentScenario === 'ransomware'
                    ? '检测到文件加密行为 | 目标: /data/backup | 来源IP: 45.88.xx.xx'
                    : '检测到SYN Flood攻击 | 峰值: 50Gbps | 来源: 分布式僵尸网络'
                  }
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-4 py-2 bg-soc-dark-900/50 rounded-lg border border-white/20">
                  <div className="w-3 h-3 bg-soc-red-500 rounded-full animate-ping" />
                  <span className="text-white font-medium">AI自动处理中</span>
                </div>
              </div>
            </div>
          </div>

          {/* 三栏布局 */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* 左栏：风险分数 */}
            <div className="lg:col-span-1">
              <RiskScore
                score={Math.round(riskScore)}
                level={riskLevel}
                trend={riskTrend}
                change={riskChange}
              />
            </div>

            {/* 中栏：Agent状态 */}
            <div className="lg:col-span-1">
              <div className="bg-soc-dark-600/30 border border-soc-blue-500/20 rounded-xl p-6 h-full">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-soc-yellow-500" />
                  AI Agent 状态
                </h3>
                <div className="space-y-3">
                  {agents.map((agent) => (
                    <AgentCard key={agent.id} {...agent} />
                  ))}
                </div>
              </div>
            </div>

            {/* 右栏：工作流流转 */}
            <div className="lg:col-span-2">
              <WorkflowCanvas steps={workflowSteps} currentStep={currentStep} />
            </div>
          </div>

          {/* 第二行：事件详情 + 日志 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <EventDetailPanel event={eventDetail} />
            <WorkflowLogs logs={logs} />
          </div>
        </div>
      ) : (
        <div className="bg-soc-dark-600/30 border-2 border-dashed border-soc-blue-500/20 rounded-xl p-16 text-center">
          <div className="text-7xl mb-6 animate-pulse">🎯</div>
          <h3 className="text-2xl font-semibold text-white mb-4">选择攻击场景开始演示</h3>
          <p className="text-gray-400 max-w-md mx-auto">
            点击上方场景卡片，观看AI Agent实时协同处理安全事件的完整闭环流程
          </p>
        </div>
      )}
    </div>
  )
}