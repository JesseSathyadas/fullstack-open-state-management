import { createContext, useContext, useReducer } from 'react'

const NotificationContext = createContext(null)

const notificationReducer = (_state, action) => {
  switch (action.type) {
    case 'SHOW':
      return action.payload
    case 'CLEAR':
      return ''
    default:
      return _state
  }
}

export const NotificationProvider = ({ children }) => {
  const [message, dispatch] = useReducer(notificationReducer, '')
  const showNotification = (text) => dispatch({ type: 'SHOW', payload: text })
  const clearNotification = () => dispatch({ type: 'CLEAR' })

  return (
    <NotificationContext.Provider value={{ message, showNotification, clearNotification }}>
      {children}
    </NotificationContext.Provider>
  )
}

export const useNotification = () => {
  const context = useContext(NotificationContext)
  if (!context) throw new Error('useNotification must be used within NotificationProvider')
  return context
}
