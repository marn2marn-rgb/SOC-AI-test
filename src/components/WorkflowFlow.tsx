'use client'

import { workflowStages, useWorkflow } from '@/context/WorkflowContext'

const stages = Object.values(workflowStages)

export default function WorkflowFlow() {
  const { state } = useWorkflow()

  const getStageState = (stageId: string) => {
    if (state.completedStages.includes(stageId as any)) {
      return 'completed'
    }
    if (state.currentStage === stageId) {
      return 'active'
    }
    return 'pending'
  }

  const getStageColor = (state: string) => {
    switch (state) {
      case 'completed':
        return 'bg-status-success shadow-[0_0_10px_rgba(0,255,157,0.5)]'
      case 'active':
        return 'bg-neon-blue shadow-[0_0_15px_rgba(0,212,255,0.6)] animate-pulse'
      case 'pending':
        return 'bg-gray-600'
    }
  }

  const getLineColor = (fromIndex: number) => {
    const currentStageIndex = stages.findIndex(s => s.id === state.currentStage)
    if (currentStageIndex > fromIndex) {
      return 'from-status-success to-status-success'
    }
    return 'from-gray-700 to-gray-700'
  }

  return (
    <div className="bg-background-900/50 border border-neon-blue/20 rounded-xl p-6">
      <div className="flex items-center justify-between">
        {stages.map((stage, index) => {
          const stageState = getStageState(stage.id)

          return (
            <div key={stage.id} className="flex-1">
              <div className="flex items-center">
                {/* 节点 */}
                <div className="relative z-10">
                  <div
                    className={`
                      w-14 h-14 rounded-full flex items-center justify-center
                      transition-all duration-500
                      ${getStageColor(stageState)}
                    `}
                  >
                    <span className="text-2xl">{stage.emoji}</span>
                  </div>
                  <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
                    <span className="text-xs font-medium text-gray-300">{stage.name}</span>
                  </div>
                </div>

                {/* 连接线 */}
                {index < stages.length - 1 && (
                  <div
                    className={`
                      flex-1 h-1 mx-2 rounded-full transition-all duration-700
                      bg-gradient-to-r ${getLineColor(index)}
                    `}
                  />
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* 底部状态信息 */}
      {state.currentStage && (
        <div className="mt-12 pt-4 border-t border-background-700 text-center">
          <p className="text-sm text-neon-blue animate-pulse">
            正在处理: {workflowStages[state.currentStage].name}
          </p>
        </div>
      )}

      {state.completedStages.length === stages.length && (
        <div className="mt-12 pt-4 border-t border-background-700 text-center">
          <p className="text-sm text-status-success">
            ✅ 威胁已成功处置
          </p>
        </div>
      )}
    </div>
  )
}