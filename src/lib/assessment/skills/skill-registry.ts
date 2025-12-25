/**
 * Skill Registry
 *
 * Central registry for deterministic assessment skills.
 * Skills are the "Hands" component of Trinity 3.0 - they execute
 * deterministic logic without AI interpretation.
 */

import { DamaDimension } from '@prisma/client'

export interface SkillInput {
  assessmentId: string
  tenantId: string
  dimension?: DamaDimension
  dimensions?: DamaDimension[]
  responses?: Record<string, string>
  evidenceIds?: string[]
}

export interface AURData {
  stepType: string
  input: Record<string, unknown>
  output: Record<string, unknown>
  confidence?: number
  evidenceIds: string[]
  parentStepId?: string
}

export interface SkillOutput {
  component: string // React component name to render
  props: Record<string, unknown> // Props for the component
  trace: AURData[] // AURs to persist
}

export interface Skill {
  name: string
  version: string
  description: string
  execute(input: SkillInput): Promise<SkillOutput>
}

// Global skill registry
class SkillRegistryClass {
  private skills: Map<string, Skill> = new Map()

  register(skill: Skill): void {
    this.skills.set(skill.name, skill)
    console.log(`Registered skill: ${skill.name} v${skill.version}`)
  }

  get(name: string): Skill | undefined {
    return this.skills.get(name)
  }

  list(): Skill[] {
    return Array.from(this.skills.values())
  }

  has(name: string): boolean {
    return this.skills.has(name)
  }
}

export const skillRegistry = new SkillRegistryClass()
