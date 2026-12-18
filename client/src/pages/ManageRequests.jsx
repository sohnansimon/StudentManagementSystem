
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  GraduationCap,
  ArrowLeft,
  ClipboardList,
  User,
  Mail,
  CalendarDays,
  MessageSquare,
  Send,
  Filter,
  Clock,
  CheckCircle,
  Activity,
} from 'lucide-react'

function ManageRequests() {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [replies, setReplies] = useState({})
  const [filter, setFilter] = useState('All')

  const token = localStorage.getItem('studentToken')

  const fetchRequests = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/requests', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to load requests')
      }

      setRequests(data.requests || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRequests()
  }, [])

  const updateRequest = async (id, status) => {
    setError('')
    setSuccess('')

    try {
      const response = await fetch(
        `http://localhost:5000/api/requests/${id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            status,
            adminReply:
              replies[id] ??
              requests.find((r) => r._id === id)?.adminReply ??
              '',
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to update request')
      }

      setSuccess('Request updated successfully!')
      await fetchRequests()
    } catch (err) {
      setError(err.message)
    }
  }

  const sendReply = async (id) => {
    setError('')
    setSuccess('')

    try {
      const response = await fetch(
        `http://localhost:5000/api/requests/${id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            adminReply: replies[id] ?? '',
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to send reply')
      }

      setSuccess('Reply sent successfully!')
      await fetchRequests()
    } catch (err) {
      setError(err.message)
    }
  }

  const getStatusStyle = (status) => {
    if (status === 'Resolved') return 'bg-green-100 text-green-700'
    if (status === 'In Progress') return 'bg-blue-100 text-blue-700'
    return 'bg-yellow-100 text-yellow-700'
  }

  const categories = [
    'All',
    'Complaint',
    'Academic',
    'Technical Support',
    'Finance',
    'Accommodation',
    'Other',
  ]

  const filteredRequests =
    filter === 'All'
      ? requests
      : requests.filter((request) => request.category === filter)

  const getCount = (category) =>
    category === 'All'
      ? requests.length
      : requests.filter((request) => request.category === category).length

  const pendingCount = requests.filter(
    (request) => request.status === 'Pending'
  ).length

  const progressCount = requests.filter(
    (request) => request.status === 'In Progress'
  ).length

  const resolvedCount = requests.filter(
    (request) => request.status === 'Resolved'
  ).length

  const summaryCards = [
    {
      title: 'Total Requests',
      count: requests.length,
      icon: ClipboardList,
      style: 'bg-blue-50 text-blue-700',
    },
    {
      title: 'Pending Requests',
      count: pendingCount,
      icon: Clock,
      style: 'bg-yellow-50 text-yellow-700',
    },
    {
      title: 'In Progress',
      count: progressCount,
      icon: Activity,
      style: 'bg-indigo-50 text-indigo-700',
    },
    {
      title: 'Resolved',
      count: resolvedCount,
      icon: CheckCircle,
      style: 'bg-green-50 text-green-700',
    },
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="flex items-center justify-between bg-white px-6 py-4 shadow-sm md:px-12">
        <Link to="/dashboard" className="flex items-center gap-2">
          <GraduationCap size={30} className="text-blue-700" />
          <span className="text-xl font-bold text-slate-800">EduManage</span>
        </Link>

        <Link
          to="/dashboard"
          className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-700"
        >
          <ArrowLeft size={18} />
          Dashboard
        </Link>
      </nav>

      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8 flex items-center gap-3">
          <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
            <ClipboardList size={26} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800 md:text-3xl">
              Manage Service Requests
            </h1>
            <p className="text-sm text-slate-500">
              Review student requests and respond to complaints.
            </p>
          </div>
        </div>

        {success && (
          <div className="mb-5 rounded-lg bg-green-50 p-4 text-sm text-green-700">
            {success}
          </div>
        )}

        {error && (
          <div className="mb-5 rounded-lg bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Summary Cards */}
        {!loading && (
          <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {summaryCards.map((card) => {
              const Icon = card.icon

              return (
                <div
                  key={card.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-500">
                        {card.title}
                      </p>
                      <h2 className="mt-2 text-3xl font-bold text-slate-800">
                        {card.count}
                      </h2>
                    </div>

                    <div className={`rounded-xl p-3 ${card.style}`}>
                      <Icon size={25} />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* Category Filters */}
        {!loading && requests.length > 0 && (
          <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="mb-4 flex items-center gap-2 font-bold text-slate-700">
              <Filter size={19} />
              Filter Requests
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setFilter(category)}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                    filter === category
                      ? 'bg-blue-700 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-blue-50'
                  }`}
                >
                  {category} ({getCount(category)})
                </button>
              ))}
            </div>
          </div>
        )}

        {loading ? (
          <p className="py-12 text-center text-slate-500">
            Loading student requests...
          </p>
        ) : requests.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
            <ClipboardList size={42} className="mx-auto mb-4 text-slate-300" />
            <h2 className="font-bold text-slate-700">
              No student requests yet
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              New student requests will appear here.
            </p>
          </div>
        ) : filteredRequests.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
            <ClipboardList size={42} className="mx-auto mb-4 text-slate-300" />
            <h2 className="font-bold text-slate-700">
              No {filter} requests found
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              There are currently no requests in this category.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredRequests.map((request) => (
              <article
                key={request._id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold text-slate-800">
                      {request.title}
                    </h2>
                    <p className="mt-1 text-sm font-semibold text-blue-700">
                      {request.category}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(request.status)}`}
                  >
                    {request.status}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-500">
                  <span className="flex items-center gap-2">
                    <User size={16} />
                    {request.student?.fullName || 'Student'}
                  </span>

                  <span className="flex items-center gap-2">
                    <Mail size={16} />
                    {request.student?.email || 'No email'}
                  </span>

                  <span className="flex items-center gap-2">
                    <CalendarDays size={16} />
                    {new Date(request.createdAt).toLocaleDateString()}
                  </span>
                </div>

                {request.student?.course && (
                  <p className="mt-2 text-sm text-slate-500">
                    Course: {request.student.course}
                  </p>
                )}

                <div className="mt-5 rounded-xl bg-slate-50 p-4">
                  <p className="mb-2 text-sm font-bold text-slate-700">
                    Student's Message
                  </p>
                  <p className="whitespace-pre-wrap text-sm leading-6 text-slate-600">
                    {request.message}
                  </p>
                </div>

                <div className="mt-5">
                  <label className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-700">
                    <MessageSquare size={17} />
                    Admin Reply
                  </label>

                  <textarea
                    rows="3"
                    value={replies[request._id] ?? request.adminReply ?? ''}
                    onChange={(e) =>
                      setReplies({
                        ...replies,
                        [request._id]: e.target.value,
                      })
                    }
                    placeholder="Write a response to this student..."
                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
                  />

                  <button
                    onClick={() => sendReply(request._id)}
                    className="mt-3 flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
                  >
                    <Send size={16} />
                    Send Reply
                  </button>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-5">
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Update Request Status
                  </label>

                  <select
                    value={request.status}
                    onChange={(e) =>
                      updateRequest(request._id, e.target.value)
                    }
                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-600 md:w-64"
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default ManageRequests
