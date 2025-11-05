import React from 'react'
import { useDispatch } from 'react-redux'
import { createAnecdote } from '../reducers/anecdoteReducer'

const AnecdoteForm = () => {
  const dispatch = useDispatch()

  const handleCreate = (event) => {
    event.preventDefault()
    const content = event.target.anecdote.value.trim()
    if (!content) return
    dispatch(createAnecdote(content))
    event.target.anecdote.value = ''
  }

  return (
    <form onSubmit={handleCreate} style={{ marginBottom: 20 }}>
      <input name="anecdote" placeholder="write new anecdote" />
      <button type="submit" style={{ marginLeft: 8 }}>create</button>
    </form>
  )
}

export default AnecdoteForm
