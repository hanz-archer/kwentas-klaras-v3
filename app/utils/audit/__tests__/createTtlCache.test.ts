import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { createTtlCache } from '../createTtlCache'

describe('createTtlCache', () => {
  it('returns a stored value until it expires', () => {
    let clock = 1_000
    const cache = createTtlCache<string>({ ttlMs: 100, maxEntries: 5, now: () => clock })
    cache.set('a', 'one')
    assert.equal(cache.get('a'), 'one')
    clock += 99
    assert.equal(cache.get('a'), 'one')
    clock += 1
    assert.equal(cache.get('a'), undefined)
    assert.equal(cache.size(), 0)
  })

  it('drops the oldest entry once past maxEntries', () => {
    const cache = createTtlCache<number>({ ttlMs: 1_000, maxEntries: 2, now: () => 0 })
    cache.set('a', 1)
    cache.set('b', 2)
    cache.set('c', 3)
    assert.equal(cache.get('a'), undefined)
    assert.equal(cache.get('b'), 2)
    assert.equal(cache.get('c'), 3)
  })

  it('treats a re-set key as the newest entry', () => {
    const cache = createTtlCache<number>({ ttlMs: 1_000, maxEntries: 2, now: () => 0 })
    cache.set('a', 1)
    cache.set('b', 2)
    cache.set('a', 10)
    cache.set('c', 3)
    assert.equal(cache.get('b'), undefined)
    assert.equal(cache.get('a'), 10)
  })

  it('clears every entry', () => {
    const cache = createTtlCache<number>({ ttlMs: 1_000, maxEntries: 2, now: () => 0 })
    cache.set('a', 1)
    cache.clear()
    assert.equal(cache.size(), 0)
  })
})
