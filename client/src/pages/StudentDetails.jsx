
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  GraduationCap,
  LayoutDashboard,
  Users,
  ArrowLeft,
  User,
  Mail,
  Phone,
  BookOpen,
  Calendar,
  BadgeCheck,
  Pencil,
} from 'lucide-react'

import { getStudentById } from '../services/studentStorage'
function StudentDetails() {
  const { id } = useParams()

  const [student, setStudent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadStudent = async () => {
      try {
        const data = await getStudentById(id)
        setStudent(data)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    loadStudent()
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <p className="text-slate-600 font-semibold">Loading student...</p>
      </div>
    )
  }

  if (error || !student) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-5">
        <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
          <h2 className="text-2xl font-bold text-slate-800">
            Student Not Found
          </h2>
          <p className="text-slate-500 mt-2 mb-6">
            {error || "We couldn't find this student record."}
          </p>
          <Link
            to="/students"
            className="bg-blue-600 text-white px-5 py-3 rounded-lg"
          >
            Back to Students
          </Link>
        </div>
      </div>
    )
  }

  const registrationDate = student.registrationDate
    ? new Date(student.registrationDate).toLocaleDateString()
    : 'Not available'

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <aside className="hidden md:flex w-64 bg-slate-900 text-white flex-col p-6">
        <div className="flex items-center gap-3 mb-12">
          <GraduationCap size={34} className="text-blue-400" />
          <h1 className="text-xl font-bold">EduManage</h1>
        </div>

        <nav className="space-y-2">
          <Link
            to="/dashboard"
            className="flex items-center gap-3 p-3 rounded-xl text-slate-300 hover:bg-slate-800"
          >
            <LayoutDashboard size={20} />
            Dashboard
          </Link>

          <Link
            to="/students"
            className="flex items-center gap-3 p-3 rounded-xl bg-blue-600"
          >
            <Users size={20} />
            Manage Students
          </Link>
        </nav>
      </aside>

      <main className="flex-1 min-w-0 p-5 md:p-10">
        <div className="max-w-5xl mx-auto">
          <Link
            to="/students"
            className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 mb-8"
          >
            <ArrowLeft size={18} />
            Back to Students
          </Link>

          <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
            <div>
              <h2 className="text-3xl font-bold text-slate-800">
                Student Details
              </h2>
              <p className="text-slate-500 mt-2">
                View the complete student record.
              </p>
            </div>

            <Link
              to={`/students/edit/${student._id}`}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl"
            >
              <Pencil size={18} />
              Edit Student
            </Link>
          </div>

          <section className="bg-white rounded-2xl shadow-sm p-6 md:p-8 mb-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
              <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center">
                <User size={48} className="text-blue-600" />
              </div>

              <div className="text-center sm:text-left">
                <h3 className="text-2xl font-bold text-slate-800">
                  {student.name}
                </h3>

                <p className="text-slate-500 mt-1">
                  {student._id}
                </p>

                <span className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-2 rounded-full text-sm font-semibold mt-3">
                  <BadgeCheck size={16} />
                  Active Student
                </span>
              </div>
            </div>
          </section>

          <section className="bg-white rounded-2xl shadow-sm p-6 md:p-8 mb-6">
            <h3 className="text-lg font-bold text-slate-800 mb-6">
              Personal Information
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              <div className="flex gap-3">
                <Mail size={21} className="text-blue-600" />
                <div>
                  <p className="text-sm text-slate-500">Email Address</p>
                  <p className="font-semibold text-slate-800">
                    {student.email}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Phone size={21} className="text-blue-600" />
                <div>
                  <p className="text-sm text-slate-500">Phone Number</p>
                  <p className="font-semibold text-slate-800">
                    {student.phone}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Calendar size={21} className="text-blue-600" />
                <div>
                  <p className="text-sm text-slate-500">Registration Date</p>
                  <p className="font-semibold text-slate-800">
                    {registrationDate}
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-white rounded-2xl shadow-sm p-6 md:p-8">
            <h3 className="text-lg font-bold text-slate-800 mb-6">
              Academic Information
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-slate-50 p-5 rounded-xl">
                <BookOpen size={22} className="text-blue-600 mb-3" />
                <p className="text-sm text-slate-500">Course</p>
                <p className="font-bold text-slate-800 mt-1">
                  {student.course}
                </p>
              </div>

              <div className="bg-slate-50 p-5 rounded-xl">
                <GraduationCap size={22} className="text-blue-600 mb-3" />
                <p className="text-sm text-slate-500">Academic Level</p>
                <p className="font-bold text-slate-800 mt-1">
                  {student.level}
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

export default StudentDetails
