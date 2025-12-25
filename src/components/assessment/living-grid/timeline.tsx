'use client'

import * as React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  ChevronLeft,
  ChevronRight,
  FileText,
  MessageSquare,
  BarChart3,
  AlertTriangle,
  CheckCircle,
} from 'lucide-react'
import { cn } from '@/lib/utils/cn'

interface TimelineStep {
  id: string
  timestamp: Date
  stepType: string
  input: Record<string, unknown>
  output: Record<string, unknown>
  confidence?: number
}

interface TimelineProps {
  steps: TimelineStep[]
  currentIndex: number
  onStepChange: (index: number) => void
  isPlaying?: boolean
  onPlayToggle?: () => void
}

const stepTypeConfig: Record<
  string,
  { icon: React.ElementType; label: string; color: string }
> = {
  TENANT_CONTEXT_INIT: {
    icon: FileText,
    label: 'Context Init',
    color: 'bg-blue-500',
  },
  REGULATORY_PROFILE_SET: {
    icon: CheckCircle,
    label: 'Regulatory Set',
    color: 'bg-purple-500',
  },
  RESPONSE_COLLECTED: {
    icon: MessageSquare,
    label: 'Response',
    color: 'bg-gray-500',
  },
  EVIDENCE_ATTACHED: {
    icon: FileText,
    label: 'Evidence',
    color: 'bg-teal-500',
  },
  DIMENSION_SCORING: {
    icon: BarChart3,
    label: 'Scoring',
    color: 'bg-accent',
  },
  GAP_ANALYSIS: {
    icon: AlertTriangle,
    label: 'Gap Analysis',
    color: 'bg-orange-500',
  },
  CAPABILITY_MAPPING: {
    icon: CheckCircle,
    label: 'Capability',
    color: 'bg-green-500',
  },
}

export function Timeline({
  steps,
  currentIndex,
  onStepChange,
  isPlaying = false,
  onPlayToggle,
}: TimelineProps) {
  const currentStep = steps[currentIndex]

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }).format(new Date(date))
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle>Timeline</CardTitle>
        <div className="flex items-center gap-2">
          <Badge variant="default">
            {currentIndex + 1} / {steps.length}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Playback Controls */}
        <div className="flex items-center justify-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onStepChange(0)}
            disabled={currentIndex === 0}
          >
            <SkipBack className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onStepChange(Math.max(0, currentIndex - 1))}
            disabled={currentIndex === 0}
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            onClick={onPlayToggle}
            className="w-10 h-10"
          >
            {isPlaying ? (
              <Pause className="w-5 h-5" />
            ) : (
              <Play className="w-5 h-5" />
            )}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onStepChange(Math.min(steps.length - 1, currentIndex + 1))}
            disabled={currentIndex === steps.length - 1}
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onStepChange(steps.length - 1)}
            disabled={currentIndex === steps.length - 1}
          >
            <SkipForward className="w-4 h-4" />
          </Button>
        </div>

        {/* Timeline Track */}
        <div className="relative pt-2">
          <div className="h-1 bg-gray-200 relative">
            <div
              className="h-full bg-accent transition-all duration-300"
              style={{ width: `${((currentIndex + 1) / steps.length) * 100}%` }}
            />
          </div>

          {/* Step Markers */}
          <div className="absolute top-0 left-0 right-0 flex justify-between">
            {steps.map((step, index) => {
              const config = stepTypeConfig[step.stepType] || {
                icon: FileText,
                label: step.stepType,
                color: 'bg-gray-500',
              }
              const Icon = config.icon
              const isActive = index === currentIndex
              const isPast = index < currentIndex

              return (
                <button
                  key={step.id}
                  onClick={() => onStepChange(index)}
                  className={cn(
                    'w-4 h-4 rounded-full -mt-1.5 transition-all duration-150 flex items-center justify-center',
                    isActive
                      ? `${config.color} ring-2 ring-offset-2 ring-accent`
                      : isPast
                      ? config.color
                      : 'bg-gray-300 hover:bg-gray-400'
                  )}
                  title={config.label}
                >
                  <Icon className="w-2 h-2 text-white" />
                </button>
              )
            })}
          </div>
        </div>

        {/* Current Step Details */}
        {currentStep && (
          <div className="p-3 bg-gray-50 border-l-2 border-accent space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {(() => {
                  const config = stepTypeConfig[currentStep.stepType]
                  const Icon = config?.icon || FileText
                  return (
                    <>
                      <div
                        className={cn(
                          'w-6 h-6 flex items-center justify-center',
                          config?.color || 'bg-gray-500'
                        )}
                      >
                        <Icon className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-sm font-medium text-gray-900">
                        {config?.label || currentStep.stepType}
                      </span>
                    </>
                  )
                })()}
              </div>
              <span className="text-[9px] text-gray-400">
                {formatTime(currentStep.timestamp)}
              </span>
            </div>

            {currentStep.confidence !== undefined && (
              <div className="flex items-center gap-2 text-[9px] text-gray-500">
                <span>Confidence:</span>
                <div className="flex-1 max-w-[100px] h-1 bg-gray-200">
                  <div
                    className="h-full bg-accent"
                    style={{ width: `${currentStep.confidence * 100}%` }}
                  />
                </div>
                <span>{Math.round(currentStep.confidence * 100)}%</span>
              </div>
            )}
          </div>
        )}

        {steps.length === 0 && (
          <div className="text-center py-8">
            <p className="text-sm text-gray-500">No trace data available</p>
            <p className="text-[9px] text-gray-400 mt-1">
              Complete assessment steps to see the timeline
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
