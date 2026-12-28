import { BrowserRouter } from 'react-router'
import { AuthProvider } from './contexts/AuthContext'
import AppRoute from './routes/AppRoute'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoute />
      </BrowserRouter>
    </AuthProvider>
  )
}