import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
let timer
export const useNotificationStore = create(devtools((set)=>({message:'',actions:{
 show:(message)=>{clearTimeout(timer);set({message},false,'notification/show');timer=setTimeout(()=>set({message:''},false,'notification/clear'),5000)},
 clear:()=>{clearTimeout(timer);set({message:''},false,'notification/clear')}
}})))
export const showNotification = (message) => useNotificationStore.getState().actions.show(message)
export const useNotification = () => useNotificationStore(s=>s.message)