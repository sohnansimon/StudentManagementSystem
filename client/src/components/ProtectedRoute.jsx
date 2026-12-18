
import { Navigate } from 'react-router-dom'
import { getCurrentUser } from '../services/authStorage'

function ProtectedRoute({ children, allowedRole }) {
  const user = getCurrentUser()

  // Redirect users who are not logged in
  if (!user) {
    return <Navigate to="/login" replace />
  }

  // Check whether the user's role is allowed
  if (allowedRole && user.role !== allowedRole) {
    if (user.role === 'Student') {
      return <Navigate to="/profile" replace />
    }

    return <Navigate to="/login" replace />
  }

  return children
}

export default ProtectedRoute
