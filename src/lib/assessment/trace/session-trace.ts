/**
 * Session Trace Store
 *
 * Manages AUR (Atomic Unit of Reasoning) traces for full audit trail
 * and forensic replay capability.
 */

import { prisma } from '@/lib/db/prisma'
import { AURStepType } from '@prisma/client'

export interface AURData {
  stepType: AURStepType
  input: Record<string, unknown>
  output: Record<string, unknown>
  confidence?: number
  evidenceIds: string[]
  parentStepId?: string
  dimensionScoreId?: string
}

export interface TraceReplayStep {
  id: string
  timestamp: Date
  stepType: AURStepType
  input: Record<string, unknown>
  output: Record<string, unknown>
  confidence?: number
  evidenceIds: string[]
}

/**
 * Trace Store for managing assessment traces
 */
export class TraceStore {
  /**
   * Create a new session trace for an assessment
   */
  async createSession(assessmentId: string): Promise<string> {
    const session = await prisma.sessionTrace.create({
      data: { assessmentId },
    })
    return session.id
  }

  /**
   * Add an AUR to an existing session
   */
  async addAUR(sessionId: string, data: AURData): Promise<string> {
    const aur = await prisma.aUR.create({
      data: {
        sessionTraceId: sessionId,
        stepType: data.stepType,
        input: data.input,
        output: data.output,
        confidence: data.confidence,
        evidenceIds: data.evidenceIds,
        parentStepId: data.parentStepId,
        dimensionScoreId: data.dimensionScoreId,
      },
    })
    return aur.id
  }

  /**
   * Add multiple AURs to a session
   */
  async addAURs(sessionId: string, aurs: AURData[]): Promise<string[]> {
    const createdAurs = await prisma.$transaction(
      aurs.map((data) =>
        prisma.aUR.create({
          data: {
            sessionTraceId: sessionId,
            stepType: data.stepType,
            input: data.input,
            output: data.output,
            confidence: data.confidence,
            evidenceIds: data.evidenceIds,
            parentStepId: data.parentStepId,
            dimensionScoreId: data.dimensionScoreId,
          },
        })
      )
    )
    return createdAurs.map((aur) => aur.id)
  }

  /**
   * Get a session trace with all AURs
   */
  async getTrace(assessmentId: string) {
    return prisma.sessionTrace.findFirst({
      where: { assessmentId },
      include: {
        aurs: {
          orderBy: { createdAt: 'asc' },
        },
      },
      orderBy: { createdAt: 'desc' },
    })
  }

  /**
   * Get all traces for an assessment
   */
  async getAllTraces(assessmentId: string) {
    return prisma.sessionTrace.findMany({
      where: { assessmentId },
      include: {
        aurs: {
          orderBy: { createdAt: 'asc' },
        },
      },
      orderBy: { createdAt: 'desc' },
    })
  }

  /**
   * Get trace replay data for timeline visualization
   */
  async getReplay(assessmentId: string): Promise<TraceReplayStep[]> {
    const trace = await this.getTrace(assessmentId)

    if (!trace) {
      return []
    }

    return trace.aurs.map((aur) => ({
      id: aur.id,
      timestamp: aur.createdAt,
      stepType: aur.stepType,
      input: aur.input as Record<string, unknown>,
      output: aur.output as Record<string, unknown>,
      confidence: aur.confidence ?? undefined,
      evidenceIds: aur.evidenceIds,
    }))
  }

  /**
   * Get AURs by step type
   */
  async getAURsByType(assessmentId: string, stepType: AURStepType) {
    const traces = await prisma.sessionTrace.findMany({
      where: { assessmentId },
      include: {
        aurs: {
          where: { stepType },
          orderBy: { createdAt: 'asc' },
        },
      },
    })

    return traces.flatMap((trace) => trace.aurs)
  }

  /**
   * Get AUR by ID with full context
   */
  async getAUR(aurId: string) {
    return prisma.aUR.findUnique({
      where: { id: aurId },
      include: {
        sessionTrace: {
          include: {
            assessment: true,
          },
        },
        dimensionScore: true,
      },
    })
  }

  /**
   * Complete a session trace
   */
  async completeSession(sessionId: string) {
    return prisma.sessionTrace.update({
      where: { id: sessionId },
      data: { completedAt: new Date() },
    })
  }

  /**
   * Get trace statistics
   */
  async getTraceStats(assessmentId: string) {
    const traces = await this.getAllTraces(assessmentId)

    const allAurs = traces.flatMap((t) => t.aurs)
    const stepTypeCounts: Record<string, number> = {}

    for (const aur of allAurs) {
      stepTypeCounts[aur.stepType] = (stepTypeCounts[aur.stepType] || 0) + 1
    }

    const avgConfidence =
      allAurs.reduce((sum, aur) => sum + (aur.confidence ?? 0), 0) /
      (allAurs.length || 1)

    return {
      totalSessions: traces.length,
      totalAurs: allAurs.length,
      stepTypeCounts,
      averageConfidence: Math.round(avgConfidence * 100) / 100,
      uniqueEvidenceIds: [...new Set(allAurs.flatMap((a) => a.evidenceIds))].length,
    }
  }
}

// Export singleton instance
export const traceStore = new TraceStore()
