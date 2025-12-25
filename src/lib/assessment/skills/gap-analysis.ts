/**
 * Gap Analysis Skill
 *
 * Deterministic skill for analyzing gaps between current and target maturity.
 * Identifies prioritized improvement areas based on ontology-defined rules.
 */

import { DamaDimension } from '@prisma/client'
import { type Skill, type SkillInput, type SkillOutput, skillRegistry } from './skill-registry'

interface DimensionGap {
  dimension: DamaDimension
  currentLevel: number
  targetLevel: number
  gap: number
  priority: 'high' | 'medium' | 'low'
  recommendations: string[]
}

// Dimension dependencies (from capabilities ontology)
const DIMENSION_DEPENDENCIES: Record<DamaDimension, DamaDimension[]> = {
  DATA_GOVERNANCE: [],
  DATA_QUALITY: [DamaDimension.DATA_GOVERNANCE],
  DATA_ARCHITECTURE: [DamaDimension.DATA_GOVERNANCE],
  METADATA_MANAGEMENT: [DamaDimension.DATA_GOVERNANCE, DamaDimension.DATA_ARCHITECTURE],
  DATA_SECURITY: [DamaDimension.DATA_GOVERNANCE],
  MASTER_REFERENCE_DATA: [DamaDimension.DATA_GOVERNANCE, DamaDimension.DATA_QUALITY],
  DATA_STORAGE_OPERATIONS: [DamaDimension.DATA_ARCHITECTURE],
  DATA_INTEGRATION: [DamaDimension.DATA_ARCHITECTURE, DamaDimension.METADATA_MANAGEMENT],
}

// Improvement recommendations by dimension (from ontology)
const DIMENSION_RECOMMENDATIONS: Record<DamaDimension, Record<number, string[]>> = {
  DATA_GOVERNANCE: {
    1: ['Establish a data governance council', 'Define data ownership roles'],
    2: ['Document data policies', 'Implement data stewardship program'],
    3: ['Standardize governance processes', 'Implement policy enforcement'],
    4: ['Establish governance metrics', 'Automate compliance monitoring'],
  },
  DATA_QUALITY: {
    1: ['Define data quality dimensions', 'Identify critical data elements'],
    2: ['Implement data profiling', 'Establish quality baselines'],
    3: ['Implement quality rules', 'Create data quality dashboards'],
    4: ['Automate quality monitoring', 'Implement remediation workflows'],
  },
  DATA_ARCHITECTURE: {
    1: ['Create data inventory', 'Document current state'],
    2: ['Define reference architecture', 'Establish naming conventions'],
    3: ['Implement data models', 'Create architecture repository'],
    4: ['Automate architecture validation', 'Implement change management'],
  },
  METADATA_MANAGEMENT: {
    1: ['Identify metadata requirements', 'Create glossary of terms'],
    2: ['Implement metadata repository', 'Document data lineage'],
    3: ['Integrate with data catalog', 'Automate metadata capture'],
    4: ['Implement impact analysis', 'Enable self-service discovery'],
  },
  DATA_SECURITY: {
    1: ['Classify sensitive data', 'Define access policies'],
    2: ['Implement access controls', 'Enable audit logging'],
    3: ['Deploy encryption', 'Implement data masking'],
    4: ['Automate security monitoring', 'Implement threat detection'],
  },
  MASTER_REFERENCE_DATA: {
    1: ['Identify master data domains', 'Document current sources'],
    2: ['Define golden records', 'Implement matching rules'],
    3: ['Deploy MDM platform', 'Implement stewardship workflows'],
    4: ['Automate data matching', 'Enable real-time synchronization'],
  },
  DATA_STORAGE_OPERATIONS: {
    1: ['Inventory storage systems', 'Document backup procedures'],
    2: ['Implement retention policies', 'Establish disaster recovery'],
    3: ['Optimize storage tiers', 'Implement archival processes'],
    4: ['Automate capacity management', 'Enable self-service provisioning'],
  },
  DATA_INTEGRATION: {
    1: ['Document data flows', 'Identify integration patterns'],
    2: ['Standardize API design', 'Implement error handling'],
    3: ['Deploy integration platform', 'Enable real-time processing'],
    4: ['Automate monitoring', 'Implement self-healing'],
  },
}

/**
 * Calculate priority based on gap size and dependencies
 */
function calculatePriority(
  dimension: DamaDimension,
  gap: number,
  blockedDimensions: DamaDimension[]
): 'high' | 'medium' | 'low' {
  // High priority if:
  // - Gap is 2+ levels
  // - This dimension blocks other dimensions with gaps
  if (gap >= 2 || blockedDimensions.length > 0) {
    return 'high'
  }

  // Medium priority if gap is 1 level
  if (gap === 1) {
    return 'medium'
  }

  return 'low'
}

/**
 * Get recommendations for closing gap to target level
 */
function getRecommendations(
  dimension: DamaDimension,
  currentLevel: number,
  targetLevel: number
): string[] {
  const recommendations: string[] = []
  const dimensionRecs = DIMENSION_RECOMMENDATIONS[dimension]

  for (let level = currentLevel; level < targetLevel; level++) {
    const levelRecs = dimensionRecs[level]
    if (levelRecs) {
      recommendations.push(...levelRecs)
    }
  }

  return recommendations
}

/**
 * Gap Analysis Skill
 */
const gapAnalysisSkill: Skill = {
  name: 'gap-analysis',
  version: '1.0.0',
  description: 'Analyzes gaps between current and target maturity levels',

  async execute(input: SkillInput): Promise<SkillOutput> {
    const { dimensions = [] } = input

    // Mock current scores (in real implementation, fetch from database)
    const mockScores: Record<DamaDimension, number> = {
      DATA_GOVERNANCE: 3,
      DATA_QUALITY: 2,
      DATA_ARCHITECTURE: 3,
      METADATA_MANAGEMENT: 2,
      DATA_SECURITY: 4,
      MASTER_REFERENCE_DATA: 2,
      DATA_STORAGE_OPERATIONS: 3,
      DATA_INTEGRATION: 2,
    }

    const targetLevel = 4 // Default target

    // Analyze gaps for each dimension
    const gaps: DimensionGap[] = []

    for (const dimension of dimensions) {
      const currentLevel = mockScores[dimension] ?? 1
      const gap = targetLevel - currentLevel

      if (gap > 0) {
        // Find dimensions blocked by this one
        const blockedDimensions = dimensions.filter(
          (d) => DIMENSION_DEPENDENCIES[d]?.includes(dimension)
        )

        const priority = calculatePriority(dimension, gap, blockedDimensions)
        const recommendations = getRecommendations(dimension, currentLevel, targetLevel)

        gaps.push({
          dimension,
          currentLevel,
          targetLevel,
          gap,
          priority,
          recommendations,
        })
      }
    }

    // Sort by priority (high first) then by gap size
    gaps.sort((a, b) => {
      const priorityOrder = { high: 0, medium: 1, low: 2 }
      if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
        return priorityOrder[a.priority] - priorityOrder[b.priority]
      }
      return b.gap - a.gap
    })

    return {
      component: 'GapAnalysisView',
      props: {
        gaps,
        totalGaps: gaps.length,
        highPriorityCount: gaps.filter((g) => g.priority === 'high').length,
        targetLevel,
      },
      trace: [
        {
          stepType: 'GAP_ANALYSIS',
          input: {
            dimensionCount: dimensions.length,
            targetLevel,
          },
          output: {
            gapCount: gaps.length,
            highPriority: gaps.filter((g) => g.priority === 'high').length,
            mediumPriority: gaps.filter((g) => g.priority === 'medium').length,
            lowPriority: gaps.filter((g) => g.priority === 'low').length,
          },
          evidenceIds: [],
        },
      ],
    }
  },
}

// Register the skill
skillRegistry.register(gapAnalysisSkill)

export { gapAnalysisSkill }
