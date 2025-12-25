/**
 * Dimension Scoring Skill
 *
 * Deterministic skill for scoring DAMA-DMBOK dimensions.
 * Uses ontology-defined rules for scoring - NO AI interpretation.
 */

import { DamaDimension } from '@prisma/client'
import { type Skill, type SkillInput, type SkillOutput, skillRegistry } from './skill-registry'

// Maturity level thresholds (from ontology)
const MATURITY_THRESHOLDS = {
  1: { min: 0, max: 20, label: 'Initial', description: 'Ad-hoc processes' },
  2: { min: 21, max: 40, label: 'Developing', description: 'Basic processes in place' },
  3: { min: 41, max: 60, label: 'Defined', description: 'Standardized processes' },
  4: { min: 61, max: 80, label: 'Managed', description: 'Measured and controlled' },
  5: { min: 81, max: 100, label: 'Optimized', description: 'Continuous improvement' },
}

// Question weights by dimension (from ontology)
const DIMENSION_QUESTIONS: Record<DamaDimension, { id: string; weight: number }[]> = {
  DATA_GOVERNANCE: [
    { id: 'dg-1', weight: 1.5 },
    { id: 'dg-2', weight: 1.0 },
    { id: 'dg-3', weight: 1.0 },
    { id: 'dg-4', weight: 1.2 },
    { id: 'dg-5', weight: 1.0 },
  ],
  DATA_QUALITY: [
    { id: 'dq-1', weight: 1.5 },
    { id: 'dq-2', weight: 1.2 },
    { id: 'dq-3', weight: 1.0 },
    { id: 'dq-4', weight: 1.0 },
    { id: 'dq-5', weight: 1.0 },
  ],
  DATA_ARCHITECTURE: [
    { id: 'da-1', weight: 1.2 },
    { id: 'da-2', weight: 1.0 },
    { id: 'da-3', weight: 1.5 },
    { id: 'da-4', weight: 1.0 },
  ],
  METADATA_MANAGEMENT: [
    { id: 'mm-1', weight: 1.5 },
    { id: 'mm-2', weight: 1.0 },
    { id: 'mm-3', weight: 1.2 },
    { id: 'mm-4', weight: 1.0 },
  ],
  DATA_SECURITY: [
    { id: 'ds-1', weight: 2.0 },
    { id: 'ds-2', weight: 1.5 },
    { id: 'ds-3', weight: 1.0 },
    { id: 'ds-4', weight: 1.5 },
    { id: 'ds-5', weight: 1.0 },
  ],
  MASTER_REFERENCE_DATA: [
    { id: 'mr-1', weight: 1.5 },
    { id: 'mr-2', weight: 1.0 },
    { id: 'mr-3', weight: 1.2 },
    { id: 'mr-4', weight: 1.0 },
  ],
  DATA_STORAGE_OPERATIONS: [
    { id: 'so-1', weight: 1.2 },
    { id: 'so-2', weight: 1.0 },
    { id: 'so-3', weight: 1.5 },
    { id: 'so-4', weight: 1.0 },
  ],
  DATA_INTEGRATION: [
    { id: 'di-1', weight: 1.5 },
    { id: 'di-2', weight: 1.0 },
    { id: 'di-3', weight: 1.2 },
    { id: 'di-4', weight: 1.0 },
  ],
}

/**
 * Calculate response score based on response value
 * Uses deterministic scoring rules from ontology
 */
function calculateResponseScore(response: string): number {
  // Map response to score (0-1)
  const responseScores: Record<string, number> = {
    // Maturity indicators
    'not_implemented': 0,
    'ad_hoc': 0.2,
    'partial': 0.4,
    'documented': 0.6,
    'measured': 0.8,
    'optimized': 1.0,
    // Yes/No
    'yes': 1.0,
    'no': 0,
    'partial': 0.5,
    // Frequency
    'never': 0,
    'rarely': 0.25,
    'sometimes': 0.5,
    'often': 0.75,
    'always': 1.0,
  }

  const normalized = response.toLowerCase().replace(/\s+/g, '_')
  return responseScores[normalized] ?? 0.5
}

/**
 * Determine maturity level from raw score
 */
function getMaturityLevel(score: number): { level: number; label: string; description: string } {
  for (const [level, threshold] of Object.entries(MATURITY_THRESHOLDS)) {
    if (score >= threshold.min && score <= threshold.max) {
      return {
        level: parseInt(level),
        label: threshold.label,
        description: threshold.description,
      }
    }
  }
  return { level: 1, label: 'Initial', description: 'Ad-hoc processes' }
}

/**
 * Dimension Scoring Skill
 */
const dimensionScoringSkill: Skill = {
  name: 'dimension-scoring',
  version: '1.0.0',
  description: 'Scores a DAMA-DMBOK dimension based on collected responses',

  async execute(input: SkillInput): Promise<SkillOutput> {
    const { dimension, responses = {}, evidenceIds = [] } = input

    if (!dimension) {
      throw new Error('Dimension is required for scoring')
    }

    const questions = DIMENSION_QUESTIONS[dimension]
    if (!questions) {
      throw new Error(`Unknown dimension: ${dimension}`)
    }

    // Calculate weighted score
    let totalWeight = 0
    let weightedSum = 0
    let answeredCount = 0

    for (const question of questions) {
      const response = responses[question.id]
      if (response) {
        const score = calculateResponseScore(response)
        weightedSum += score * question.weight
        totalWeight += question.weight
        answeredCount++
      }
    }

    // Calculate raw score (0-100)
    const rawScore = totalWeight > 0 ? (weightedSum / totalWeight) * 100 : 0
    const maturity = getMaturityLevel(rawScore)

    // Calculate confidence based on answer coverage
    const confidence = answeredCount / questions.length

    return {
      component: 'DimensionScoreCard',
      props: {
        dimension,
        score: Math.round(rawScore * 10) / 10,
        maturityLevel: maturity.level,
        maturityLabel: maturity.label,
        maturityDescription: maturity.description,
        answeredQuestions: answeredCount,
        totalQuestions: questions.length,
        evidenceCount: evidenceIds.length,
      },
      trace: [
        {
          stepType: 'DIMENSION_SCORING',
          input: {
            dimension,
            responseCount: answeredCount,
            totalQuestions: questions.length,
          },
          output: {
            rawScore: Math.round(rawScore * 10) / 10,
            maturityLevel: maturity.level,
            maturityLabel: maturity.label,
          },
          confidence,
          evidenceIds,
        },
      ],
    }
  },
}

// Register the skill
skillRegistry.register(dimensionScoringSkill)

export { dimensionScoringSkill }
