
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  GraduationCap,
  Users,
  BookOpen,
  ArrowLeft,
  Search,
  ClipboardList,
  CheckCircle,
  Clock,
  AlertCircle,
  Loader2,
} from 'lucide-react'

function ManageEnrollments() {
  const [enrollments, setEnrollments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [updatingId, setUpdatingId] = useState(null)
  const [message, setMessage] = useState('')

  useEffect(() => {
    async function fetchEnrollments() {
      try {
        setLoading(true)
        setError('')

        const token = localStorage.getItem('studentToken')

        const response = await fetch(
          'http://localhost:5000/api/enrollments',
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        const result = await response.json()

        if (!response.ok) {
          throw new Error(result.message || 'Unable to load enrollments.')
        }

        setEnrollments(result.enrollments || [])
      } catch (error) {
        setError(error.message || 'Something went wrong.')
      } finally {
        setLoading(false)
      }
    }

    fetchEnrollments()
  }, [])

  const updateStatus = async (enrollmentId, newStatus) => {
    try {
      setUpdatingId(enrollmentId)
      setMessage('')
      setError('')

      const token = localStorage.getItem('studentToken')

      const response = await fetch(
        `http://localhost:5000/api/enrollments/${enrollmentId}/status`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status: newStatus }),
        }
      )

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Unable to update enrollment.')
      }

      setEnrollments((previous) =>
        previous.map((enrollment) =>
          enrollment._id === enrollmentId
            ? { ...enrollment, status: result.enrollment.status }
            : enrollment
        )
      )

      setMessage('Enrollment status updated successfully.')
    } catch (error) {
      setError(error.message || 'Something went wrong.')
    } finally {
      setUpdatingId(null)
    }
  }

  const filteredEnrollments = enrollments.filter((enrollment) => {
    const studentName = enrollment.student?.fullName || ''
    const studentEmail = enrollment.student?.email || ''
    const courseCode = enrollment.course?.courseCode || ''
    const courseTitle = enrollment.course?.title || ''

    const matchesSearch = [
      studentName,
      studentEmail,
      courseCode,
      courseTitle,
    ]
      .join(' ')
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchesStatus =
      statusFilter === 'All' || enrollment.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const totalEnrolled = enrollments.filter(
    (item) => item.status === 'Enrolled'
  ).length

  const totalCompleted = enrollments.filter(
    (item) => item.status === 'Completed'
  ).length

  const totalDropped = enrollments.filter(
    (item) => item.status === 'Dropped'
  ).length

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b px-6 md:px-12 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <GraduationCap size={30} className="text-blue-700" />
          <h1 className="text-xl font-bold text-slate-800">
            EduManage
          </h1>
        </div>

        <Link
          to="/dashboard"
          className="flex items-center gap-2 text-blue-700 font-medium"
        >
          <ArrowLeft size={18} />
          Admin Dashboard
        </Link>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-10">
        <div className="mb-8">
          <p className="text-blue-700 font-semibold">
            ADMINISTRATION
          </p>

          <h2 className="text-3xl font-bold text-slate-800 mt-2">
            Manage Enrollments
          </h2>

          <p className="text-slate-500 mt-2">
            Monitor student course registrations and enrollment records.
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <div className="bg-white border rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Total Enrollments</p>
                <h3 className="text-3xl font-bold text-slate-800 mt-2">
                  {enrollments.length}
                </h3>
              </div>
              <ClipboardList size={30} className="text-blue-700" />
            </div>
          </div>

          <div className="bg-white border rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Currently Enrolled</p>
                <h3 className="text-3xl font-bold text-green-700 mt-2">
                  {totalEnrolled}
                </h3>
              </div>
              <Users size={30} className="text-green-700" />
            </div>
          </div>

          <div className="bg-white border rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Completed</p>
                <h3 className="text-3xl font-bold text-blue-700 mt-2">
                  {totalCompleted}
                </h3>
              </div>
              <CheckCircle size={30} className="text-blue-700" />
            </div>
          </div>

          <div className="bg-white border rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Dropped</p>
                <h3 className="text-3xl font-bold text-red-600 mt-2">
                  {totalDropped}
                </h3>
              </div>
              <Clock size={30} className="text-red-600" />
            </div>
          </div>
        </div>

        {/* Enrollment Table */}
        <div className="bg-white border rounded-2xl shadow-sm overflow-hidden">
          <div className="p-6 border-b">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-slate-800">
                  Student Enrollment Records
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  All student course registrations.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative">
                  <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    type="text"
                    placeholder="Search student or course..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="border rounded-xl pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 w-full"
                  />
                </div>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="All">All Statuses</option>
                  <option value="Enrolled">Enrolled</option>
                  <option value="Completed">Completed</option>
                  <option value="Dropped">Dropped</option>
                </select>
              </div>
            </div>
          </div>

          {message && (
            <div className="mx-6 mt-5 bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl">
              {message}
            </div>
          )}

          {loading && (
            <div className="p-12 text-center text-slate-500">
              <Loader2 size={30} className="animate-spin mx-auto mb-3" />
              Loading enrollment records...
            </div>
          )}

          {error && (
            <div className="m-6 bg-red-50 border border-red-200 text-red-700 p-5 rounded-xl flex items-center gap-3">
              <AlertCircle size={22} />
              {error}
            </div>
          )}

          {!loading && !error && filteredEnrollments.length === 0 && (
            <div className="p-12 text-center">
              <BookOpen size={45} className="mx-auto text-slate-300 mb-4" />

              <h3 className="text-lg font-bold text-slate-700">
                No Enrollments Found
              </h3>

              <p className="text-slate-500 mt-2">
                No enrollment records match your search.
              </p>
            </div>
          )}

          {!loading && !error && filteredEnrollments.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-slate-500 text-sm">
                  <tr>
                    <th className="px-6 py-4">Student</th>
                    <th className="px-6 py-4">Course</th>
                    <th className="px-6 py-4">Department</th>
                    <th className="px-6 py-4">Level</th>
                    <th className="px-6 py-4">Enrollment Date</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y">
                  {filteredEnrollments.map((enrollment) => (
                    <tr
                      key={enrollment._id}
                      className="hover:bg-slate-50 transition"
                    >
                      <td className="px-6 py-5">
                        <p className="font-semibold text-slate-800">
                          {enrollment.student?.fullName || 'Unknown Student'}
                        </p>
                        <p className="text-sm text-slate-500">
                          {enrollment.student?.email || 'No email'}
                        </p>
                      </td>

                      <td className="px-6 py-5">
                        <p className="font-semibold text-blue-700">
                          {enrollment.course?.courseCode || 'N/A'}
                        </p>
                        <p className="text-sm text-slate-600">
                          {enrollment.course?.title || 'Course unavailable'}
                        </p>
                      </td>

                      <td className="px-6 py-5 text-sm text-slate-600">
                        {enrollment.course?.department || 'N/A'}
                      </td>

                      <td className="px-6 py-5 text-sm text-slate-600">
                        {enrollment.course?.level || 'N/A'} Level
                      </td>

                      <td className="px-6 py-5 text-sm text-slate-600">
                        {enrollment.enrollmentDate
                          ? new Date(enrollment.enrollmentDate).toLocaleDateString()
                          : 'N/A'}
                      </td>

                      <td className="px-6 py-5">
                        <select
                          value={enrollment.status}
                          disabled={updatingId === enrollment._id}
                          onChange={(e) =>
                            updateStatus(enrollment._id, e.target.value)
                          }
                          className={`px-3 py-2 rounded-xl text-xs font-semibold border outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 ${
                            enrollment.status === 'Enrolled'
                              ? 'bg-green-100 text-green-700 border-green-200'
                              : enrollment.status === 'Completed'
                                ? 'bg-blue-100 text-blue-700 border-blue-200'
                                : 'bg-red-100 text-red-700 border-red-200'
                          }`}
                        >
                          <option value="Enrolled">Enrolled</option>
                          <option value="Completed">Completed</option>
                          <option value="Dropped">Dropped</option>
                        </select>

                        {updatingId === enrollment._id && (
                          <Loader2
                            size={14}
                            className="inline-block ml-2 animate-spin"
                          />
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {!loading && !error && filteredEnrollments.length > 0 && (
            <div className="p-5 border-t text-sm text-slate-500">
              Showing {filteredEnrollments.length} of {enrollments.length} enrollment records.
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default ManageEnrollments
