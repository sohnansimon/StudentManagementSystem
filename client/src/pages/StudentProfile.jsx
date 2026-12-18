
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  GraduationCap,
  User,
  Mail,
  Phone,
  BookOpen,
  LogOut,
  CheckCircle,
  Pencil,
  Save,
  X,
} from 'lucide-react'

import { getCurrentUser, logoutUser, getToken } from '../services/authStorage'

function StudentProfile() {
  const navigate = useNavigate()

  const [user, setUser] = useState(getCurrentUser())
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)

  const [formData, setFormData] = useState({
    fullName: user?.fullName || '',
    phone: user?.phone || '',
    course: user?.course || '',
  })

  useEffect(() => {
    const savedMessage = sessionStorage.getItem('loginMessage')

    if (savedMessage) {
      setMessage(savedMessage)
      sessionStorage.removeItem('loginMessage')
    }
  }, [])

  function handleLogout() {
    logoutUser()
    navigate('/login')
  }

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  async function handleSave(e) {
    e.preventDefault()
    setSaving(true)
    setError('')
    setMessage('')

    try {
      const response = await fetch(
        'http://localhost:5000/api/auth/profile',
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${getToken()}`,
          },
          body: JSON.stringify(formData),
        }
      )

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Profile update failed.')
      }

      setUser(result.user)
      localStorage.setItem('currentStudent', JSON.stringify(result.user))
      setEditing(false)
      setMessage('Profile updated successfully!')
    } catch (err) {
      setError(err.message || 'Could not update profile.')
    } finally {
      setSaving(false)
    }
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center p-5">
        <div className="bg-white rounded-2xl shadow-sm p-8 text-center">
          <h1 className="text-2xl font-bold text-slate-800">
            You are not logged in
          </h1>
          <p className="text-slate-500 mt-3">
            Please log in to view your student profile.
          </p>
          <Link to="/login" className="inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl">
            Go to Login
          </Link>
        </div>
      </div>
    )
  }

  const profileDetails = [
    { label: 'Full Name', value: user.fullName, icon: User },
    { label: 'Email Address', value: user.email, icon: Mail },
    { label: 'Phone Number', value: user.phone, icon: Phone },
    { label: 'Course', value: user.course, icon: BookOpen },
    { label: 'Account Role', value: user.role, icon: GraduationCap },
  ]

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-white border-b border-slate-200 px-5 py-5">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <GraduationCap size={34} className="text-blue-600" />
            <h1 className="text-xl font-bold text-slate-800">EduManage</h1>
          </div>

          <button onClick={handleLogout} className="flex items-center gap-2 text-red-500 hover:text-red-700 font-semibold">
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </header>

      {message && (
        <div className="max-w-5xl mx-auto px-5 pt-6">
          <div className="bg-green-100 border border-green-300 text-green-800 p-4 rounded-xl flex items-center gap-3">
            <CheckCircle size={23} />
            <p className="font-semibold">{message}</p>
          </div>
        </div>
      )}

      {error && (
        <div className="max-w-5xl mx-auto px-5 pt-6">
          <div className="bg-red-100 border border-red-300 text-red-700 p-4 rounded-xl">
            {error}
          </div>
        </div>
      )}

      <main className="max-w-5xl mx-auto px-5 py-10">
        <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-800">My Profile</h2>
            <p className="text-slate-500 mt-2">
              View and manage your personal and academic information.
            </p>
          </div>

          {!editing && (
            <button
              onClick={() => {
                setFormData({
                  fullName: user.fullName || '',
                  phone: user.phone || '',
                  course: user.course || '',
                })
                setEditing(true)
                setError('')
                setMessage('')
              }}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold"
            >
              <Pencil size={18} />
              Edit Profile
            </button>
          )}
        </div>

        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="bg-blue-700 p-8 text-white">
            <div className="w-20 h-20 bg-white text-blue-700 rounded-full flex items-center justify-center text-3xl font-bold mb-5">
              {user.fullName?.charAt(0).toUpperCase()}
            </div>

            <h3 className="text-2xl font-bold">{user.fullName}</h3>
            <p className="text-blue-100 mt-2">Student Account</p>
          </div>

          <div className="p-6 md:p-8">
            {editing ? (
              <form onSubmit={handleSave} className="space-y-5">
                <h3 className="text-lg font-bold text-slate-800">
                  Edit Personal Information
                </h3>

                <div>
                  <label className="block text-sm font-semibold mb-2">Full Name</label>
                  <input
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    className="w-full border border-slate-300 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Phone Number</label>
                  <input
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full border border-slate-300 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Course</label>
                  <input
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    required
                    className="w-full border border-slate-300 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold disabled:opacity-50"
                  >
                    <Save size={18} />
                    {saving ? 'Saving...' : 'Save Changes'}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setEditing(false)
                      setError('')
                    }}
                    className="flex items-center gap-2 bg-slate-200 text-slate-700 px-6 py-3 rounded-xl font-semibold"
                  >
                    <X size={18} />
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <>
                <h3 className="text-lg font-bold text-slate-800 mb-6">
                  Personal Information
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {profileDetails.map((detail) => {
                    const Icon = detail.icon

                    return (
                      <div key={detail.label} className="flex items-center gap-4 bg-slate-50 p-5 rounded-xl">
                        <div className="bg-blue-100 text-blue-600 p-3 rounded-xl">
                          <Icon size={22} />
                        </div>

                        <div>
                          <p className="text-sm text-slate-500">{detail.label}</p>
                          <p className="font-semibold text-slate-800 mt-1">
                            {detail.value || 'Not provided'}
                          </p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </>
            )}
          </div>
        </section>
      </main>
    </div>
  )
}

export default StudentProfile
