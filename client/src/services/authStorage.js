
const API_URL = 'http://localhost:5000/api/auth'

const CURRENT_USER_KEY = 'currentStudent'
const TOKEN_KEY = 'studentToken'

// Register a new student
export async function registerUser(userData) {
  try {
    const response = await fetch(`${API_URL}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    })

    const result = await response.json()

    if (!response.ok) {
      return {
        success: false,
        message: result.message || 'Registration failed.',
      }
    }

    return {
      success: true,
      message: result.message || 'Account created successfully.',
      user: result.user,
    }
  } catch (error) {
    return {
      success: false,
      message: 'Cannot connect to the server. Please try again.',
    }
  }
}

// Login an existing user
export async function loginUser(email, password) {
  try {
    const response = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    })

    const result = await response.json()

    if (!response.ok) {
      return {
        success: false,
        message: result.message || 'Incorrect email or password.',
      }
    }

    const user = result.user

    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user))

    if (result.token) {
      localStorage.setItem(TOKEN_KEY, result.token)
    }

    return {
      success: true,
      user,
      message: result.message,
    }
  } catch (error) {
    return {
      success: false,
      message: 'Cannot connect to the server. Please try again.',
    }
  }
}

// Get the currently logged-in user
export function getCurrentUser() {
  return JSON.parse(localStorage.getItem(CURRENT_USER_KEY) || 'null')
}

// Logout
export function logoutUser() {
  localStorage.removeItem(CURRENT_USER_KEY)
  localStorage.removeItem(TOKEN_KEY)
}

// Get saved login token
export function getToken() {
  return localStorage.getItem(TOKEN_KEY)
}
