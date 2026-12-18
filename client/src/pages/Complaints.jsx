
import { Link } from 'react-router-dom'
import { MessageSquareWarning, ArrowRight } from 'lucide-react'

function Complaints() {
  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-4xl mx-auto">

        <Link
          to="/student-dashboard"
          className="text-blue-600 hover:underline"
        >
          Back to Dashboard
        </Link>

        <div className="mt-8 bg-white rounded-2xl shadow-sm p-8">
          <div className="flex items-center gap-3 mb-4">
            <MessageSquareWarning size={30} className="text-orange-500" />
            <h1 className="text-2xl font-bold text-slate-800">
              Student Complaints
            </h1>
          </div>

          <p className="text-slate-600 mb-6">
            Report problems or concerns about school services,
            facilities, staff, or academic activities.
          </p>

          <Link
            to="/requests"
            className="inline-flex items-center gap-2 bg-orange-500 text-white px-6 py-3 rounded-xl hover:bg-orange-600"
          >
            Submit a Complaint
            <ArrowRight size={18} />
          </Link>

        </div>
      </div>
    </div>
  )
}

export default Complaints
