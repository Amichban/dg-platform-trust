/**
 * Assessment Router Agent (Brain)
 *
 * The Router Agent is the orchestration layer of the Trinity 3.0 architecture.
 * It determines which deterministic skills to invoke based on the assessment context
 * and user actions. It does NOT perform scoring itself - that's delegated to skills.
 */

import { AssessmentType, DamaDimension } from '@prisma/client'
import { skillRegistry, type SkillInput, type SkillOutput } from './skills/skill-registry'

export interface RouterContext {
  assessmentId: string
  assessmentType: AssessmentType
  tenantId: string
  currentDimension?: DamaDimension
}

export interface RouterAction {
  type: 'collect_response' | 'score_dimension' | 'analyze_gaps' | 'map_capabilities' | 'get_status'
  payload?: Record<string, unknown>
}

export interface RouterDecision {
  skill: string
  inputs: SkillInput
  ontologyRefs: string[]
}

/**
 * Get dimensions based on assessment type
 */
function getDimensionsForType(type: AssessmentType): DamaDimension[] {
  if (type === 'FULL') {
    return [
      DamaDimension.DATA_GOVERNANCE,
      DamaDimension.DATA_QUALITY,
      DamaDimension.DATA_ARCHITECTURE,
      DamaDimension.METADATA_MANAGEMENT,
      DamaDimension.DATA_SECURITY,
      DamaDimension.MASTER_REFERENCE_DATA,
      DamaDimension.DATA_STORAGE_OPERATIONS,
      DamaDimension.DATA_INTEGRATION,
    ]
  }

  if (type === 'QUICK_CHECK') {
    // Quick check focuses on key dimensions
    return [
      DamaDimension.DATA_GOVERNANCE,
      DamaDimension.DATA_QUALITY,
      DamaDimension.DATA_SECURITY,
    ]
  }

  // DIMENSION type - determined by context
  return []
}

/**
 * Assessment Router Agent
 * Routes assessment actions to appropriate deterministic skills
 */
export class AssessmentRouter {
  /**
   * Route an action to the appropriate skill
   */
  async route(
    action: RouterAction,
    context: RouterContext
  ): Promise<RouterDecision> {
    const dimensions = getDimensionsForType(context.assessmentType)

    switch (action.type) {
      case 'collect_response':
        return {
          skill: 'response-collector',
          inputs: {
            assessmentId: context.assessmentId,
            tenantId: context.tenantId,
            dimension: context.currentDimension,
            responses: action.payload?.responses as Record<string, string>,
          },
          ontologyRefs: ['dama-dmbok.yaml'],
        }

      case 'score_dimension':
        return {
          skill: 'dimension-scoring',
          inputs: {
            assessmentId: context.assessmentId,
            tenantId: context.tenantId,
            dimension: context.currentDimension,
          },
          ontologyRefs: ['dama-dmbok.yaml', 'maturity-levels.yaml'],
        }

      case 'analyze_gaps':
        return {
          skill: 'gap-analysis',
          inputs: {
            assessmentId: context.assessmentId,
            tenantId: context.tenantId,
            dimensions,
          },
          ontologyRefs: ['capabilities.yaml', 'maturity-levels.yaml'],
        }

      case 'map_capabilities':
        return {
          skill: 'capability-mapping',
          inputs: {
            assessmentId: context.assessmentId,
            tenantId: context.tenantId,
            dimensions,
          },
          ontologyRefs: ['capabilities.yaml'],
        }

      case 'get_status':
        return {
          skill: 'status-check',
          inputs: {
            assessmentId: context.assessmentId,
            tenantId: context.tenantId,
          },
          ontologyRefs: [],
        }

      default:
        throw new Error(`Unknown action type: ${action.type}`)
    }
  }

  /**
   * Execute a routed action
   */
  async execute(
    action: RouterAction,
    context: RouterContext
  ): Promise<SkillOutput> {
    const decision = await this.route(action, context)
    const skill = skillRegistry.get(decision.skill)

    if (!skill) {
      throw new Error(`Skill not found: ${decision.skill}`)
    }

    return skill.execute(decision.inputs)
  }

  /**
   * Get the next recommended action based on assessment state
   */
  async getNextAction(context: RouterContext): Promise<RouterAction | null> {
    // This would analyze the current assessment state and recommend next steps
    // For now, return null (no recommendation)
    return null
  }
}

// Export singleton instance
export const assessmentRouter = new AssessmentRouter()
