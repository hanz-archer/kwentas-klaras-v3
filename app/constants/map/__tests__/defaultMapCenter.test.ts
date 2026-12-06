import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { DEFAULT_MAP_CENTER, PROJECT_MAP_LOCATED_ZOOM } from '../defaultMapCenter'

describe('defaultMapCenter', () => {
  it('centers near Boljoon by default', () => {
    assert.equal(DEFAULT_MAP_CENTER.lat, 9.6289)
    assert.equal(DEFAULT_MAP_CENTER.lng, 123.48)
    assert.equal(PROJECT_MAP_LOCATED_ZOOM, 13)
  })
})
