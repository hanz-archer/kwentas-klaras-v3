import { getFirebaseAuth } from '../../lib/firebase'
import { UserRepository } from '../../repositories/user/UserRepository'
import { UserSerializer } from '../../serializers/UserSerializer'
import { strictRateLimiter } from '../../utils/rateLimiter'
import { withErrorHandler } from '../../utils/errorHandler'
import { RoleService } from '../../services/rbac/RoleService'
import { RbacBootstrapService } from '../../services/rbac/RbacBootstrapService'
import { setMunicipalSessionCookie } from '../../utils/auth/setMunicipalSessionCookie'
import { requireTurnstile } from '../../utils/turnstile/requireTurnstile'
import { TURNSTILE_ACTION_LOGIN } from '../../../app/constants/auth/turnstile'

export default defineEventHandler(async (event) => {
  await strictRateLimiter(event)

  const body = await readBody<Record<string, unknown>>(event)
  await requireTurnstile(event, body, TURNSTILE_ACTION_LOGIN)

  const idToken = typeof body.idToken === 'string' ? body.idToken : ''
  if (!idToken) {
    throw createError({
      statusCode: 400,
      message: 'ID token is required',
    })
  }

  return await withErrorHandler(async () => {
    const firebaseAuth = getFirebaseAuth()
    const decodedToken = await firebaseAuth.verifyIdToken(idToken)

    const userRepository = new UserRepository()
    const dbUser = await userRepository.findByFirebaseIdForAuth(decodedToken.uid)

    if (!dbUser) {
      throw createError({
        statusCode: 404,
        message: 'User not found in database',
      })
    }

    if (dbUser.deletedAt) {
      throw createError({
        statusCode: 403,
        message: 'User account has been deleted',
      })
    }

    setMunicipalSessionCookie(event)

    await new RbacBootstrapService().ensureDefaults()
    const permissions = await new RoleService().getPermissionsForRoleSlug(dbUser.role || 'staffs')

    return {
      success: true,
      user: UserSerializer.formatUser(dbUser, permissions),
    }
  }, {
    defaultStatusCode: 401,
    defaultMessage: 'Invalid ID token',
  })
})
