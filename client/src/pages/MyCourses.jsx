
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  GraduationCap,
  BookOpen,
  ArrowLeft,
  User,
  CheckCircle,
  Clock,
  AlertCircle,
  Loader2,
  XCircle,
} from 'lucide-react'

import { getCurrentUser } from '../services/authStorage'

function MyCourses() {
  const user = getCurrentUser()

  const [courses, setCourses] = useState([])
  const [enrollments, setEnrollments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [processingId, setProcessingId] = useState('')

  const department = user?.course || 'No department assigned yet'

  const token = localStorage.getItem('studentToken')

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true)
        setError('')

        const headers = {
          Authorization: `Bearer ${token}`,
        }

        const [courseResponse, enrollmentResponse] = await Promise.all([
          fetch('http://localhost:5000/api/courses', { headers }),
          fetch('http://localhost:5000/api/enrollments/my-enrollments', {
            headers,
          }),
        ])

        const courseResult = await courseResponse.json()
        const enrollmentResult = await enrollmentResponse.json()

        if (!courseResponse.ok) {
          throw new Error(courseResult.message || 'Unable to load courses.')
        }

        if (!enrollmentResponse.ok) {
          throw new Error(
            enrollmentResult.message || 'Unable to load your enrollments.'
          )
        }

        setCourses(
          (courseResult.courses || []).filter(
            (course) => course.isActive !== false
          )
        )

        setEnrollments(enrollmentResult.enrollments || [])
      } catch (error) {
        setError(error.message || 'Something went wrong.')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [token])

  const isEnrolled = (courseId) => {
    return enrollments.some(
      (enrollment) =>
        enrollment.course?._id === courseId &&
        enrollment.status === 'Enrolled'
    )
  }

  const getEnrollment = (courseId) => {
    return enrollments.find(
      (enrollment) =>
        enrollment.course?._id === courseId &&
        enrollment.status === 'Enrolled'
    )
  }

  const handleEnroll = async (courseId) => {
    try {
      setProcessingId(courseId)
      setError('')
      setMessage('')

      const response = await fetch(
        'http://localhost:5000/api/enrollments',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ courseId }),
        }
      )

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Enrollment failed.')
      }

      setEnrollments((previous) => [
        {
          ...result.enrollment,
          course: courses.find((course) => course._id === courseId),
        },
        ...previous,
      ])

      setMessage(result.message || 'Successfully enrolled in this course.')
    } catch (error) {
      setError(error.message || 'Unable to enroll in this course.')
    } finally {
      setProcessingId('')
    }
  }

  const handleCancel = async (enrollmentId) => {
    const confirmed = window.confirm(
      'Are you sure you want to cancel this enrollment?'
    )

    if (!confirmed) return

    try {
      setProcessingId(enrollmentId)
      setError('')
      setMessage('')

      const response = await fetch(
        `http://localhost:5000/api/enrollments/${enrollmentId}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.message || 'Unable to cancel enrollment.')
      }

      setEnrollments((previous) =>
        previous.filter((item) => item._id !== enrollmentId)
      )

      setMessage(result.message || 'Enrollment cancelled successfully.')
    } catch (error) {
      setError(error.message || 'Something went wrong.')
    } finally {
      setProcessingId('')
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Navigation */}
      <nav className="bg-white border-b px-6 md:px-12 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <GraduationCap size={30} className="text-blue-700" />
          <h1 className="text-xl font-bold text-slate-800">
            EduManage
          </h1>
        </div>

        <Link
          to="/student-dashboard"
          className="flex items-center gap-2 text-blue-700 font-medium"
        >
          <ArrowLeft size={18} />
          Dashboard
        </Link>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-10">

        {/* Page Heading */}
        <div className="mb-8">
          <p className="text-blue-700 font-semibold">
            STUDENT PORTAL
          </p>

          <h2 className="text-3xl font-bold text-slate-800 mt-2">
            My Courses
          </h2>

          <p className="text-slate-500 mt-2">
            Explore available courses and manage your enrollments.
          </p>
        </div>

        {/* Student Department */}
        <div className="bg-white rounded-2xl shadow-sm border p-6 mb-8">
          <div className="flex items-center gap-4">
            <div className="bg-blue-100 text-blue-700 p-4 rounded-xl">
              <BookOpen size={28} />
            </div>

            <div>
              <p className="text-sm text-slate-500">
                Your Course / Department
              </p>

              <h3 className="text-xl font-bold text-slate-800">
                {department}
              </h3>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2 text-green-700">
            <CheckCircle size={18} />
            <span className="text-sm font-medium">
              Student information retrieved from your profile.
            </span>
          </div>
        </div>

        {/* Enrollment Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          <div className="bg-white border rounded-2xl p-5">
            <p className="text-sm text-slate-500">Available Courses</p>
            <h3 className="text-3xl font-bold text-slate-800 mt-2">
              {courses.length}
            </h3>
          </div>

          <div className="bg-white border rounded-2xl p-5">
            <p className="text-sm text-slate-500">My Enrollments</p>
            <h3 className="text-3xl font-bold text-blue-700 mt-2">
              {enrollments.filter((item) => item.status === 'Enrolled').length}
            </h3>
          </div>

          <div className="bg-white border rounded-2xl p-5">
            <p className="text-sm text-slate-500">Completed Courses</p>
            <h3 className="text-3xl font-bold text-green-700 mt-2">
              {enrollments.filter((item) => item.status === 'Completed').length}
            </h3>
          </div>
        </div>

        {/* Messages */}
        {message && (
          <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl mb-6 flex items-center gap-3">
            <CheckCircle size={20} />
            {message}
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl mb-6 flex items-center gap-3">
            <AlertCircle size={20} />
            {error}
          </div>
        )}

        {/* Available Courses */}
        <div className="mb-6">
          <h3 className="text-2xl font-bold text-slate-800">
            Available Courses
          </h3>

          <p className="text-slate-500 mt-1">
            Select a course to enroll.
          </p>
        </div>

        {loading && (
          <div className="bg-white rounded-2xl p-8 text-center text-slate-500">
            <Loader2 className="animate-spin mx-auto mb-3" size={28} />
            Loading courses and enrollments...
          </div>
        )}

        {!loading && !error && courses.length === 0 && (
          <div className="bg-white rounded-2xl border p-10 text-center">
            <BookOpen
              size={45}
              className="mx-auto text-slate-300 mb-4"
            />

            <h3 className="text-lg font-bold text-slate-700">
              No Courses Available
            </h3>

            <p className="text-slate-500 mt-2">
              There are currently no active courses published by the administrator.
            </p>
          </div>
        )}

        {!loading && !error && courses.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => {
              const enrolled = isEnrolled(course._id)
              const enrollment = getEnrollment(course._id)

              return (
                <div
                  key={course._id}
                  className="bg-white border rounded-2xl p-6 shadow-sm hover:shadow-md transition"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="bg-blue-100 text-blue-700 p-3 rounded-xl">
                      <BookOpen size={24} />
                    </div>

                    <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
                      Active
                    </span>
                  </div>

                  <p className="text-sm font-bold text-blue-700">
                    {course.courseCode}
                  </p>

                  <h4 className="text-xl font-bold text-slate-800 mt-2">
                    {course.title}
                  </h4>

                  <p className="text-sm text-slate-500 mt-2">
                    {course.department}
                  </p>

                  <p className="text-sm text-slate-600 mt-4 leading-relaxed">
                    {course.description}
                  </p>

                  <div className="border-t mt-5 pt-4 space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Academic Level</span>
                      <span className="font-semibold text-slate-700">
                        {course.level} Level
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-slate-500">Semester</span>
                      <span className="font-semibold text-slate-700">
                        {course.semester} Semester
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-slate-500">Credit Units</span>
                      <span className="font-semibold text-slate-700">
                        {course.creditUnits}
                      </span>
                    </div>

                    <div className="flex justify-between gap-3">
                      <span className="text-slate-500">Instructor</span>
                      <span className="font-semibold text-slate-700 text-right">
                        {course.instructor}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6">
                    {enrolled ? (
                      <div className="space-y-3">
                        <div className="w-full bg-green-50 border border-green-200 text-green-700 py-3 rounded-xl flex items-center justify-center gap-2 font-semibold">
                          <CheckCircle size={18} />
                          Already Enrolled
                        </div>

                        <button
                          onClick={() => handleCancel(enrollment._id)}
                          disabled={processingId === enrollment._id}
                          className="w-full border border-red-200 text-red-600 hover:bg-red-50 py-3 rounded-xl font-semibold transition disabled:opacity-50"
                        >
                          {processingId === enrollment._id
                            ? 'Cancelling...'
                            : 'Cancel Enrollment'}
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleEnroll(course._id)}
                        disabled={processingId === course._id}
                        className="w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-xl font-semibold transition flex items-center justify-center gap-2 disabled:opacity-50"
                      >
                        {processingId === course._id ? (
                          <>
                            <Loader2 size={18} className="animate-spin" />
                            Enrolling...
                          </>
                        ) : (
                          <>
                            <CheckCircle size={18} />
                            Enroll Now
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-blue-700 text-sm font-medium">
                    <Clock size={16} />
                    Course information
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* Profile Link */}
        <div className="bg-white rounded-2xl border p-6 mt-10">
          <Link
            to="/profile"
            className="inline-flex items-center gap-2 text-blue-700 font-semibold hover:underline"
          >
            <User size={18} />
            View My Profile
          </Link>
        </div>

      </main>
    </div>
  )
}

export default MyCourses
