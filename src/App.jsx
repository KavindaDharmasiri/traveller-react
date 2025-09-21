import { useState } from 'react'
import Home from './Home.jsx'
import AdminDashboard from './admin/pages/AdminDashboard.jsx'
import UserDashboard from './user/pages/UserDashboard.jsx'
import ProviderDashboard from './provider/pages/ProviderDashboard.jsx'

function App() {
  const [currentView, setCurrentView] = useState('home')

  const renderView = () => {
    switch(currentView) {
      case 'admin':
        return <AdminDashboard />
      case 'user':
        return <UserDashboard />
      case 'provider':
        return <ProviderDashboard />
      default:
        return <Home setCurrentView={setCurrentView} />
    }
  }

  return renderView()
}

export default App
