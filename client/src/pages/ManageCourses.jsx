
import { useEffect, useState } from 'react'
import {
  BookOpen,
  Plus,
  Search,
  Edit,
  Trash2,
  X,
  GraduationCap,
  RefreshCw,
} from 'lucide-react'

function ManageCourses() {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingCourse, setEditingCourse] = useState(null)

  const [formData, setFormData] = useState({
    courseCode: '',
    title: '',
    description: '',
    department: '',
    level: '100',
    semester: 'First',
    creditUnits: '3',
    instructor: '',
  })

  const token = localStorage.getItem('studentToken')

  const fetchCourses = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await fetch(
        'http://localhost:5000/api/courses',
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to load courses')
      }

      setCourses(data.courses || [])
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCourses()
  }, [])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const openAddForm = () => {
    setEditingCourse(null)

    setFormData({
      courseCode: '',
      title: '',
      description: '',
      department: '',
      level: '100',
      semester: 'First',
      creditUnits: '3',
      instructor: '',
    })

    setError('')
    setSuccess('')
    setShowForm(true)
  }

  const openEditForm = (course) => {
    setEditingCourse(course)

    setFormData({
      courseCode: course.courseCode,
      title: course.title,
      description: course.description,
      department: course.department,
      level: course.level,
      semester: course.semester,
      creditUnits: String(course.creditUnits),
      instructor: course.instructor,
    })

    setError('')
    setSuccess('')
    setShowForm(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      setError('')
      setSuccess('')

      const isEditing = Boolean(editingCourse)

      const response = await fetch(
        isEditing
          ? `http://localhost:5000/api/courses/${editingCourse._id}`
          : 'http://localhost:5000/api/courses',
        {
          method: isEditing ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            ...formData,
            creditUnits: Number(formData.creditUnits),
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Could not save course')
      }

      setSuccess(
        isEditing
          ? 'Course updated successfully!'
          : 'Course created successfully!'
      )

      setShowForm(false)
      setEditingCourse(null)

      await fetchCourses()
    } catch (error) {
      setError(error.message)
    }
  }

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this course?'
    )

    if (!confirmed) return

    try {
      setError('')
      setSuccess('')

      const response = await fetch(
        `http://localhost:5000/api/courses/${id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Could not delete course')
      }

      setSuccess('Course deleted successfully!')
      await fetchCourses()
    } catch (error) {
      setError(error.message)
    }
  }

  const filteredCourses = courses.filter((course) => {
    const searchText = search.toLowerCase()

    return (
      course.title.toLowerCase().includes(searchText) ||
      course.courseCode.toLowerCase().includes(searchText) ||
      course.department.toLowerCase().includes(searchText)
    )
  })

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 text-blue-600 p-3 rounded-xl">
                <BookOpen size={26} />
              </div>

              <div>
                <h1 className="text-2xl font-bold text-slate-800">
                  Manage Courses
                </h1>

                <p className="text-sm text-slate-500 mt-1">
                  Create, update and manage school courses.
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={openAddForm}
            className="flex items-center justify-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700"
          >
            <Plus size={19} />
            Add New Course
          </button>
        </div>

        {/* Messages */}
        {error && (
          <div className="bg-red-50 text-red-700 border border-red-200 p-4 rounded-xl mb-5">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-50 text-green-700 border border-green-200 p-4 rounded-xl mb-5">
            {success}
          </div>
        )}

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-7">
          <div className="bg-white border border-slate-200 rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Total Courses</p>
                <h2 className="text-3xl font-bold text-slate-800 mt-2">
                  {courses.length}
                </h2>
              </div>

              <div className="bg-blue-100 text-blue-600 p-3 rounded-xl">
                <BookOpen size={25} />
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Departments</p>
                <h2 className="text-3xl font-bold text-slate-800 mt-2">
                  {new Set(courses.map((course) => course.department)).size}
                </h2>
              </div>

              <div className="bg-purple-100 text-purple-600 p-3 rounded-xl">
                <GraduationCap size={25} />
              </div>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by course title, code or department..."
                className="w-full border border-slate-200 rounded-xl pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              onClick={fetchCourses}
              className="flex items-center justify-center gap-2 border border-slate-200 px-4 py-3 rounded-xl hover:bg-slate-50"
            >
              <RefreshCw size={17} />
              Refresh
            </button>
          </div>
        </div>

        {/* Course List */}
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">

          <div className="p-5 border-b border-slate-100">
            <h2 className="font-bold text-slate-800">
              All Courses ({filteredCourses.length})
            </h2>
          </div>

          {loading ? (
            <p className="text-center py-12 text-slate-500">
              Loading courses...
            </p>
          ) : filteredCourses.length === 0 ? (
            <div className="text-center py-16">
              <BookOpen
                size={45}
                className="mx-auto text-slate-300 mb-4"
              />

              <h3 className="font-semibold text-slate-700">
                No courses found
              </h3>

              <p className="text-sm text-slate-500 mt-2">
                Add a new course to get started.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-slate-500 text-sm">
                  <tr>
                    <th className="p-4">Course</th>
                    <th className="p-4">Department</th>
                    <th className="p-4">Level</th>
                    <th className="p-4">Semester</th>
                    <th className="p-4">Units</th>
                    <th className="p-4">Instructor</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredCourses.map((course) => (
                    <tr
                      key={course._id}
                      className="border-t border-slate-100 hover:bg-slate-50"
                    >
                      <td className="p-4 min-w-52">
                        <p className="font-semibold text-slate-800">
                          {course.title}
                        </p>

                        <p className="text-xs text-blue-600 mt-1">
                          {course.courseCode}
                        </p>
                      </td>

                      <td className="p-4 text-sm text-slate-600">
                        {course.department}
                      </td>

                      <td className="p-4 text-sm text-slate-600">
                        {course.level} Level
                      </td>

                      <td className="p-4 text-sm text-slate-600">
                        {course.semester}
                      </td>

                      <td className="p-4 text-sm text-slate-600">
                        {course.creditUnits}
                      </td>

                      <td className="p-4 text-sm text-slate-600">
                        {course.instructor}
                      </td>

                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => openEditForm(course)}
                            title="Edit course"
                            className="p-2 text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100"
                          >
                            <Edit size={17} />
                          </button>

                          <button
                            onClick={() => handleDelete(course._id)}
                            title="Delete course"
                            className="p-2 text-red-600 bg-red-50 rounded-lg hover:bg-red-100"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Add / Edit Course Form */}
        {showForm && (
          <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-2xl w-full max-w-2xl my-8">

              <div className="flex items-center justify-between p-6 border-b border-slate-100">
                <div>
                  <h2 className="text-xl font-bold text-slate-800">
                    {editingCourse ? 'Edit Course' : 'Add New Course'}
                  </h2>

                  <p className="text-sm text-slate-500 mt-1">
                    Enter the course information below.
                  </p>
                </div>

                <button
                  onClick={() => setShowForm(false)}
                  className="p-2 hover:bg-slate-100 rounded-lg"
                >
                  <X size={21} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-4">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Course Code
                    </label>

                    <input
                      name="courseCode"
                      value={formData.courseCode}
                      onChange={handleChange}
                      placeholder="e.g. CSC101"
                      required
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Course Title
                    </label>

                    <input
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      placeholder="Introduction to Computing"
                      required
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Department
                    </label>

                    <input
                      name="department"
                      value={formData.department}
                      onChange={handleChange}
                      placeholder="Computer Science"
                      required
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Instructor
                    </label>

                    <input
                      name="instructor"
                      value={formData.instructor}
                      onChange={handleChange}
                      placeholder="Instructor name"
                      required
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Academic Level
                    </label>

                    <select
                      name="level"
                      value={formData.level}
                      onChange={handleChange}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {['100', '200', '300', '400', '500'].map((level) => (
                        <option key={level} value={level}>
                          {level} Level
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Semester
                    </label>

                    <select
                      name="semester"
                      value={formData.semester}
                      onChange={handleChange}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="First">First Semester</option>
                      <option value="Second">Second Semester</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Credit Units
                    </label>

                    <input
                      type="number"
                      name="creditUnits"
                      value={formData.creditUnits}
                      onChange={handleChange}
                      min="1"
                      max="6"
                      required
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Course Description
                  </label>

                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Describe what this course covers..."
                    required
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="flex flex-col sm:flex-row justify-end gap-3 pt-3">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="px-5 py-3 rounded-xl border border-slate-200 hover:bg-slate-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="px-5 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700"
                  >
                    {editingCourse ? 'Update Course' : 'Create Course'}
                  </button>
                </div>

              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}

export default ManageCourses
