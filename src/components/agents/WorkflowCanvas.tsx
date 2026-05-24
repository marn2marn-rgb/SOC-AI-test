'use client'

import { ArrowRight, CheckCircle, AlertCircle, Info } from 'lucide-react'

export interface WorkflowStep {
  id: string
  name: string
  agent: string
  status: 'pending' | 'active' | 'completed' | 'error'
  result?: string
}

interface WorkflowCanvasProps {
  steps: WorkflowStep[]
  currentStep: number
}

export default function WorkflowCanvas({ steps, currentStep }: WorkflowCanvasProps) {
  return (
    <div className="bg-soc-dark-600/50 backdrop-blur-sm rounded-xl border border-soc-blue-500/20 p-6 shadow-card">
      <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
        <span>📊</span>
        工作流流转
      </h3>

      <div className="relative">
        {/* Connection Line */}
        <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-soc-blue-500/20" />

        <div className="space-y-0">
          {steps.map((step, index) => {
            const isActive = index === currentStep
            const isCompleted = index < currentStep

            return (
              <div key={step.id} className="relative flex items-start gap-4 py-4">
                {/* Status Indicator */}
                <div className={`
                  relative z-10 w-12 h-12 rounded-full flex items-center justify-center border-2
                  ${isActive
                    ? 'bg-soc-yellow-500 border-soc-yellow-500 shadow-neon-blue animate-pulse'
                    : isCompleted
                      ? 'bg-soc-green-500 border-soc-green-500'
                      : 'bg-soc-dark-800 border-soc-blue-500/30'
                  }
                `}>
                  {isCompleted ? (
                    <CheckCircle className="w-6 h-6 text-white" />
                  ) : isActive ? (
                    <span className="text-white font-bold">{index + 1}</span>
                  ) : (
                    <span className="text-gray-500 font-bold">{index + 1}</span>
                  )}
                </div>

                {/* Step Content */}
                <div className="flex-1 min-w-0">
                  <div className={`
                    p-4 rounded-lg border-2 transition-all duration-300
                    ${isActive
                      ? 'bg-soc-yellow-500/10 border-soc-yellow-500/50 shadow-neon-blue'
                      : isCompleted
                        ? 'bg-soc-green-500/10 border-soc-green-500/30'
                        : 'bg-soc-dark-800/50 border-soc-blue-500/10'
                    }
                  `}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <h4 className="text-white font-semibold">{step.name}</h4>
                        {step.status === 'error' && (
                          <AlertCircle className="w-4 h-4 text-soc-red-500" />
                        )}
                      </div>
                      {isActive && (
                        <span className="text-xs text-soc-yellow-500 animate-pulse">● 运行中</span>
                      )}
                    </div>

                    <div className="text-gray-400 text-sm mb-2">
                      🤖 {step.agent}
                    </div>

                    {step.result && (
                      <div className="mt-3 p-3 bg-soc-dark-900/50 rounded-lg border border-soc-blue-500/20">
                        <div className="flex items-center gap-2 text-soc-blue-400 text-sm mb-1">
                          <Info className="w-4 h-4" />
                          <span>结果</span>
                        </div>
                        <div className="text-gray-300 text-sm">{step.result}</div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Arrow */}
                {index < steps.length - 1 && (
                  <div className={`
                    absolute left-3 bottom-0
                    ${isCompleted ? 'text-soc-green-500' : 'text-soc-blue-500/30'}
                  `}>
                    <ArrowRight className="w-6 h-6" />
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}