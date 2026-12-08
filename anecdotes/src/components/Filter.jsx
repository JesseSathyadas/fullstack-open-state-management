import {useAnecdoteActions,useFilter} from '../store'
const Filter=()=>{const filter=useFilter();const {setFilter}=useAnecdoteActions();return <div style={{marginBottom:10}}>filter <input value={filter} onChange={e=>setFilter(e.target.value)} data-testid="filter"/></div>}
export default Filter