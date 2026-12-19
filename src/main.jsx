import { createRoot } from 'react-dom/client'
import './index.css'
import Approutes from './routes/Approutes.jsx'
import { AuthProvider } from './context/Authcontext.jsx'

createRoot(document.getElementById('root')).render(
  <AuthProvider>
    <Approutes />
  </AuthProvider>
)
