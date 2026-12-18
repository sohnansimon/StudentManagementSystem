
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  GraduationCap,
  Bell,
  ArrowLeft,
  CalendarDays,
  User,
} from 'lucide-react'

function Announcements() {
  const [announcements, setAnnouncements] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        const token = localStorage.getItem('studentToken')

        const response = await fetch(
          'http://localhost:5000/api/announcements',
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Failed to load announcements')
        }

        setAnnouncements(data.announcements || [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchAnnouncements()
  }, [])

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="flex items-center justify-between bg-white px-6 py-4 shadow-sm md:px-12">
        <Link to="/student-dashboard" className="flex items-center gap-2">
          <GraduationCap size={30} className="text-blue-700" />
          <span className="text-xl font-bold text-slate-800">EduManage</span>
        </Link>

        <Link
          to="/student-dashboard"
          className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-blue-700"
        >
          <ArrowLeft size={18} />
          Dashboard
        </Link>
      </nav>

      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="mb-8">
          <div className="mb-3 flex items-center gap-3">
            <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
              <Bell size={26} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-800 md:text-3xl">
                Announcements
              </h1>
              <p className="text-sm text-slate-500">
                Important updates from your school administration.
              </p>
            </div>
          </div>
        </div>

        {loading ? (
          <p className="py-12 text-center text-slate-500">
            Loading announcements...
          </p>
        ) : error ? (
          <div className="rounded-xl bg-red-50 p-5 text-red-600">
            {error}
          </div>
        ) : announcements.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
            <Bell size={40} className="mx-auto mb-4 text-slate-300" />
            <h2 className="text-lg font-bold text-slate-700">
              No announcements yet
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              School announcements will appear here when they are published.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {announcements.map((announcement) => (
              <article
                key={announcement._id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h2 className="text-xl font-bold text-slate-800">
                  {announcement.title}
                </h2>

                <p className="mt-3 whitespace-pre-wrap leading-7 text-slate-600">
                  {announcement.message}
                </p>

                <div className="mt-5 flex flex-wrap gap-5 border-t border-slate-100 pt-4 text-sm text-slate-500">
                  <span className="flex items-center gap-2">
                    <User size={16} />
                    {announcement.postedBy?.fullName || 'EduManage Admin'}
                  </span>

                  <span className="flex items-center gap-2">
                    <CalendarDays size={16} />
                    {new Date(announcement.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default Announcements
