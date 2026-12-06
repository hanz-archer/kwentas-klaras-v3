import { withErrorHandler } from '../../utils/errorHandler'
import { UserSerializer } from '../../serializers/UserSerializer'
import { requireAuth } from '../../utils/auth'
import { RoleService } from '../../services/rbac/RoleService'
import { RbacBootstrapService } from '../../services/rbac/RbacBootstrapService'
import { setMunicipalSessionCookie } from '../../utils/auth/setMunicipalSessionCookie'

export default defineEventHandler(async (event) => {
  return await withErrorHandler(async () => {
    const user = await requireAuth(event)
    // Refresh CSRF session cookie on restore so /api/auth/login (Turnstile-gated)
    // is not needed for Firebase persistence bootstraps.
    setMunicipalSessionCookie(event)
    await new RbacBootstrapService().ensureDefaults()
    const permissions = await new RoleService().getPermissionsForRoleSlug(user.role || 'staffs')

    return {
      success: true,
      user: UserSerializer.formatUser(user, permissions)
    }
  }, {
    defaultStatusCode: 401,
    defaultMessage: 'Invalid token'
  })
})

