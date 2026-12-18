
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  Settings as SettingsIcon,
  Upload,
  Image as ImageIcon,
  CheckCircle,
  AlertCircle,
  X,
} from 'lucide-react'

function Settings() {
  const [logo, setLogo] = useState(null)
  const [preview, setPreview] = useState('')
  const [currentLogo, setCurrentLogo] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const API_URL = 'http://localhost:5000'

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await fetch(`${API_URL}/api/settings`)
        const data = await response.json()

        if (data.success && data.settings.logoUrl) {
          setCurrentLogo(
            `${API_URL}/api/settings/logo/${data.settings.logoUrl}`
          )
        }
      } catch (err) {
        console.error('Failed to load settings:', err)
      }
    }

    fetchSettings()
  }, [])

  const handleLogoChange = (event) => {
    const file = event.target.files[0]

    setMessage('')
    setError('')

    if (!file) return

    const allowedTypes = [
      'image/png',
      'image/jpeg',
      'image/webp',
    ]

    if (!allowedTypes.includes(file.type)) {
      setError('Please select a PNG, JPG or WEBP image.')
      return
    }

    if (file.size > 2 * 1024 * 1024) {
      setError('Image size must not exceed 2MB.')
      return
    }

    if (preview) URL.revokeObjectURL(preview)

    setLogo(file)
    setPreview(URL.createObjectURL(file))
  }

  const handleUpload = async () => {
    if (!logo) {
      setError('Please select a logo first.')
      return
    }

    setLoading(true)
    setMessage('')
    setError('')

    try {
      const token = localStorage.getItem('studentToken')

      const formData = new FormData()
      formData.append('logo', logo)

      const response = await fetch(`${API_URL}/api/settings/logo`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Logo upload failed.')
      }

      setCurrentLogo(
        `${API_URL}/api/settings/logo/${data.logoId}`
      )

      if (preview) URL.revokeObjectURL(preview)

      setLogo(null)
      setPreview('')
      setMessage('Website logo updated successfully!')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const removeSelectedLogo = () => {
    if (preview) URL.revokeObjectURL(preview)
    setLogo(null)
    setPreview('')
    setError('')
  }

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link
            to="/dashboard"
            className="p-3 bg-white rounded-xl shadow-sm hover:bg-slate-200 transition"
          >
            <ArrowLeft size={20} />
          </Link>

          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              Website Settings
            </h1>
            <p className="text-slate-500">
              Manage your EduManage website branding.
            </p>
          </div>
        </div>

        {/* Logo Settings */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">

          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-blue-100 text-blue-700 rounded-xl">
              <SettingsIcon size={24} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-800">
                Website Logo
              </h2>
              <p className="text-sm text-slate-500">
                Upload or replace your website logo.
              </p>
            </div>
          </div>

          {/* Current Logo */}
          <div className="mb-8">
            <p className="font-semibold text-slate-700 mb-3">
              Current Website Logo
            </p>

            <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 flex flex-col items-center justify-center min-h-52 bg-slate-50">

              {currentLogo ? (
                <>
                  <img
                    src={currentLogo}
                    alt="Current EduManage logo"
                    className="h-40 w-40 rounded-xl object-contain bg-white p-3 shadow-sm"
                  />

                  <p className="text-sm font-medium text-green-600 mt-4 flex items-center gap-2">
                    <CheckCircle size={17} />
                    Current logo uploaded successfully
                  </p>
                </>
              ) : (
                <div className="text-center text-slate-400">
                  <ImageIcon size={45} className="mx-auto mb-3" />
                  <p>No logo uploaded yet.</p>
                </div>
              )}

            </div>
          </div>

          {/* New Logo Preview */}
          {preview && (
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <p className="font-semibold text-slate-700">
                  New Logo Preview
                </p>

                <button
                  onClick={removeSelectedLogo}
                  className="flex items-center gap-1 text-sm text-red-500 hover:text-red-700"
                >
                  <X size={16} />
                  Remove
                </button>
              </div>

              <div className="border border-blue-200 rounded-2xl p-8 flex flex-col items-center justify-center bg-blue-50">
                <img
                  src={preview}
                  alt="New logo preview"
                  className="h-40 w-40 rounded-xl object-contain bg-white p-3 shadow-sm"
                />

                <p className="text-sm text-blue-600 mt-4 font-medium">
                  Preview of the logo you selected
                </p>
              </div>
            </div>
          )}

          {/* Upload Input */}
          <div className="mb-6">
            <label className="block font-semibold text-slate-700 mb-3">
              Choose New Logo
            </label>

            <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 rounded-2xl p-8 cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition">
              <Upload size={36} className="text-blue-600 mb-3" />

              <span className="font-semibold text-slate-700">
                Click to select a logo
              </span>

              <span className="text-sm text-slate-400 mt-2">
                PNG, JPG or WEBP (Maximum 2MB)
              </span>

              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleLogoChange}
                className="hidden"
              />
            </label>

            {logo && (
              <p className="text-sm text-slate-600 mt-3">
                Selected: {logo.name}
              </p>
            )}
          </div>

          {/* Success Message */}
          {message && (
            <div className="flex items-center gap-2 bg-green-50 text-green-700 p-4 rounded-xl mb-5">
              <CheckCircle size={20} />
              {message}
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="flex items-center gap-2 bg-red-50 text-red-700 p-4 rounded-xl mb-5">
              <AlertCircle size={20} />
              {error}
            </div>
          )}

          {/* Upload Button */}
          <button
            onClick={handleUpload}
            disabled={loading || !logo}
            className="w-full md:w-auto px-8 py-4 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Uploading Logo...' : 'Save Website Logo'}
          </button>

        </div>
      </div>
    </div>
  )
}

export default Settings
