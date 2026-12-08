import { useEffect } from 'react'
import { useNotification } from '../context/NotificationContext'

const Notification = () => {
  const { message, clearNotification } = useNotification()

  useEffect(() => {
    if (!message) return undefined
    const timeoutId = window.setTimeout(clearNotification, 5000)
    return () => window.clearTimeout(timeoutId)
  }, [message, clearNotification])

  if (!message) return null

  return (
    <div
      data-testid="notification"
      role="status"
      style={{ border: 'solid', padding: 10, borderWidth: 1, marginBottom: 10 }}
    >
      {message}
    </div>
  )
}

export default Notification
