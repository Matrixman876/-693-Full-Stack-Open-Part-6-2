import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { voteAnecdote } from '../reducers/anecdoteReducer'

const Anecdote = ({ anecdote, onVote }) => (
  <div style={{ marginBottom: 8 }}>
    <div>{anecdote.content}</div>
    <div>
      has {anecdote.votes}
      <button onClick={() => onVote(anecdote.id)} style={{ marginLeft: 8 }}>vote</button>
    </div>
  </div>
)

const AnecdoteList = () => {
  const anecdotes = useSelector(state => state.slice().sort((a,b) => b.votes - a.votes))
  const dispatch = useDispatch()

  const handleVote = (id) => {
    dispatch(voteAnecdote(id))
  }

  return (
    <div>
      {anecdotes.map(a => (
        <Anecdote key={a.id} anecdote={a} onVote={handleVote} />
      ))}
    </div>
  )
}

export default AnecdoteList
