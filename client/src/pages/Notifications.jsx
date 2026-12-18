
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Bell,
  CheckCheck,
  MessageSquare,
  Megaphone,
  Clock,
  ArrowLeft,
} from 'lucide-react'

function Notifications() {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const token = localStorage.getItem('studentToken')

  const fetchNotifications = async () => {
    try {
      const response = await fetch(
        'http://localhost:5000/api/notifications',
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to load notifications')
      }

      setNotifications(data.notifications || [])
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchNotifications()
  }, [])

  const markAsRead = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/notifications/${id}/read`,
        {
          method: 'PUT',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      if (!response.ok) {
        throw new Error('Could not mark notification as read')
      }

      setNotifications((previous) =>
        previous.map((notification) =>
          notification._id === id
            ? { ...notification, isRead: true }
            : notification
        )
      )
    } catch (error) {
      setError(error.message)
    }
  }

  const markAllAsRead = async () => {
    try {
      const response = await fetch(
        'http://localhost:5000/api/notifications/read-all',
        {
          method: 'PUT',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      if (!response.ok) {
        throw new Error('Could not mark notifications as read')
      }

      setNotifications((previous) =>
        previous.map((notification) => ({
          ...notification,
          isRead: true,
        }))
      )
    } catch (error) {
      setError(error.message)
    }
  }

  const unreadCount = notifications.filter(
    (notification) => !notification.isRead
  ).length

  const getIcon = (type) => {
    if (type === 'Announcement') return <Megaphone size={21} />
    if (type === 'Request') return <MessageSquare size={21} />
    return <Bell size={21} />
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">

        <Link
          to="/student-dashboard"
          className="inline-flex items-center gap-2 text-slate-600 hover:text-blue-600 mb-6"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">

            <div>
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 text-blue-600 p-3 rounded-xl">
                  <Bell size={25} />
                </div>

                <div>
                  <h1 className="text-2xl font-bold text-slate-800">
                    Notifications
                  </h1>

                  <p className="text-sm text-slate-500">
                    Stay updated with your school activities.
                  </p>
                </div>
              </div>
            </div>

            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-xl hover:bg-blue-700"
              >
                <CheckCheck size={18} />
                Mark all as read
              </button>
            )}
          </div>

          <div className="mb-6 bg-blue-50 rounded-xl p-4">
            <p className="text-blue-800 font-medium">
              You have {unreadCount} unread notification(s).
            </p>
          </div>

          {error && (
            <p className="text-red-600 bg-red-50 p-3 rounded-lg mb-4">
              {error}
            </p>
          )}

          {loading ? (
            <p className="text-center py-10 text-slate-500">
              Loading notifications...
            </p>
          ) : notifications.length === 0 ? (
            <div className="text-center py-16">
              <Bell size={45} className="mx-auto text-slate-300 mb-4" />

              <h2 className="text-lg font-semibold text-slate-700">
                No notifications yet
              </h2>

              <p className="text-slate-500 mt-2">
                New announcements and service request updates will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {notifications.map((notification) => (
                <div
                  key={notification._id}
                  className={`border rounded-xl p-4 flex gap-4 ${
                    notification.isRead
                      ? 'bg-white border-slate-200'
                      : 'bg-blue-50 border-blue-200'
                  }`}
                >
                  <div className="bg-white text-blue-600 p-3 rounded-xl h-fit">
                    {getIcon(notification.type)}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-semibold text-slate-800">
                        {notification.title}
                      </h3>

                      {!notification.isRead && (
                        <span className="text-xs bg-blue-600 text-white px-2 py-1 rounded-full">
                          New
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-slate-600 mt-2">
                      {notification.message}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
                      <span className="flex items-center gap-1 text-xs text-slate-400">
                        <Clock size={14} />
                        {new Date(notification.createdAt).toLocaleString()}
                      </span>

                      <div className="flex items-center gap-4">
                        {notification.link && (
                          <Link
                            to={notification.link}
                            className="text-sm text-blue-600 hover:underline"
                          >
                            View
                          </Link>
                        )}

                        {!notification.isRead && (
                          <button
                            onClick={() => markAsRead(notification._id)}
                            className="text-sm font-medium text-slate-600 hover:text-blue-600"
                          >
                            Mark as read
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
  )
}

export default Notifications
