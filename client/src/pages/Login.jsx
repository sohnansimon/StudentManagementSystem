
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  GraduationCap,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Home,
} from 'lucide-react'

import { loginUser } from '../services/authStorage'

function Login() {
  const navigate = useNavigate()

  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [logoutMessage, setLogoutMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [logoUrl, setLogoUrl] = useState('')

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })

  // Load website logo
  useEffect(() => {
    async function loadLogo() {
      try {
        const response = await fetch('http://localhost:5000/api/settings')
        const result = await response.json()

        if (result.success && result.settings?.logoUrl) {
          setLogoUrl(
            `http://localhost:5000/api/settings/logo/${result.settings.logoUrl}`
          )
        }
      } catch (error) {
        console.error('Unable to load website logo:', error)
      }
    }

    loadLogo()
  }, [])

  // Display logout message
  useEffect(() => {
    const savedMessage = sessionStorage.getItem('logoutMessage')

    if (savedMessage) {
      setLogoutMessage(savedMessage)
      sessionStorage.removeItem('logoutMessage')
    }
  }, [])

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  // Login and redirect based on account role
  async function handleSubmit(e) {
    e.preventDefault()

    setError('')
    setLoading(true)

    try {
      const result = await loginUser(
        formData.email,
        formData.password
      )

      if (!result.success) {
        setError(result.message || 'Login failed.')
        return
      }

      if (result.user.role === 'Admin') {
        sessionStorage.setItem(
          'loginMessage',
          'Admin login successful! Welcome back.'
        )

        navigate('/dashboard')
      } else if (result.user.role === 'Student') {
        sessionStorage.setItem(
          'loginMessage',
          'Welcome to your student dashboard!'
        )

        navigate('/student-dashboard')
      } else {
        setError('Your account role is not recognized.')
      }

    } catch (error) {
      setError('Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // Website Logo
  function WebsiteLogo({ iconSize = 38, textSize = 'text-2xl' }) {
    return (
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center p-1.5 shadow-sm shrink-0">
          {logoUrl ? (
            <img
              src={logoUrl}
              alt="EduManage Logo"
              onError={() => setLogoUrl('')}
              className="w-full h-full object-contain"
            />
          ) : (
            <GraduationCap
              size={iconSize}
              className="text-blue-600"
            />
          )}
        </div>

        <h1 className={`${textSize} font-bold`}>
          EduManage
        </h1>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-5">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">

        {/* Left Section */}
        <div className="hidden md:flex bg-blue-700 text-white p-12 flex-col justify-between">
          <WebsiteLogo />

          <div>
            <h2 className="text-4xl font-bold leading-tight">
              Welcome back to your academic dashboard.
            </h2>

            <p className="text-blue-100 mt-5 leading-7">
              Login to access your account and manage your academic information.
            </p>
          </div>

          <p className="text-blue-200 text-sm">
            © 2026 EduManage. All rights reserved.
          </p>
        </div>

        {/* Right Section */}
        <div className="p-7 sm:p-12">

          <div className="mb-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-5 py-3 bg-blue-50 text-blue-700 rounded-xl font-semibold border border-blue-100 shadow-sm hover:bg-blue-600 hover:text-white transition-all duration-300"
            >
              <Home size={18} />
              Back to Home
            </Link>
          </div>

          <div className="mb-8">
            <div className="flex items-center gap-2 md:hidden mb-8 text-slate-800">
              <WebsiteLogo iconSize={32} textSize="text-xl" />
            </div>

            <h2 className="text-3xl font-bold text-slate-800">
              Welcome Back
            </h2>

            <p className="text-slate-500 mt-2">
              Enter your account details to continue.
            </p>
          </div>

          {/* Logout Message */}
          {logoutMessage && (
            <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg text-sm mb-5">
              ✓ {logoutMessage}
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-5">
              {error}
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email Address
              </label>

              <div className="flex items-center border border-slate-200 rounded-xl px-4 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100 transition">
                <Mail size={19} className="text-slate-400" />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@email.com"
                  className="w-full p-3 outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Password
              </label>

              <div className="flex items-center border border-slate-200 rounded-xl px-4 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100 transition">
                <Lock size={19} className="text-slate-400" />

                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="w-full p-3 outline-none"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-slate-400 hover:text-blue-600 transition"
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white p-4 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all duration-300"
            >
              {loading ? 'Logging in...' : 'Login to Account'}

              {!loading && <ArrowRight size={19} />}
            </button>

          </form>

          <p className="text-center text-sm text-slate-500 mt-7">
            Don't have an account?{' '}

            <Link
              to="/register"
              className="text-blue-600 font-semibold hover:text-blue-800"
            >
              Create Account
            </Link>
          </p>

        </div>
      </div>
    </div>
  )
}

export default Login
