import {beforeEach,describe,expect,it,vi} from 'vitest'
import {useAnecdoteStore} from './store'
import anecdoteService from './services/anecdotes'
vi.mock('./services/anecdotes',()=>({default:{getAll:vi.fn(),createNew:vi.fn(),update:vi.fn(),remove:vi.fn()}}))
const seed=[{id:'1',content:'A useful anecdote',votes:2},{id:'2',content:'Another useful anecdote',votes:0}]
beforeEach(()=>{useAnecdoteStore.setState({anecdotes:seed,filter:''});vi.clearAllMocks()})
describe('anecdote store',()=>{
it('initializes from backend response',async()=>{anecdoteService.getAll.mockResolvedValue(seed);await useAnecdoteStore.getState().actions.initialize();expect(useAnecdoteStore.getState().anecdotes).toEqual(seed)})
it('adds a backend-created anecdote',async()=>{const created={id:'3',content:'New wisdom',votes:0};anecdoteService.createNew.mockResolvedValue(created);await useAnecdoteStore.getState().actions.add('New wisdom');expect(useAnecdoteStore.getState().anecdotes).toContainEqual(created)})
it('persists a vote and stores updated backend response',async()=>{const updated={...seed[0],votes:3};anecdoteService.update.mockResolvedValue(updated);await useAnecdoteStore.getState().actions.vote('1');expect(anecdoteService.update).toHaveBeenCalledWith('1',updated);expect(useAnecdoteStore.getState().anecdotes[0]).toEqual(updated)})
it('removes only zero-vote anecdotes',async()=>{anecdoteService.remove.mockResolvedValue();await useAnecdoteStore.getState().actions.remove('2');await useAnecdoteStore.getState().actions.remove('1');expect(anecdoteService.remove).toHaveBeenCalledTimes(1);expect(useAnecdoteStore.getState().anecdotes).toEqual([seed[0]])})
})