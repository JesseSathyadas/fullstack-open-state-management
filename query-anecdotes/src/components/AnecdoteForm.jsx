import { useMutation, useQueryClient } from '@tanstack/react-query'
import anecdoteService from '../services/anecdotes'
import { useNotification } from '../context/NotificationContext'

const AnecdoteForm = () => {
  const queryClient = useQueryClient()
  const { showNotification } = useNotification()

  const createMutation = useMutation({
    mutationFn: anecdoteService.createNew,
    onSuccess: (createdAnecdote) => {
      queryClient.setQueryData(['anecdotes'], (oldAnecdotes) =>
        oldAnecdotes.concat(createdAnecdote),
      )
      showNotification('A new anecdote was created!')
    },
    onError: (error) => showNotification(error.message || 'Failed to create anecdote'),
  })

  const onCreate = (event) => {
    event.preventDefault()
    const content = event.target.anecdote.value.trim()
    if (content.length === 0) return
    createMutation.mutate(content, {
      onSuccess: () => event.target.reset(),
    })
  }

  return (
    <div>
      <h3>create new</h3>
      <form onSubmit={onCreate}>
        <input name="anecdote" aria-label="anecdote" />
        <button type="submit" disabled={createMutation.isPending}>create</button>
      </form>
    </div>
  )
}

export default AnecdoteForm
