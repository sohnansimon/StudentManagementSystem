
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  GraduationCap,
  Bell,
  ArrowLeft,
  Plus,
  CalendarDays,
  Trash2,
} from 'lucide-react'

function ManageAnnouncements() {
  const [announcements, setAnnouncements] = useState([])
  const [title, setTitle] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const token = localStorage.getItem('studentToken')

  const fetchAnnouncements = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/announcements', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await response.json()

      if (response.ok) {
        setAnnouncements(data.announcements || [])
      }
    } catch {
      setError('Unable to load announcements.')
    }
  }

  useEffect(() => {
    fetchAnnouncements()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    try {
      const response = await fetch('http://localhost:5000/api/announcements', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, message }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.message || 'Failed to publish announcement.')
        return
      }

      setSuccess('Announcement published successfully!')
      setTitle('')
      setMessage('')
      fetchAnnouncements()
    } catch {
      setError('Unable to connect to the server.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b px-6 md:px-12 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <GraduationCap size={30} className="text-blue-700" />
          <h1 className="text-xl font-bold text-slate-800">EduManage</h1>
        </div>

        <Link to="/dashboard" className="flex items-center gap-2 text-blue-700 font-medium">
          <ArrowLeft size={18} />
          Dashboard
        </Link>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-10">
        <div className="mb-8">
          <p className="text-blue-700 font-semibold">ADMIN PORTAL</p>
          <h2 className="text-3xl font-bold text-slate-800 mt-2">
            Manage Announcements
          </h2>
          <p className="text-slate-500 mt-2">
            Publish important information for all students.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <form onSubmit={handleSubmit} className="bg-white border rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-blue-100 text-blue-700 p-3 rounded-xl">
                <Plus size={22} />
              </div>
              <h3 className="text-xl font-bold text-slate-800">
                Create Announcement
              </h3>
            </div>

            {error && (
              <p className="bg-red-50 text-red-700 p-3 rounded-lg mb-4">{error}</p>
            )}

            {success && (
              <p className="bg-green-50 text-green-700 p-3 rounded-lg mb-4">{success}</p>
            )}

            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Announcement Title
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder="Enter announcement title"
              className="w-full border rounded-lg px-4 py-3 mb-5 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Announcement Message
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              rows="6"
              placeholder="Write your announcement..."
              className="w-full border rounded-lg px-4 py-3 mb-5 outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-700 hover:bg-blue-800 disabled:opacity-60 text-white font-semibold py-3 rounded-lg"
            >
              {loading ? 'Publishing...' : 'Publish Announcement'}
            </button>
          </form>

          <section className="bg-white border rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-orange-100 text-orange-700 p-3 rounded-xl">
                <Bell size={22} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800">
                  Published Announcements
                </h3>
                <p className="text-sm text-slate-500">
                  {announcements.length} announcement(s)
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {announcements.length === 0 ? (
                <p className="text-slate-500 text-center py-10">
                  No announcements published yet.
                </p>
              ) : (
                announcements.map((item) => (
                  <article key={item._id} className="border rounded-xl p-4">
                    <h4 className="font-bold text-slate-800">{item.title}</h4>
                    <p className="text-slate-600 text-sm mt-2 whitespace-pre-wrap">
                      {item.message}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mt-4">
                      <CalendarDays size={14} />
                      {new Date(item.createdAt).toLocaleDateString()}
                    </div>
                  </article>
                ))
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

export default ManageAnnouncements
