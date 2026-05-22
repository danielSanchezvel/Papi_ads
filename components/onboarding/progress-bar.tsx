'use client'

import { cn } from '@/lib/utils'

interface ProgressBarProps {
  currentStep: number
  totalSteps: number
  labels: string[]
}

export function ProgressBar({ currentStep, totalSteps, labels }: ProgressBarProps) {
  const percentage = ((currentStep - 1) / (totalSteps - 1)) * 100

  return (
    <div className="mb-10">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm text-zinc-400">
          Paso {currentStep} de {totalSteps}
        </span>
        <span className="text-sm font-medium text-orange-400">
          {labels[currentStep - 1]}
        </span>
      </div>
      <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-orange-500 to-yellow-400 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="flex justify-between mt-2">
        {labels.map((_, i) => (
          <div
            key={i}
            className={cn(
              'w-2 h-2 rounded-full transition-colors duration-300',
              i + 1 <= currentStep ? 'bg-orange-500' : 'bg-zinc-700'
            )}
          />
        ))}
      </div>
    </div>
  )
}
