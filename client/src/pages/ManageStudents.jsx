
import { useState, useEffect } from 'react'
import {
  GraduationCap,
  LayoutDashboard,
  Users,
  Plus,
  Search,
  Bell,
  LogOut,
  Settings,
  Eye,
  Pencil,
  Trash2,
  Filter,
  X,
  CheckCircle,
} from 'lucide-react'

import { Link, useNavigate } from 'react-router-dom'
import { logoutUser } from '../services/authStorage'

function ManageStudents() {
  const navigate = useNavigate()

  const [search, setSearch] = useState('')
  const [students, setStudents] = useState([])
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Get students from MongoDB
  const fetchStudents = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await fetch('http://localhost:5000/api/students')
      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Failed to load students.')
      }

      setStudents(result.students || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStudents()

    const savedMessage = sessionStorage.getItem('studentMessage')

    if (savedMessage) {
      setMessage(savedMessage)
      sessionStorage.removeItem('studentMessage')

      setTimeout(() => setMessage(''), 4000)
    }
  }, [])

  // Logout
  function handleLogout() {
    logoutUser()

    sessionStorage.setItem(
      'logoutMessage',
      'You have logged out successfully!'
    )

    navigate('/login')
  }

  // Search students
  const filteredStudents = students.filter((student) =>
    `${student.name || ''} ${student.email || ''} ${student.course || ''}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  // Delete student from MongoDB
  const deleteStudentRecord = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this student?'
    )

    if (!confirmDelete) return

    try {
      const response = await fetch(
        `http://localhost:5000/api/students/${id}`,
        {
          method: 'DELETE',
        }
      )

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Failed to delete student.')
      }

      setStudents((previousStudents) =>
        previousStudents.filter(
          (student) => student._id !== id && student.id !== id
        )
      )

      setMessage('Student deleted successfully!')
      setTimeout(() => setMessage(''), 4000)
    } catch (err) {
      setError(err.message)
    }
  }

  const totalStudents = students.length

  return (
    <div className="min-h-screen bg-slate-100 flex">

      {/* Sidebar */}
      <aside className="hidden md:flex w-64 bg-slate-900 text-white flex-col p-6 shrink-0">

        <div className="flex items-center gap-3 mb-12">
          <GraduationCap size={34} className="text-blue-400" />
          <h1 className="text-xl font-bold">EduManage</h1>
        </div>

        <nav className="space-y-3 flex-1">

          <Link
            to="/dashboard"
            className="flex items-center gap-3 p-3 rounded-lg text-slate-300 hover:bg-slate-800"
          >
            <LayoutDashboard size={20} />
            Dashboard
          </Link>

          <Link
            to="/students"
            className="flex items-center gap-3 p-3 rounded-lg bg-blue-600 text-white"
          >
            <Users size={20} />
            Manage Students
          </Link>

          <Link
            to="/students/add"
            className="flex items-center gap-3 p-3 rounded-lg text-slate-300 hover:bg-slate-800"
          >
            <Plus size={20} />
            Add Student
          </Link>

          <Link
            to="/profile"
            className="flex items-center gap-3 p-3 rounded-lg text-slate-300 hover:bg-slate-800"
          >
            <Settings size={20} />
            My Profile
          </Link>

        </nav>

        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-3 p-3 rounded-lg text-red-400 hover:bg-slate-800 w-full"
        >
          <LogOut size={20} />
          Logout
        </button>

      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">

        {/* Top Navigation */}
        <header className="bg-white border-b border-slate-200 px-5 md:px-8 py-5 flex items-center justify-between">

          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Manage Students
            </h2>

            <p className="text-sm text-slate-500">
              View and manage student records
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              className="text-slate-500 hover:text-blue-600"
              aria-label="Notifications"
            >
              <Bell size={21} />
            </button>

            <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
              A
            </div>
          </div>

        </header>

        {/* Page Content */}
        <div className="p-5 md:p-8">

          {/* Notifications */}
          {message && (
            <div className="mb-6 p-4 rounded-lg bg-green-50 border border-green-200 text-green-700 font-medium flex items-center gap-3">
              <CheckCircle size={20} />
              {message}
            </div>
          )}

          {error && (
            <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-red-700">
              {error}
              <button
                onClick={fetchStudents}
                className="ml-3 underline font-semibold"
              >
                Try again
              </button>
            </div>
          )}

          {/* Statistics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">

            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">Total Students</p>
                  <h3 className="text-3xl font-bold text-slate-800 mt-2">
                    {totalStudents}
                  </h3>
                </div>

                <div className="bg-blue-100 text-blue-600 p-3 rounded-lg">
                  <Users size={25} />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">Matching Students</p>
                  <h3 className="text-3xl font-bold text-slate-800 mt-2">
                    {filteredStudents.length}
                  </h3>
                </div>

                <div className="bg-green-100 text-green-600 p-3 rounded-lg">
                  <Search size={25} />
                </div>
              </div>
            </div>

          </div>

          {/* Student Table */}
          <section className="bg-white rounded-xl shadow-sm border border-slate-200">

            <div className="p-5 md:p-6 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">

              <div>
                <h3 className="text-lg font-bold text-slate-800">
                  All Students
                </h3>

                <p className="text-sm text-slate-500 mt-1">
                  Manage your registered students
                </p>
              </div>

              <Link
                to="/students/add"
                className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-medium transition"
              >
                <Plus size={19} />
                Add Student
              </Link>

            </div>

            {/* Search */}
            <div className="p-5 md:p-6 flex flex-col sm:flex-row gap-3">

              <div className="relative flex-1">
                <Search
                  size={19}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search by name, email or course..."
                  className="w-full border border-slate-300 rounded-lg pl-10 pr-10 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />

                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    aria-label="Clear search"
                  >
                    <X size={18} />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2 border border-slate-300 rounded-lg px-4 py-3 text-slate-500">
                <Filter size={18} />
                <span className="text-sm">All Students</span>
              </div>

            </div>

            {/* Students Table */}
            <div className="overflow-x-auto">

              <table className="w-full text-left min-w-[750px]">

                <thead className="bg-slate-50 text-slate-500 text-sm">
                  <tr>
                    <th className="px-6 py-4 font-semibold">Student</th>
                    <th className="px-6 py-4 font-semibold">Phone</th>
                    <th className="px-6 py-4 font-semibold">Course</th>
                    <th className="px-6 py-4 font-semibold">Level</th>
                    <th className="px-6 py-4 font-semibold">Registration Date</th>
                    <th className="px-6 py-4 font-semibold">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">

                  {loading ? (
                    <tr>
                      <td colSpan="6" className="text-center py-12 text-slate-500">
                        Loading students...
                      </td>
                    </tr>
                  ) : (
                    filteredStudents.map((student) => {
                      const studentId = student._id || student.id

                      return (
                        <tr key={studentId} className="hover:bg-slate-50 transition">

                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold shrink-0">
                                {(student.name || '?').charAt(0).toUpperCase()}
                              </div>

                              <div>
                                <p className="font-semibold text-slate-800">
                                  {student.name || 'Unnamed Student'}
                                </p>

                                <p className="text-sm text-slate-500">
                                  {student.email}
                                </p>
                              </div>
                            </div>
                          </td>

                          <td className="px-6 py-4 text-sm text-slate-600">
                            {student.phone || 'Not provided'}
                          </td>

                          <td className="px-6 py-4 text-sm text-slate-600">
                            {student.course || 'Not provided'}
                          </td>

                          <td className="px-6 py-4">
                            <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
                              {student.level || 'Not provided'}
                            </span>
                          </td>

                          <td className="px-6 py-4 text-sm text-slate-600">
                            {student.registrationDate
                              ? new Date(student.registrationDate).toLocaleDateString()
                              : 'Not provided'}
                          </td>

                          <td className="px-6 py-4">
                            <div className="flex items-center gap-4">

                              <Link
                                to={`/students/${studentId}`}
                                title="View student"
                                className="text-slate-500 hover:text-blue-600"
                              >
                                <Eye size={19} />
                              </Link>

                              <Link
                                to={`/students/edit/${studentId}`}
                                title="Edit student"
                                className="text-slate-500 hover:text-green-600"
                              >
                                <Pencil size={19} />
                              </Link>

                              <button
                                type="button"
                                onClick={() => deleteStudentRecord(studentId)}
                                title="Delete student"
                                className="text-slate-500 hover:text-red-600"
                              >
                                <Trash2 size={19} />
                              </button>

                            </div>
                          </td>

                        </tr>
                      )
                    })
                  )}

                  {!loading && filteredStudents.length === 0 && (
                    <tr>
                      <td colSpan="6" className="text-center py-12 text-slate-500">
                        No students found.
                      </td>
                    </tr>
                  )}

                </tbody>

              </table>

            </div>

            {/* Footer */}
            <div className="p-5 border-t border-slate-200 text-sm text-slate-500">
              Showing {filteredStudents.length} of {totalStudents} students
            </div>

          </section>

        </div>

      </main>

    </div>
  )
}

export default ManageStudents
