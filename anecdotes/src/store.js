import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { useShallow } from 'zustand/react/shallow'
import anecdoteService from './services/anecdotes'
import { showNotification } from './notificationStore'

export const useAnecdoteStore = create(devtools((set,get) => ({
  anecdotes: [], filter: '',
  actions: {
    initialize: async () => { const anecdotes = await anecdoteService.getAll(); set({anecdotes},false,'anecdotes/initialize') },
    add: async (content) => { const created = await anecdoteService.createNew(content); set(s=>({anecdotes:s.anecdotes.concat(created)}),false,'anecdotes/add'); showNotification(`A new anecdote: "${created.content}"`) },
    vote: async (id) => { const item = get().anecdotes.find(a=>a.id===id); if (!item) return; const updated = await anecdoteService.update(id,{...item,votes:item.votes+1}); set(s=>({anecdotes:s.anecdotes.map(a=>a.id===id?updated:a)}),false,'anecdotes/vote'); showNotification(`You voted for "${updated.content}"`) },
    remove: async (id) => { const item=get().anecdotes.find(a=>a.id===id); if (!item || item.votes!==0) return; await anecdoteService.remove(id); set(s=>({anecdotes:s.anecdotes.filter(a=>a.id!==id)}),false,'anecdotes/remove') },
    setFilter: (filter) => set({filter},false,'anecdotes/setFilter')
  }
})))
export const useAnecdotes = () => useAnecdoteStore(useShallow(s=>{const q=s.filter.trim().toLowerCase();return q?s.anecdotes.filter(a=>a.content.toLowerCase().includes(q)):s.anecdotes}))
export const useFilter = () => useAnecdoteStore(s=>s.filter)
export const useAnecdoteActions = () => useAnecdoteStore(s=>s.actions)