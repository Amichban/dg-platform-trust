import { Role } from '@prisma/client'

// Permission types
export type Permission =
  | 'tenant:read'
  | 'tenant:write'
  | 'assessment:read'
  | 'assessment:write'
  | 'assessment:delete'
  | 'document:upload'
  | 'document:delete'
  | 'trace:read'
  | 'ontology:manage'
  | 'user:manage'
  | 'user:invite'

// Role-based permissions matrix
const rolePermissions: Record<Role, Permission[]> = {
  CONSULTAI_ADMIN: [
    'tenant:read',
    'tenant:write',
    'assessment:read',
    'assessment:write',
    'assessment:delete',
    'document:upload',
    'document:delete',
    'trace:read',
    'ontology:manage',
    'user:manage',
    'user:invite',
  ],
  TENANT_ADMIN: [
    'tenant:read',
    'tenant:write',
    'assessment:read',
    'assessment:write',
    'assessment:delete',
    'document:upload',
    'document:delete',
    'trace:read',
    'user:manage',
    'user:invite',
  ],
  GOVERNANCE_USER: [
    'tenant:read',
    'assessment:read',
    'assessment:write',
    'document:upload',
    'trace:read',
  ],
  STAKEHOLDER_VIEW: [
    'tenant:read',
    'assessment:read',
    'trace:read',
  ],
  PANELIST: [
    'assessment:read',
    'assessment:write',
  ],
  AUDITOR_VIEW: [
    'tenant:read',
    'assessment:read',
    'trace:read',
  ],
}

/**
 * Check if a role has a specific permission
 */
export function hasPermission(role: Role, permission: Permission): boolean {
  return rolePermissions[role]?.includes(permission) ?? false
}

/**
 * Check if a role has any of the specified permissions
 */
export function hasAnyPermission(role: Role, permissions: Permission[]): boolean {
  return permissions.some((permission) => hasPermission(role, permission))
}

/**
 * Check if a role has all of the specified permissions
 */
export function hasAllPermissions(role: Role, permissions: Permission[]): boolean {
  return permissions.every((permission) => hasPermission(role, permission))
}

/**
 * Get all permissions for a role
 */
export function getPermissions(role: Role): Permission[] {
  return rolePermissions[role] ?? []
}

/**
 * Check if a role can manage other roles
 */
export function canManageRole(managerRole: Role, targetRole: Role): boolean {
  const roleHierarchy: Record<Role, number> = {
    CONSULTAI_ADMIN: 100,
    TENANT_ADMIN: 80,
    GOVERNANCE_USER: 60,
    STAKEHOLDER_VIEW: 40,
    PANELIST: 30,
    AUDITOR_VIEW: 20,
  }

  return roleHierarchy[managerRole] > roleHierarchy[targetRole]
}

/**
 * Get display name for a role
 */
export function getRoleDisplayName(role: Role): string {
  const displayNames: Record<Role, string> = {
    CONSULTAI_ADMIN: 'Platform Admin',
    TENANT_ADMIN: 'Tenant Admin',
    GOVERNANCE_USER: 'Governance User',
    STAKEHOLDER_VIEW: 'Stakeholder',
    PANELIST: 'Panelist',
    AUDITOR_VIEW: 'Auditor',
  }

  return displayNames[role] ?? role
}
