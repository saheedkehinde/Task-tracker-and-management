import { useState } from 'react'
import { useSelector } from 'react-redux'
import { selectIsAuthenticated } from '../../store/authSlice'
import Login from './Login'
import SignUp from './SignUp'
import { CheckSquare } from 'lucide-react'

const AuthPage = () => {
  const [showLogin, setShowLogin] = useState(true)
  const isAuthenticated = useSelector(selectIsAuthenticated)
  
  // If user is already authenticated, this component shouldn't be shown
  if (isAuthenticated) {
    return null
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex flex-col">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                <CheckSquare className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  TaskFlow
                </h1>
                <p className="text-sm text-gray-600">Advanced Task Tracker</p>
              </div>
            </div>
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {showLogin ? (
            <Login onSignUpClick={() => setShowLogin(false)} />
          ) : (
            <SignUp onSuccess={() => setShowLogin(true)} />
          )}
        </div>
      </main>
      
      {/* Footer */}
      <footer className="bg-white/50 backdrop-blur-sm border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-center">
            <p className="text-sm text-gray-500">
              © 2025 TaskFlow. Boost your productivity.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default AuthPage