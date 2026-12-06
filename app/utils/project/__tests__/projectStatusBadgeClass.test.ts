import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { PROJECT_LIFECYCLE_STATUS } from '../deriveProjectStatus'
import { projectStatusBadgeClass } from '../projectStatusBadgeClass'

describe('projectStatusBadgeClass', () => {
  it('maps lifecycle statuses to badge classes', () => {
    assert.match(
      projectStatusBadgeClass(PROJECT_LIFECYCLE_STATUS.CURRENT),
      /green/
    )
    assert.match(
      projectStatusBadgeClass(PROJECT_LIFECYCLE_STATUS.CONTINUING),
      /blue/
    )
    assert.match(
      projectStatusBadgeClass(PROJECT_LIFECYCLE_STATUS.COMPLETED),
      /gray/
    )
  })
})
