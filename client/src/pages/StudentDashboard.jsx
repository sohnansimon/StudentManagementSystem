
import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  GraduationCap,
  User,
  BookOpen,
  Bell,
  FileText,
  MessageSquare,
  LogOut,
  ArrowRight,
  CalendarDays,
  ClipboardList,
  Clock,
  CheckCircle,
  AlertCircle,
} from 'lucide-react'

import { getCurrentUser, logoutUser } from '../services/authStorage'

function StudentDashboard() {
  const navigate = useNavigate()
  const user = getCurrentUser()

  const [requests, setRequests] = useState([])
  const [loadingRequests, setLoadingRequests] = useState(true)
  const [unreadCount, setUnreadCount] = useState(0)

  useEffect(() => {
    async function fetchMyRequests() {
      try {
        const token = localStorage.getItem('studentToken')

        const response = await fetch(
          'http://localhost:5000/api/requests/my-requests',
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        const data = await response.json()

        if (response.ok) {
          setRequests(data.requests || [])
        }
      } catch (error) {
        console.error('Error fetching requests:', error)
      } finally {
        setLoadingRequests(false)
      }
    }

    async function fetchNotifications() {
      try {
        const token = localStorage.getItem('studentToken')

        const response = await fetch(
          'http://localhost:5000/api/notifications',
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        const data = await response.json()

        if (response.ok) {
          setUnreadCount(data.unreadCount || 0)
        }
      } catch (error) {
        console.error('Error fetching notifications:', error)
      }
    }

    if (user) {
      fetchMyRequests()
      fetchNotifications()
    }
  }, [])

  function handleLogout() {
    logoutUser()
    navigate('/login')
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Please log in to continue.</p>
        <Link to="/login" className="text-blue-600 ml-2">Login</Link>
      </div>
    )
  }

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

  const requestSummary = [
    {
      title: 'Total Requests',
      count: totalRequests,
      icon: FileText,
      color: 'bg-blue-100 text-blue-700',
    },
    {
      title: 'Pending',
      count: pendingRequests,
      icon: Clock,
      color: 'bg-orange-100 text-orange-700',
    },
    {
      title: 'In Progress',
      count: inProgressRequests,
      icon: AlertCircle,
      color: 'bg-purple-100 text-purple-700',
    },
    {
      title: 'Resolved',
      count: resolvedRequests,
      icon: CheckCircle,
      color: 'bg-green-100 text-green-700',
    },
  ]

  const features = [
    {
      title: 'My Profile',
      description: 'View and update your personal information.',
      icon: User,
      link: '/profile',
      color: 'bg-blue-100 text-blue-600',
    },
    {
      title: 'My Courses',
      description: 'View your registered course and academic information.',
      icon: BookOpen,
      link: '/my-courses',
      color: 'bg-purple-100 text-purple-600',
    },
    {
      title: 'Announcements',
      description: 'Stay informed about school news and updates.',
      icon: Bell,
      link: '/announcements',
      color: 'bg-orange-100 text-orange-600',
    },
    {
      title: 'Service Requests',
      description: 'Submit and track requests for student services.',
      icon: FileText,
      link: '/requests',
      color: 'bg-green-100 text-green-600',
    },
    {
      title: 'Complaints',
      description: 'Send complaints and follow up on responses.',
      icon: MessageSquare,
      link: '/complaints',
      color: 'bg-pink-100 text-pink-600',
    },
    {
      title: 'Academic Information',
      description: 'View your current academic details.',
      icon: ClipboardList,
      link: '/profile',
      color: 'bg-indigo-100 text-indigo-600',
    },
  ]

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 py-5 flex justify-between items-center">

          <div className="flex items-center gap-3">
            <div className="bg-blue-100 p-2 rounded-xl">
              <GraduationCap size={30} className="text-blue-700" />
            </div>

            <h1 className="text-xl font-bold text-slate-800">
              EduManage
            </h1>
          </div>

          <div className="flex items-center gap-5">

            {/* Notification Bell */}
            <Link
              to="/notifications"
              className="relative bg-blue-50 text-blue-700 p-3 rounded-xl hover:bg-blue-100"
              title="Notifications"
            >
              <Bell size={22} />

              {unreadCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold min-w-5 h-5 px-1 rounded-full flex items-center justify-center">
                  {unreadCount > 99 ? '99+' : unreadCount}
                </span>
              )}
            </Link>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-red-600 font-semibold hover:text-red-800"
            >
              <LogOut size={19} />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-5 py-10">
        <section className="bg-gradient-to-r from-blue-800 to-indigo-700 rounded-3xl p-8 md:p-10 text-white mb-8">
          <p className="text-blue-200 font-medium">
            STUDENT PORTAL
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mt-3">
            Welcome back, {user.fullName?.split(' ')[0]}!
          </h2>

          <p className="text-blue-100 mt-3 max-w-xl">
            Manage your academic information, access student services
            and stay updated with everything happening at your institution.
          </p>

          <Link
            to="/profile"
            className="inline-flex items-center gap-2 mt-6 bg-white text-blue-800 px-5 py-3 rounded-xl font-semibold hover:bg-blue-50"
          >
            View My Profile
            <ArrowRight size={18} />
          </Link>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          <div className="bg-white rounded-2xl p-6 border border-slate-200">
            <div className="bg-blue-100 text-blue-700 p-3 rounded-xl w-fit">
              <User size={24} />
            </div>
            <p className="text-slate-500 mt-5">Student Name</p>
            <h3 className="text-lg font-bold text-slate-800 mt-1">
              {user.fullName}
            </h3>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200">
            <div className="bg-purple-100 text-purple-700 p-3 rounded-xl w-fit">
              <BookOpen size={24} />
            </div>
            <p className="text-slate-500 mt-5">Course</p>
            <h3 className="text-lg font-bold text-slate-800 mt-1">
              {user.course || 'Not assigned'}
            </h3>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200">
            <div className="bg-green-100 text-green-700 p-3 rounded-xl w-fit">
              <CalendarDays size={24} />
            </div>
            <p className="text-slate-500 mt-5">Account Role</p>
            <h3 className="text-lg font-bold text-slate-800 mt-1">
              {user.role}
            </h3>
          </div>
        </section>

        {/* My Requests Summary */}
        <section className="mb-10">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-800">
              My Requests Summary
            </h2>
            <p className="text-slate-500 mt-2">
              Track the progress of your submitted service requests.
            </p>
          </div>

          {loadingRequests ? (
            <div className="bg-white rounded-2xl p-8 text-center text-slate-500">
              Loading your request summary...
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {requestSummary.map((item) => {
                const Icon = item.icon

                return (
                  <div
                    key={item.title}
                    className="bg-white rounded-2xl p-6 border border-slate-200"
                  >
                    <div className={`${item.color} p-3 rounded-xl w-fit`}>
                      <Icon size={24} />
                    </div>

                    <p className="text-slate-500 mt-5">
                      {item.title}
                    </p>

                    <h3 className="text-3xl font-bold text-slate-800 mt-1">
                      {item.count}
                    </h3>
                  </div>
                )
              })}
            </div>
          )}

          <Link
            to="/requests"
            className="inline-flex items-center gap-2 mt-5 text-blue-700 font-semibold hover:text-blue-900"
          >
            View My Requests
            <ArrowRight size={18} />
          </Link>
        </section>

        <section>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-800">
              Student Services
            </h2>
            <p className="text-slate-500 mt-2">
              Choose a service to continue.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feature) => {
              const Icon = feature.icon

              return (
                <Link
                  to={feature.link}
                  key={feature.title}
                  className="bg-white p-6 rounded-2xl border border-slate-200 hover:shadow-lg hover:-translate-y-1 transition"
                >
                  <div className={`${feature.color} p-3 rounded-xl w-fit`}>
                    <Icon size={25} />
                  </div>

                  <h3 className="text-lg font-bold text-slate-800 mt-5">
                    {feature.title}
                  </h3>

                  <p className="text-slate-500 text-sm mt-2">
                    {feature.description}
                  </p>

                  <div className="flex items-center gap-2 text-blue-700 font-semibold text-sm mt-5">
                    Open Service
                    <ArrowRight size={17} />
                  </div>
                </Link>
              )
            })}
          </div>
        </section>
      </main>
    </div>
  )
}

export default StudentDashboard
