
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  GraduationCap,
  ArrowLeft,
  Send,
  ClipboardList,
  CalendarDays,
  MessageSquare,
  CheckCircle,
  Clock,
  AlertCircle,
} from 'lucide-react'

function ServiceRequests() {
  const [requests, setRequests] = useState([])
  const [formData, setFormData] = useState({
    title: '',
    category: 'Academic',
    message: '',
  })
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const token = localStorage.getItem('studentToken')

  const fetchRequests = async () => {
    try {
      const response = await fetch(
        'http://localhost:5000/api/requests/my-requests',
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setSubmitting(true)

    try {
      const response = await fetch('http://localhost:5000/api/requests', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Request submission failed')
      }

      setSuccess('Your request has been submitted successfully!')
      setFormData({
        title: '',
        category: 'Academic',
        message: '',
      })

      await fetchRequests()
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  const getStatusStyle = (status) => {
    if (status === 'Resolved') {
      return 'bg-green-100 text-green-700'
    }

    if (status === 'In Progress') {
      return 'bg-blue-100 text-blue-700'
    }

    return 'bg-yellow-100 text-yellow-700'
  }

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

      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-100 p-3 text-blue-700">
              <ClipboardList size={26} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-800 md:text-3xl">
                Service Requests
              </h1>
              <p className="text-sm text-slate-500">
                Submit complaints and requests to your school administration.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Request Form */}
          <section className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-xl font-bold text-slate-800">
              Submit a Request
            </h2>

            {success && (
              <div className="mb-5 rounded-lg bg-green-50 p-3 text-sm text-green-700">
                {success}
              </div>
            )}

            {error && (
              <div className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Request Title
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter request title"
                  required
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Category
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-600"
                >
                  <option value="Academic">Academic</option>
                  <option value="Technical Support">Technical Support</option>
                  <option value="Finance">Finance</option>
                  <option value="Accommodation">Accommodation</option>
                  <option value="Complaint">Complaint</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Describe Your Request
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Explain your request or complaint..."
                  rows="5"
                  required
                  className="w-full resize-none rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-700 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:opacity-60"
              >
                <Send size={18} />
                {submitting ? 'Submitting...' : 'Submit Request'}
              </button>
            </form>
          </section>

          {/* Request History */}
          <section>
            <h2 className="mb-5 text-xl font-bold text-slate-800">
              My Submitted Requests
            </h2>

            {loading ? (
              <p className="py-10 text-center text-slate-500">
                Loading your requests...
              </p>
            ) : requests.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
                <ClipboardList size={40} className="mx-auto mb-4 text-slate-300" />
                <h3 className="font-bold text-slate-700">
                  No requests submitted
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  Your submitted requests will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {requests.map((request) => (
                  <article
                    key={request._id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <h3 className="font-bold text-slate-800">
                        {request.title}
                      </h3>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(request.status)}`}
                      >
                        {request.status}
                      </span>
                    </div>

                    <p className="mt-2 text-xs font-semibold text-blue-700">
                      {request.category}
                    </p>

                    <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-600">
                      {request.message}
                    </p>

                    <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
                      <CalendarDays size={15} />
                      {new Date(request.createdAt).toLocaleDateString()}
                    </div>

                    {request.adminReply && (
                      <div className="mt-5 rounded-xl bg-blue-50 p-4">
                        <p className="mb-2 flex items-center gap-2 text-sm font-bold text-blue-800">
                          <MessageSquare size={16} />
                          Admin Response
                        </p>

                        <p className="text-sm leading-6 text-slate-700">
                          {request.adminReply}
                        </p>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  )
}

export default ServiceRequests
