import deepFreeze from 'deep-freeze'
import { describe, expect, test } from 'vitest'
import anecdoteReducer, { createAnecdote, voteAnecdote } from './anecdoteReducer'

describe('anecdote reducer', () => {
  test('should return initial state when called with undefined', () => {
    const state = anecdoteReducer(undefined, { type: 'DO_NOTHING' })
    expect(Array.isArray(state)).toBe(true)
  })

  test('create a new anecdote', () => {
    const state = []
    const action = createAnecdote('new anecdote')
    deepFreeze(state)
    const newState = anecdoteReducer(state, action)
    expect(newState).toHaveLength(1)
    expect(newState[0].content).toBe('new anecdote')
    expect(newState[0].votes).toBe(0)
  })

  test('voting increases votes', () => {
    const initial = [{ content: 'a', id: '1', votes: 0 }]
    deepFreeze(initial)
    const action = voteAnecdote('1')
    const newState = anecdoteReducer(initial, action)
    expect(newState[0].votes).toBe(1)
  })
})
