
import { useEffect, useState } from 'react'
import {
  GraduationCap,
  LayoutDashboard,
  Users,
  BookOpen,
  Settings,
  LogOut,
  Bell,
  Search,
  Plus,
  TrendingUp,
  Eye,
  Megaphone,
  ClipboardList,
  Clock,
  CheckCircle,
  AlertCircle,
} from 'lucide-react'

import { Link, useNavigate } from 'react-router-dom'
import { getStudents } from '../services/studentStorage'
import { logoutUser } from '../services/authStorage'

function Dashboard() {
  const navigate = useNavigate()

  const [students, setStudents] = useState([])
  const [requests, setRequests] = useState([])
  const [logoUrl, setLogoUrl] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [loadingRequests, setLoadingRequests] = useState(true)
  const [error, setError] = useState('')
  const [requestError, setRequestError] = useState('')

  // Load students
  useEffect(() => {
    async function loadStudents() {
      try {
        setLoading(true)
        setError('')
        const result = await getStudents()
        setStudents(Array.isArray(result) ? result : [])
      } catch (error) {
        setError(error.message || 'Unable to load students.')
      } finally {
        setLoading(false)
      }
    }

    loadStudents()
  }, [])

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

  // Load service requests
  useEffect(() => {
    async function loadRequests() {
      try {
        setLoadingRequests(true)
        setRequestError('')

        const token = localStorage.getItem('studentToken')

        const response = await fetch(
          'http://localhost:5000/api/requests',
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        const result = await response.json()

        if (!response.ok) {
          throw new Error(result.message || 'Unable to load requests.')
        }

        setRequests(result.requests || [])
      } catch (error) {
        setRequestError(error.message || 'Unable to load requests.')
      } finally {
        setLoadingRequests(false)
      }
    }

    loadRequests()
  }, [])

  // Login message
  useEffect(() => {
    const savedMessage = sessionStorage.getItem('loginMessage')

    if (savedMessage) {
      setMessage(savedMessage)
      sessionStorage.removeItem('loginMessage')
    }
  }, [])

  function handleLogout() {
    logoutUser()
    sessionStorage.setItem(
      'logoutMessage',
      'You have logged out successfully!'
    )
    navigate('/login')
  }

  // Student statistics
  const totalStudents = students.length

  const totalCourses = new Set(
    students.map((student) => student.course).filter(Boolean)
  ).size

  // Request statistics
  const totalRequests = requests.length

  const pendingRequests = requests.filter(
    (request) => request.status === 'Pending'
  ).length

  const inProgressRequests = requests.filter(
    (request) => request.status === 'In Progress'
  ).length

  const resolvedRequests = requests.filter(
    (request) => request.status === 'Resolved'
  ).length

  const requestStatistics = [
    {
      title: 'Total Requests',
      value: totalRequests,
      icon: ClipboardList,
      style: 'bg-blue-100 text-blue-600',
    },
    {
      title: 'Pending Requests',
      value: pendingRequests,
      icon: Clock,
      style: 'bg-orange-100 text-orange-600',
    },
    {
      title: 'In Progress',
      value: inProgressRequests,
      icon: AlertCircle,
      style: 'bg-purple-100 text-purple-600',
    },
    {
      title: 'Resolved Requests',
      value: resolvedRequests,
      icon: CheckCircle,
      style: 'bg-green-100 text-green-600',
    },
  ]

  // Recent students
  const recentStudents = students
    .filter((student) => {
      const search = searchTerm.toLowerCase()

      return (
        student.name?.toLowerCase().includes(search) ||
        student.email?.toLowerCase().includes(search) ||
        student.course?.toLowerCase().includes(search)
      )
    })
    .slice(0, 5)

  // Main statistics
  const statistics = [
    {
      title: 'Total Students',
      value: totalStudents,
      icon: Users,
      style: 'bg-blue-100 text-blue-600',
    },
    {
      title: 'Total Courses',
      value: totalCourses,
      icon: BookOpen,
      style: 'bg-purple-100 text-purple-600',
    },
    {
      title: 'Active Students',
      value: totalStudents,
      icon: GraduationCap,
      style: 'bg-green-100 text-green-600',
    },
    {
      title: 'New Registrations',
      value: students.filter((student) => {
        if (!student.registrationDate) return false

        const registrationDate = new Date(student.registrationDate)
        const today = new Date()
        const firstDayOfMonth = new Date(
          today.getFullYear(),
          today.getMonth(),
          1
        )

        return (
          registrationDate >= firstDayOfMonth &&
          registrationDate <= today
        )
      }).length,
      icon: TrendingUp,
      style: 'bg-orange-100 text-orange-600',
    },
  ]

  return (
    <div className="min-h-screen bg-slate-100 flex">

      {/* Sidebar */}
      <aside className="hidden md:flex w-64 bg-slate-900 text-white flex-col p-6">

        <div className="mb-10">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center p-2 shadow-lg shrink-0">
              {logoUrl ? (
                <img
                  src={logoUrl}
                  alt="EduManage Logo"
                  onError={() => setLogoUrl('')}
                  className="w-full h-full object-contain"
                />
              ) : (
                <GraduationCap size={34} className="text-blue-600" />
              )}
            </div>

            <div>
              <h1 className="text-xl font-extrabold tracking-tight text-white">
                EduManage
              </h1>
              <p className="text-xs text-slate-400 mt-1 tracking-wide">
                STUDENT PORTAL
              </p>
            </div>
          </div>

          <div className="border-b border-slate-700 mt-7"></div>
        </div>

        <p className="text-xs uppercase text-slate-500 font-semibold mb-4 tracking-wider">
          Main Menu
        </p>

        <nav className="space-y-2">

          <Link
            to="/dashboard"
            className="flex items-center gap-3 p-3 rounded-xl bg-blue-600 text-white shadow-md"
          >
            <LayoutDashboard size={20} />
            Dashboard
          </Link>

          <Link
            to="/students"
            className="flex items-center gap-3 p-3 rounded-xl text-slate-300 hover:bg-slate-800 hover:text-white transition"
          >
            <Users size={20} />
            Manage Students
          </Link>

          <Link
            to="/students/add"
            className="flex items-center gap-3 p-3 rounded-xl text-slate-300 hover:bg-slate-800 hover:text-white transition"
          >
            <Plus size={20} />
            Add Student
          </Link>

          {/* Manage Courses */}
          <Link
            to="/manage-courses"
            className="flex items-center gap-3 p-3 rounded-xl text-slate-300 hover:bg-slate-800 hover:text-white transition"
          >
            <BookOpen size={20} />
            Manage Courses
          </Link>

          {/* Manage Enrollments */}
          <Link
            to="/manage-enrollments"
            className="flex items-center gap-3 p-3 rounded-xl text-slate-300 hover:bg-slate-800 hover:text-white transition"
          >
            <ClipboardList size={20} />
            Manage Enrollments
          </Link>

          <Link
            to="/announcements/manage"
            className="flex items-center gap-3 p-3 rounded-xl text-slate-300 hover:bg-slate-800 hover:text-white transition"
          >
            <Megaphone size={20} />
            Announcements
          </Link>

          <Link
            to="/requests/manage"
            className="flex items-center gap-3 p-3 rounded-xl text-slate-300 hover:bg-slate-800 hover:text-white transition"
          >
            <ClipboardList size={20} />
            Manage Requests
          </Link>

        </nav>

        <div className="mt-auto space-y-3">
          <Link
            to="/settings"
            className="flex items-center gap-3 p-3 text-slate-300 hover:bg-slate-800 hover:text-white rounded-xl w-full transition"
          >
            <Settings size={20} />
            Settings
          </Link>

          <button
            onClick={handleLogout}
            className="flex items-center gap-3 p-3 text-red-400 hover:text-red-300 hover:bg-red-500/10 w-full rounded-xl transition"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 md:p-8 overflow-hidden">

        {/* Header */}
        <header className="flex flex-wrap justify-between items-center gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">
              Dashboard
            </h2>
            <p className="text-slate-500 mt-1">
              Welcome back, Admin!
            </p>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/announcements/manage"
              className="p-3 bg-white rounded-xl text-slate-600 shadow-sm hover:text-blue-600"
              title="Manage Announcements"
            >
              <Bell size={20} />
            </Link>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                A
              </div>

              <div>
                <p className="font-semibold text-slate-800 text-sm">
                  Administrator
                </p>
                <p className="text-xs text-slate-500">Admin</p>
              </div>
            </div>
          </div>
        </header>

        {message && (
          <div className="bg-green-100 border border-green-300 text-green-800 p-4 rounded-xl mb-6 flex items-center gap-3">
            <span className="text-xl">✓</span>
            <p className="font-semibold">{message}</p>
          </div>
        )}

        {loading && (
          <div className="bg-blue-50 text-blue-700 p-4 rounded-xl mb-6">
            Loading students from MongoDB...
          </div>
        )}

        {error && (
          <div className="bg-red-50 text-red-700 p-4 rounded-xl mb-6">
            {error}
          </div>
        )}

        {/* Student Statistics */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
          {statistics.map((item) => {
            const Icon = item.icon

            return (
              <div
                key={item.title}
                className="bg-white p-6 rounded-2xl shadow-sm"
              >
                <div className={`w-12 h-12 rounded-xl ${item.style} flex items-center justify-center mb-4`}>
                  <Icon size={24} />
                </div>

                <p className="text-slate-500 text-sm">{item.title}</p>

                <h3 className="text-3xl font-bold text-slate-800 mt-2">
                  {item.value.toLocaleString()}
                </h3>
              </div>
            )
          })}
        </section>

        {/* Service Requests Overview */}
        <section className="mb-8">
          <div className="mb-5">
            <h3 className="text-xl font-bold text-slate-800">
              Service Requests Overview
            </h3>
            <p className="text-slate-500 text-sm mt-1">
              Monitor student service requests and their progress.
            </p>
          </div>

          {requestError && (
            <div className="bg-red-50 text-red-700 p-4 rounded-xl mb-4">
              {requestError}
            </div>
          )}

          {loadingRequests ? (
            <div className="bg-white rounded-2xl p-6 text-slate-500">
              Loading service requests...
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
              {requestStatistics.map((item) => {
                const Icon = item.icon

                return (
                  <div
                    key={item.title}
                    className="bg-white p-6 rounded-2xl shadow-sm"
                  >
                    <div className={`w-12 h-12 rounded-xl ${item.style} flex items-center justify-center mb-4`}>
                      <Icon size={24} />
                    </div>

                    <p className="text-slate-500 text-sm">
                      {item.title}
                    </p>

                    <h3 className="text-3xl font-bold text-slate-800 mt-2">
                      {item.value.toLocaleString()}
                    </h3>
                  </div>
                )
              })}
            </div>
          )}

          <Link
            to="/requests/manage"
            className="inline-flex items-center gap-2 mt-5 text-blue-600 font-semibold text-sm hover:text-blue-800"
          >
            Manage All Requests →
          </Link>
        </section>

        {/* Student Table */}
        <section className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="p-6 flex flex-wrap justify-between items-center gap-4 border-b border-slate-100">
            <div>
              <h3 className="text-lg font-bold text-slate-800">
                Recent Students
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Recently registered students
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <div className="flex items-center border border-slate-200 rounded-xl px-3">
                <Search size={18} className="text-slate-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search students"
                  className="p-2 outline-none w-32 sm:w-40"
                />
              </div>

              <Link
                to="/students/add"
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-xl text-sm"
              >
                <Plus size={18} />
                Add Student
              </Link>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-500 text-sm">
                <tr>
                  <th className="p-5">Student</th>
                  <th className="p-5">Course</th>
                  <th className="p-5">Level</th>
                  <th className="p-5">Status</th>
                  <th className="p-5">Action</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="5" className="p-8 text-center text-slate-500">
                      Loading students...
                    </td>
                  </tr>
                ) : recentStudents.length > 0 ? (
                  recentStudents.map((student) => (
                    <tr key={student._id} className="border-t border-slate-100">
                      <td className="p-5">
                        <p className="font-semibold text-slate-800">
                          {student.name}
                        </p>
                        <p className="text-sm text-slate-500">
                          {student.email}
                        </p>
                      </td>

                      <td className="p-5 text-sm text-slate-600">
                        {student.course}
                      </td>

                      <td className="p-5 text-sm text-slate-600">
                        {student.level}
                      </td>

                      <td className="p-5">
                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                          Active
                        </span>
                      </td>

                      <td className="p-5">
                        <Link
                          to={`/students/${student._id}`}
                          className="text-slate-500 hover:text-blue-600"
                          title="View student"
                        >
                          <Eye size={20} />
                        </Link>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="p-8 text-center text-slate-500">
                      No students found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="p-5 border-t border-slate-100">
            <Link
              to="/students"
              className="text-blue-600 font-semibold text-sm"
            >
              View All Students →
            </Link>
          </div>
        </section>

      </main>
    </div>
  )
}

export default Dashboard
