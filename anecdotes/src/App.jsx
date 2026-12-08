import {useEffect,useState} from 'react'
import {useAnecdoteActions} from './store'
import AnecdoteForm from './components/AnecdoteForm'
import AnecdoteList from './components/AnecdoteList'
import Filter from './components/Filter'
import Notification from './components/Notification'
const App=()=>{const {initialize}=useAnecdoteActions();const [loading,setLoading]=useState(true);const [error,setError]=useState(false);useEffect(()=>{initialize().catch(()=>setError(true)).finally(()=>setLoading(false))},[initialize]);if(loading)return <p>Loading anecdotes...</p>;if(error)return <p role="alert">Anecdote service not available due to problems in server</p>;return <div><h2>Anecdotes</h2><Notification/><Filter/><AnecdoteList/><AnecdoteForm/></div>}
export default App