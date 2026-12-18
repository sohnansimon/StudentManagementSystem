
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  GraduationCap,
  Save,
  User,
  Mail,
  Phone,
  BookOpen,
  Calendar,
} from 'lucide-react'

import {
  addStudent,
  getStudents,
  getStudentById,
  updateStudent,
} from '../services/studentStorage'

function StudentForm() {
  const navigate = useNavigate()
  const { id } = useParams()

  const isEditing = Boolean(id)

  const [loading, setLoading] = useState(isEditing)
  const [saving, setSaving] = useState(false)

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    course: '',
    level: '',
    registrationDate: new Date().toISOString().split('T')[0],
  })

  const [error, setError] = useState('')

  // Load student information when editing
  useEffect(() => {
    if (!isEditing) return

    const loadStudent = async () => {
      try {
        const student = await getStudentById(id)

        setFormData({
          fullName: student.name || '',
          email: student.email || '',
          phone: student.phone || '',
          course: student.course || '',
          level: student.level || '',
          registrationDate: student.registrationDate
            ? new Date(student.registrationDate)
                .toISOString()
                .split('T')[0]
            : '',
        })
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    loadStudent()
  }, [id, isEditing])

  // Handle input changes
  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }))
  }

  // Add or update student
  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setSaving(true)

    try {
      const studentData = {
        name: formData.fullName.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim(),
        course: formData.course,
        level: formData.level,
        registrationDate: formData.registrationDate,
      }

      // Check for duplicate email addresses
      const students = await getStudents()

      const emailExists = students.some(
        (student) =>
          student.email?.toLowerCase() === studentData.email &&
          student._id !== id
      )

      if (emailExists) {
        setError('A student with this email address already exists.')
        return
      }

      // Save to MongoDB
      if (isEditing) {
        await updateStudent(id, studentData)

        sessionStorage.setItem(
          'studentMessage',
          'Student record updated successfully!'
        )
      } else {
        await addStudent(studentData)

        sessionStorage.setItem(
          'studentMessage',
          'New student added successfully!'
        )
      }

      navigate('/students')
    } catch (error) {
      setError(error.message)
    } finally {
      setSaving(false)
    }
  }

  const inputClass =
    'w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500'

  // Loading screen
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <p className="text-slate-600 font-semibold">
          Loading student information...
        </p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-5 md:px-8 py-5">
        <div className="max-w-5xl mx-auto flex items-center justify-between">

          <Link to="/students" className="flex items-center gap-3">
            <GraduationCap size={32} className="text-blue-600" />

            <span className="text-xl font-bold text-slate-800">
              EduManage
            </span>
          </Link>

          <Link
            to="/students"
            className="text-sm text-slate-600 hover:text-blue-600"
          >
            Back to Students
          </Link>

        </div>
      </header>

      {/* Form */}
      <main className="max-w-3xl mx-auto px-5 py-10">

        <Link
          to="/students"
          className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 mb-6"
        >
          <ArrowLeft size={18} />
          Back to Manage Students
        </Link>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">

          {/* Form Heading */}
          <div className="bg-blue-600 p-7 text-white">

            <h1 className="text-2xl font-bold">
              {isEditing ? 'Edit Student' : 'Add New Student'}
            </h1>

            <p className="text-blue-100 mt-2">
              {isEditing
                ? 'Update the student information below.'
                : 'Enter the student information below to create a record.'}
            </p>

          </div>

          <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg">
                {error}
              </div>
            )}

            {/* Full Name */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Full Name
              </label>

              <div className="relative">
                <User
                  size={19}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter student's full name"
                  required
                  className={`${inputClass} pl-10`}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="student@example.com"
                  required
                  className={`${inputClass} pl-10`}
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Phone Number
              </label>

              <div className="relative">
                <Phone
                  size={19}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  required
                  className={`${inputClass} pl-10`}
                />
              </div>
            </div>

            {/* Course */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Course
              </label>

              <div className="relative">
                <BookOpen
                  size={19}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <select
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  required
                  className={`${inputClass} pl-10 bg-white`}
                >
                  <option value="">Select course</option>
                  <option value="Computer Science">Computer Science</option>
                  <option value="Software Engineering">Software Engineering</option>
                  <option value="Information Technology">Information Technology</option>
                  <option value="Accounting">Accounting</option>
                  <option value="Business Administration">Business Administration</option>
                  <option value="Mass Communication">Mass Communication</option>
                  <option value="Electrical Engineering">Electrical Engineering</option>
                </select>
              </div>
            </div>

            {/* Academic Level */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Academic Level
              </label>

              <select
                name="level"
                value={formData.level}
                onChange={handleChange}
                required
                className={`${inputClass} bg-white`}
              >
                <option value="">Select level</option>
                <option value="100 Level">100 Level</option>
                <option value="200 Level">200 Level</option>
                <option value="300 Level">300 Level</option>
                <option value="400 Level">400 Level</option>
                <option value="500 Level">500 Level</option>
              </select>
            </div>

            {/* Registration Date */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Registration Date
              </label>

              <div className="relative">
                <Calendar
                  size={19}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="date"
                  name="registrationDate"
                  value={formData.registrationDate}
                  onChange={handleChange}
                  required
                  className={`${inputClass} pl-10`}
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4">

              <button
                type="submit"
                disabled={saving}
                className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold py-3 rounded-lg transition"
              >
                <Save size={19} />

                {saving
                  ? 'Saving...'
                  : isEditing
                    ? 'Save Changes'
                    : 'Add Student'}
              </button>

              <Link
                to="/students"
                className="flex-1 text-center border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold py-3 rounded-lg transition"
              >
                Cancel
              </Link>

            </div>

          </form>
        </div>

      </main>
    </div>
  )
}

export default StudentForm
