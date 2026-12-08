import {useNotification} from '../notificationStore'
const Notification=()=>{const message=useNotification();if(!message)return null;return <div style={{border:'solid',padding:10,borderWidth:1,marginBottom:10}} data-testid="notification" role="status">{message}</div>}
export default Notification