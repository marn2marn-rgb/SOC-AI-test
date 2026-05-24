'use client'

import { useSOC } from '@/lib/soc-context'
import { useEffect, useState } from 'react'

interface SOCDynamicBackgroundProps {
  children: React.ReactNode
}

export default function SOCDynamicBackground({ children }: SOCDynamicBackgroundProps) {
  const { state } = useSOC()
  const [scanPosition, setScanPosition] = useState(0)
  const [dataFlowOffset, setDataFlowOffset] = useState(0)

  // 扫描线动画
  useEffect(() => {
    if (!state.isRunning) {
      setScanPosition(0)
      return
    }

    const interval = setInterval(() => {
      setScanPosition(prev => (prev + 1) % 100)
    }, 50)

    return () => clearInterval(interval)
  }, [state.isRunning])

  // 数据流动画
  useEffect(() => {
    if (!state.isRunning) {
      setDataFlowOffset(0)
      return
    }

    const interval = setInterval(() => {
      setDataFlowOffset(prev => (prev + 10) % 100)
    }, 100)

    return () => clearInterval(interval)
  }, [state.isRunning])

  // 基础背景渐变配置
  const getBackgroundGradient = () => {
    switch (state.workflowPhase) {
      case 'idle':
        return 'bg-gradient-to-br from-soc-dark-900 via-soc-dark-800 to-soc-dark-700'
      case 'attack_detected':
        return 'bg-gradient-to-br from-red-950/80 via-soc-dark-900 to-soc-dark-800'
      case 'analyzing':
        return 'bg-gradient-to-br from-red-950/60 via-soc-dark-900 to-soc-dark-800'
      case 'containing':
        return 'bg-gradient-to-br from-orange-950/50 via-soc-dark-900 to-soc-dark-800'
      case 'isolating':
        return 'bg-gradient-to-br from-yellow-950/40 via-soc-dark-900 to-soc-dark-800'
      case 'neutralized':
        return 'bg-gradient-to-br from-green-950/30 via-soc-dark-900 to-soc-dark-800'
      default:
        return 'bg-gradient-to-br from-soc-dark-900 via-soc-dark-800 to-soc-dark-700'
    }
  }

  // 边框颜色配置
  const getBorderColor = () => {
    switch (state.workflowPhase) {
      case 'idle':
        return 'border-soc-blue-500/20'
      case 'attack_detected':
        return 'border-soc-red-500/40'
      case 'analyzing':
        return 'border-soc-red-500/30'
      case 'containing':
        return 'border-orange-500/30'
      case 'isolating':
        return 'border-yellow-500/30'
      case 'neutralized':
        return 'border-soc-green-500/30'
      default:
        return 'border-soc-blue-500/20'
    }
  }

  // Glow颜色配置
  const getGlowColor = () => {
    switch (state.workflowPhase) {
      case 'idle':
        return 'rgba(0, 180, 255, 0.1)'
      case 'attack_detected':
        return 'rgba(239, 68, 68, 0.3)'
      case 'analyzing':
        return 'rgba(239, 68, 68, 0.25)'
      case 'containing':
        return 'rgba(249, 115, 22, 0.2)'
      case 'isolating':
        return 'rgba(234, 179, 8, 0.15)'
      case 'neutralized':
        return 'rgba(34, 197, 94, 0.1)'
      default:
        return 'rgba(0, 180, 255, 0.1)'
    }
  }

  // 临界状态脉冲配置
  const getCriticalPulseConfig = () => {
    if (state.workflowPhase === 'attack_detected' || state.workflowPhase === 'analyzing') {
      return {
        active: true,
        color: state.workflowPhase === 'attack_detected' ? 'bg-red-500' : 'bg-orange-500',
        intensity: state.workflowPhase === 'attack_detected' ? 30 : 20,
      }
    }
    return { active: false, color: '', intensity: 0 }
  }

  const criticalPulse = getCriticalPulseConfig()

  return (
    <div className={`min-h-screen ${getBackgroundGradient()} relative overflow-hidden transition-all duration-1000 ease-in-out`}>
      {/* 动态Glow背景层 */}
      {state.isRunning && (
        <div
          className="fixed inset-0 pointer-events-none transition-all duration-700"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${getGlowColor()} 0%, transparent 70%)`,
            opacity: state.riskScore / 100,
          }}
        />
      )}

      {/* 扫描线动画 */}
      {state.isRunning && (
        <div
          className="fixed inset-x-0 h-0.5 pointer-events-none opacity-30"
          style={{
            top: `${scanPosition}%`,
            background: `linear-gradient(90deg, transparent, ${
              state.workflowPhase === 'neutralized'
                ? '#22c55e'
                : state.workflowPhase === 'isolating'
                  ? '#eab308'
                  : state.workflowPhase === 'containing'
                    ? '#f97316'
                    : '#ef4444'
            }, transparent)`,
            boxShadow: `0 0 20px ${
              state.workflowPhase === 'neutralized'
                ? '#22c55e'
                : state.workflowPhase === 'isolating'
                  ? '#eab308'
                  : state.workflowPhase === 'containing'
                    ? '#f97316'
                    : '#ef4444'
            }`,
          }}
        />
      )}

      {/* 数据流效果 */}
      {state.isRunning && (
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="absolute w-px h-full opacity-20"
              style={{
                left: `${20 + i * 15}%`,
                background: `linear-gradient(to bottom, transparent, ${
                  state.workflowPhase === 'neutralized'
                    ? '#22c55e'
                    : state.workflowPhase === 'isolating'
                      ? '#eab308'
                      : state.workflowPhase === 'containing'
                        ? '#f97316'
                        : '#ef4444'
                }, transparent)`,
                transform: `translateY(${dataFlowOffset * (i + 1) / 5}px)`,
              }}
            />
          ))}
        </div>
      )}

      {/* Critical状态脉冲 */}
      {criticalPulse.active && state.isRunning && (
        <>
          <div
            className={`fixed inset-4 border-2 rounded-lg pointer-events-none ${criticalPulse.color} animate-pulse`}
            style={{
              opacity: criticalPulse.intensity / 100,
              boxShadow: `0 0 ${criticalPulse.intensity}px ${criticalPulse.intensity / 2}px ${
                criticalPulse.color === 'bg-red-500' ? 'rgba(239, 68, 68, 0.5)' : 'rgba(249, 115, 22, 0.5)'
              }`,
            }}
          />
          <div
            className={`fixed inset-8 border border-white/10 rounded-lg pointer-events-none`}
            style={{
              opacity: criticalPulse.intensity / 150,
            }}
          />
        </>
      )}

      {/* 边框光效层 */}
      {state.isRunning && (
        <div
          className={`fixed inset-0 border-4 pointer-events-none transition-all duration-700 ${getBorderColor()}`}
          style={{
            boxShadow: `inset 0 0 30px ${getGlowColor()}`,
          }}
        />
      )}

      {/* 角落装饰 */}
      {state.isRunning && (
        <>
          <div className="fixed top-4 left-4 w-16 h-16 border-l-2 border-t-2 pointer-events-none transition-all duration-500" style={{
            borderColor: state.workflowPhase === 'neutralized'
              ? '#22c55e'
              : state.workflowPhase === 'isolating'
                ? '#eab308'
                : state.workflowPhase === 'containing'
                  ? '#f97316'
                  : '#ef4444',
            opacity: 0.6,
          }} />
          <div className="fixed top-4 right-4 w-16 h-16 border-r-2 border-t-2 pointer-events-none transition-all duration-500" style={{
            borderColor: state.workflowPhase === 'neutralized'
              ? '#22c55e'
              : state.workflowPhase === 'isolating'
                ? '#eab308'
                : state.workflowPhase === 'containing'
                  ? '#f97316'
                  : '#ef4444',
            opacity: 0.6,
          }} />
          <div className="fixed bottom-4 left-4 w-16 h-16 border-l-2 border-b-2 pointer-events-none transition-all duration-500" style={{
            borderColor: state.workflowPhase === 'neutralized'
              ? '#22c55e'
              : state.workflowPhase === 'isolating'
                ? '#eab308'
                : state.workflowPhase === 'containing'
                  ? '#f97316'
                  : '#ef4444',
            opacity: 0.6,
          }} />
          <div className="fixed bottom-4 right-4 w-16 h-16 border-r-2 border-b-2 pointer-events-none transition-all duration-500" style={{
            borderColor: state.workflowPhase === 'neutralized'
              ? '#22c55e'
              : state.workflowPhase === 'isolating'
                ? '#eab308'
                : state.workflowPhase === 'containing'
                  ? '#f97316'
                  : '#ef4444',
            opacity: 0.6,
          }} />
        </>
      )}

      {/* 内容区域 */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}