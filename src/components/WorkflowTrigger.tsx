'use client'

import { Play, RefreshCw } from 'lucide-react'
import { useWorkflow } from '@/context/WorkflowContext'

export default function WorkflowTrigger() {
  const { state, startWorkflow, resetWorkflow } = useWorkflow()

  const handleStart = () => {
    if (state.completedStages.length === 5 || state.currentStage) {
      resetWorkflow()
      setTimeout(() => startWorkflow(), 300)
    } else {
      startWorkflow()
    }
  }

  const handleReset = () => {
    resetWorkflow()
  }

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={handleStart}
        disabled={state.isProcessing && state.completedStages.length < 5}
        className={`
          px-6 py-2 rounded-lg font-medium transition-all
          ${state.isProcessing && state.completedStages.length < 5
            ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
            : 'bg-gradient-to-r from-neon-blue to-neon-purple text-white hover:shadow-neon-blue active:scale-95'
          }
          flex items-center gap-2
        `}
      >
        <Play className="w-4 h-4" />
        {state.completedStages.length === 5 ? '重新启动' : '模拟攻击'}
      </button>

      {state.currentStage && (
        <button
          onClick={handleReset}
          className="px-4 py-2 rounded-lg font-medium bg-background-700 text-gray-300 hover:bg-background-600 transition-all"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      )}
    </div>
  )
}