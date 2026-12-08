import { useQuery } from '@tanstack/react-query'
import anecdoteService from './services/anecdotes'
import AnecdoteForm from './components/AnecdoteForm'
import AnecdoteList from './components/AnecdoteList'
import Notification from './components/Notification'

const App = () => {
  const result = useQuery({
    queryKey: ['anecdotes'],
    queryFn: anecdoteService.getAll,
  })

  if (result.isPending) return <p>Loading anecdotes...</p>
  if (result.isError) {
    return <p>anecdote service not available due to problems in server</p>
  }

  return (
    <div>
      <h2>Anecdote app</h2>
      <Notification />
      <AnecdoteForm />
      <AnecdoteList anecdotes={result.data} />
    </div>
  )
}

export default App
