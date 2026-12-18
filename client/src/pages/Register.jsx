
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  GraduationCap,
  User,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Home,
} from 'lucide-react'

import { registerUser } from '../services/authStorage'

function Register() {
  const navigate = useNavigate()

  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const [logoUrl, setLogoUrl] = useState('')

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    course: '',
    password: '',
  })

  // Load website logo from MongoDB
  useEffect(() => {
    async function loadLogo() {
      try {
        const response = await fetch(
          'http://localhost:5000/api/settings'
        )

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

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  async function handleSubmit(e) {
    e.preventDefault()

    setError('')
    setSuccess('')

    if (formData.password.length < 6) {
      setError('Password must contain at least 6 characters.')
      return
    }

    setLoading(true)

    try {
      const result = await registerUser(formData)

      if (!result.success) {
        setError(result.message || 'Registration failed.')
        return
      }

      setSuccess('Account created successfully! Redirecting to login...')

      setTimeout(() => {
        navigate('/login')
      }, 1500)
    } catch (error) {
      setError('Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // Website branding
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
              Start your academic journey with us.
            </h2>

            <p className="text-blue-100 mt-5 leading-7">
              Create your student account to access your academic information
              and student profile.
            </p>
          </div>

          <p className="text-blue-200 text-sm">
            © 2026 EduManage. All rights reserved.
          </p>

        </div>

        {/* Registration Section */}
        <div className="p-7 sm:p-12">

          {/* Home Button */}
          <div className="mb-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-5 py-3 bg-blue-50 text-blue-700 rounded-xl font-semibold border border-blue-100 shadow-sm hover:bg-blue-600 hover:text-white hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
            >
              <Home size={18} />
              Back to Home
            </Link>
          </div>

          <div className="mb-8">

            {/* Mobile Logo */}
            <div className="flex items-center gap-2 md:hidden mb-8 text-slate-800">
              <WebsiteLogo
                iconSize={32}
                textSize="text-xl"
              />
            </div>

            <h2 className="text-3xl font-bold text-slate-800">
              Create Account
            </h2>

            <p className="text-slate-500 mt-2">
              Fill in your details to register as a student.
            </p>

          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-5">
              {error}
            </div>
          )}

          {/* Success Message */}
          {success && (
            <div className="bg-green-50 text-green-700 p-3 rounded-lg text-sm mb-5">
              {success}
            </div>
          )}

          {/* Registration Form */}
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Full Name */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Full Name
              </label>

              <div className="flex items-center border border-slate-200 rounded-xl px-4">

                <User size={19} className="text-slate-400" />

                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full p-3 outline-none"
                  required
                />

              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email Address
              </label>

              <div className="flex items-center border border-slate-200 rounded-xl px-4">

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

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Phone Number
              </label>

              <div className="flex items-center border border-slate-200 rounded-xl px-4">

                <Phone size={19} className="text-slate-400" />

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className="w-full p-3 outline-none"
                  required
                />

              </div>
            </div>

            {/* Course */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Course
              </label>

              <select
                name="course"
                value={formData.course}
                onChange={handleChange}
                className="w-full border border-slate-200 rounded-xl p-3 outline-none bg-white"
                required
              >
                <option value="">Select your course</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Software Engineering">Software Engineering</option>
                <option value="Information Technology">Information Technology</option>
                <option value="Accounting">Accounting</option>
                <option value="Business Administration">Business Administration</option>
              </select>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Password
              </label>

              <div className="flex items-center border border-slate-200 rounded-xl px-4">

                <Lock size={19} className="text-slate-400" />

                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  className="w-full p-3 outline-none"
                  required
                  minLength={6}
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

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white p-4 rounded-xl font-semibold flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all duration-300"
            >
              {loading ? 'Creating Account...' : 'Create Account'}

              {!loading && <ArrowRight size={19} />}
            </button>

          </form>

          {/* Login Link */}
          <p className="text-center text-sm text-slate-500 mt-7">
            Already have an account?{' '}

            <Link
              to="/login"
              className="text-blue-600 font-semibold hover:text-blue-800"
            >
              Login
            </Link>
          </p>

        </div>
      </div>
    </div>
  )
}

export default Register
