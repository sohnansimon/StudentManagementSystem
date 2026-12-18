
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  GraduationCap,
  Users,
  BookOpen,
  ShieldCheck,
  ArrowRight,
  CheckCircle,
  Menu,
  X,
  LayoutDashboard,
  UserRound,
  Settings,
  ChartNoAxesCombined,
  Bell,
  ChevronRight,
  School,
  ClipboardList,
  Clock3,
} from 'lucide-react'

function Home() {
  const [logoUrl, setLogoUrl] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Load website logo from MongoDB
  useEffect(() => {
    async function loadLogo() {
      try {
        const response = await fetch(
          'http://localhost:5000/api/settings'
        )

        const result = await response.json()

        if (result.success && result.settings?.logoUrl) {
          setLogoUrl(
            `http://localhost:5000/api/settings/logo/${result.settings.logoUrl}`
          )
        }
      } catch (error) {
        console.error('Unable to load website logo:', error)
      }
    }

    loadLogo()
  }, [])

  const features = [
    {
      icon: Users,
      title: 'Student Management',
      description:
        'Register students, update personal information and manage student records from one central location.',
      color: 'bg-blue-50 text-blue-700',
    },
    {
      icon: BookOpen,
      title: 'Academic Records',
      description:
        'Keep track of student courses, academic details and important educational information.',
      color: 'bg-purple-50 text-purple-700',
    },
    {
      icon: ShieldCheck,
      title: 'Secure Access',
      description:
        'Separate administrator and student access with protected accounts and secure authentication.',
      color: 'bg-green-50 text-green-700',
    },
    {
      icon: ChartNoAxesCombined,
      title: 'Smart Dashboard',
      description:
        'Get a clear overview of student records, registrations and important school information.',
      color: 'bg-orange-50 text-orange-700',
    },
    {
      icon: UserRound,
      title: 'Student Profiles',
      description:
        'Access individual student profiles and keep important information organised.',
      color: 'bg-pink-50 text-pink-700',
    },
    {
      icon: Settings,
      title: 'Easy Administration',
      description:
        'Manage website settings and student information through a straightforward interface.',
      color: 'bg-cyan-50 text-cyan-700',
    },
  ]

  const benefits = [
    'Simple student registration',
    'Centralised student records',
    'Administrator and student portals',
    'Easy profile management',
    'Organised academic information',
  ]

  function Logo({ light = false }) {
    return (
      <Link to="/" className="flex items-center gap-3 shrink-0">
        <div className="w-11 h-11 bg-white rounded-xl shadow-sm flex items-center justify-center p-1.5 overflow-hidden">
          {logoUrl ? (
            <img
              src={logoUrl}
              alt="EduManage Logo"
              onError={() => setLogoUrl('')}
              className="w-full h-full object-contain"
            />
          ) : (
            <GraduationCap
              size={30}
              className="text-blue-700"
            />
          )}
        </div>

        <div>
          <span
            className={`block text-xl font-extrabold tracking-tight ${
              light ? 'text-white' : 'text-slate-900'
            }`}
          >
            EduManage
          </span>
          <span
            className={`block text-[10px] font-semibold tracking-[0.18em] ${
              light ? 'text-blue-200' : 'text-slate-400'
            }`}
          >
            STUDENT PORTAL
          </span>
        </div>
      </Link>
    )
  }

  function closeMobileMenu() {
    setMobileMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-white text-slate-800">

      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100">
        <nav className="max-w-7xl mx-auto px-5 md:px-10 py-4 flex items-center justify-between">

          <Logo />

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <a href="#home" className="hover:text-blue-700 transition">
              Home
            </a>
            <a href="#features" className="hover:text-blue-700 transition">
              Features
            </a>
            <a href="#about" className="hover:text-blue-700 transition">
              About
            </a>
            <a href="#contact" className="hover:text-blue-700 transition">
              Contact
            </a>
          </div>

          {/* Desktop Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              to="/login"
              className="px-5 py-3 text-sm font-bold text-slate-700 hover:text-blue-700 transition"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white px-5 py-3 rounded-xl text-sm font-bold shadow-lg shadow-blue-700/20 transition"
            >
              Get Started
              <ArrowRight size={17} />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-11 h-11 flex items-center justify-center rounded-xl bg-slate-100 text-slate-700"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>

        </nav>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-100 bg-white px-5 py-5 space-y-4 shadow-lg">

            <a
              href="#home"
              onClick={closeMobileMenu}
              className="block font-semibold text-slate-700"
            >
              Home
            </a>

            <a
              href="#features"
              onClick={closeMobileMenu}
              className="block font-semibold text-slate-700"
            >
              Features
            </a>

            <a
              href="#about"
              onClick={closeMobileMenu}
              className="block font-semibold text-slate-700"
            >
              About
            </a>

            <a
              href="#contact"
              onClick={closeMobileMenu}
              className="block font-semibold text-slate-700"
            >
              Contact
            </a>

            <div className="grid grid-cols-2 gap-3 pt-3">
              <Link
                to="/login"
                onClick={closeMobileMenu}
                className="text-center border border-blue-700 text-blue-700 p-3 rounded-xl font-bold"
              >
                Login
              </Link>

              <Link
                to="/register"
                onClick={closeMobileMenu}
                className="text-center bg-blue-700 text-white p-3 rounded-xl font-bold"
              >
                Register
              </Link>
            </div>

          </div>
        )}
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50"
      >
        <div className="absolute -top-32 -right-24 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-indigo-200/20 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-5 md:px-10 py-20 md:py-28 grid lg:grid-cols-2 gap-16 items-center">

          {/* Hero Text */}
          <div>

            <div className="inline-flex items-center gap-2 bg-white border border-blue-100 shadow-sm px-4 py-2 rounded-full text-blue-800 text-sm font-bold">
              <span className="w-2 h-2 bg-green-500 rounded-full" />
              SMART SCHOOL MANAGEMENT PLATFORM
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-950 leading-[1.12] mt-7 tracking-tight">
              Manage Your School
              <span className="block text-blue-700 mt-2">
                Smarter.
              </span>
            </h1>

            <p className="text-lg text-slate-600 mt-7 leading-8 max-w-xl">
              Simplify student management with one organised platform.
              Manage student records, academic information and school
              administration with ease.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">

              <Link
                to="/register"
                className="inline-flex items-center justify-center gap-3 bg-blue-700 hover:bg-blue-800 text-white px-7 py-4 rounded-xl font-bold shadow-xl shadow-blue-700/20 hover:-translate-y-1 transition-all"
              >
                Create Account
                <ArrowRight size={20} />
              </Link>

              <Link
                to="/login"
                className="inline-flex items-center justify-center gap-2 border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 px-7 py-4 rounded-xl font-bold transition"
              >
                Login to Portal
              </Link>

            </div>

            <div className="flex flex-wrap items-center gap-5 mt-9 text-sm text-slate-500">
              <div className="flex items-center gap-2">
                <CheckCircle size={17} className="text-green-600" />
                Easy to use
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle size={17} className="text-green-600" />
                Secure access
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle size={17} className="text-green-600" />
                Organised records
              </div>
            </div>

          </div>

          {/* Dashboard Preview */}
          <div className="relative">

            <div className="absolute -inset-5 bg-blue-200/40 rounded-[2rem] blur-2xl" />

            <div className="relative bg-white rounded-3xl shadow-2xl border border-slate-100 p-5 sm:p-7">

              {/* Preview Header */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-5">

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                    <LayoutDashboard className="text-blue-700" size={21} />
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900">
                      Admin Dashboard
                    </h3>
                    <p className="text-xs text-slate-400">
                      School overview
                    </p>
                  </div>
                </div>

                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
                  <Bell size={19} className="text-slate-600" />
                </div>

              </div>

              {/* Preview Welcome */}
              <div className="mt-6">
                <p className="text-sm text-slate-500">
                  Welcome to EduManage
                </p>
                <h3 className="text-2xl font-extrabold text-slate-900 mt-1">
                  Your School Overview
                </h3>
              </div>

              {/* Preview Cards */}
              <div className="grid grid-cols-2 gap-4 mt-6">

                <div className="bg-blue-50 rounded-2xl p-4 sm:p-5">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                    <Users size={21} className="text-blue-700" />
                  </div>
                  <p className="text-sm text-slate-500">
                    Student Records
                  </p>
                  <h4 className="text-lg font-bold text-slate-900 mt-1">
                    Management
                  </h4>
                </div>

                <div className="bg-purple-50 rounded-2xl p-4 sm:p-5">
                  <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                    <BookOpen size={21} className="text-purple-700" />
                  </div>
                  <p className="text-sm text-slate-500">
                    Academic
                  </p>
                  <h4 className="text-lg font-bold text-slate-900 mt-1">
                    Information
                  </h4>
                </div>

                <div className="bg-green-50 rounded-2xl p-4 sm:p-5">
                  <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                    <ShieldCheck size={21} className="text-green-700" />
                  </div>
                  <p className="text-sm text-slate-500">
                    Account
                  </p>
                  <h4 className="text-lg font-bold text-slate-900 mt-1">
                    Security
                  </h4>
                </div>

                <div className="bg-orange-50 rounded-2xl p-4 sm:p-5">
                  <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                    <ClipboardList size={21} className="text-orange-700" />
                  </div>
                  <p className="text-sm text-slate-500">
                    School
                  </p>
                  <h4 className="text-lg font-bold text-slate-900 mt-1">
                    Administration
                  </h4>
                </div>

              </div>

              {/* Preview Bottom */}
              <div className="mt-5 bg-slate-900 rounded-2xl p-5 text-white flex items-center justify-between gap-3">
                <div>
                  <p className="text-blue-200 text-xs font-semibold uppercase tracking-wider">
                    EduManage
                  </p>
                  <p className="font-bold mt-1">
                    Everything in one place.
                  </p>
                </div>

                <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <GraduationCap size={26} />
                </div>
              </div>

            </div>

            {/* Floating Badge */}
            <div className="hidden sm:flex absolute -left-9 top-1/2 bg-white shadow-xl rounded-2xl p-4 items-center gap-3 border border-slate-100">
              <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                <CheckCircle className="text-green-700" size={22} />
              </div>
              <div>
                <p className="font-bold text-slate-900 text-sm">
                  Organised
                </p>
                <p className="text-xs text-slate-500">
                  Student records
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Platform Benefits */}
      <section className="border-y border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-9 grid grid-cols-2 md:grid-cols-4 gap-7">

          {[
            { icon: School, title: 'School Management', text: 'One platform' },
            { icon: Users, title: 'Student Records', text: 'Organised information' },
            { icon: ShieldCheck, title: 'Secure Accounts', text: 'Protected access' },
            { icon: Clock3, title: 'Simple Workflow', text: 'Easy administration' },
          ].map((item) => {
            const Icon = item.icon

            return (
              <div key={item.title} className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                  <Icon size={22} className="text-blue-700" />
                </div>

                <div>
                  <h3 className="font-bold text-sm text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    {item.text}
                  </p>
                </div>
              </div>
            )
          })}

        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-5 md:px-10 py-24 bg-slate-50">

        <div className="max-w-7xl mx-auto">

          <div className="max-w-2xl mx-auto text-center">
            <span className="text-blue-700 text-sm font-extrabold tracking-widest">
              OUR FEATURES
            </span>

            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-4">
              Everything You Need to Manage Your School
            </h2>

            <p className="text-slate-500 mt-5 leading-7">
              Powerful and straightforward tools designed to make
              student administration easier and more organised.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">

            {features.map((feature) => {
              const Icon = feature.icon

              return (
                <div
                  key={feature.title}
                  className="bg-white border border-slate-100 rounded-2xl p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >

                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${feature.color}`}>
                    <Icon size={27} />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mt-6">
                    {feature.title}
                  </h3>

                  <p className="text-slate-500 leading-7 mt-3">
                    {feature.description}
                  </p>

                  <div className="flex items-center gap-2 text-blue-700 font-bold text-sm mt-6">
                    Learn more
                    <ChevronRight size={17} />
                  </div>

                </div>
              )
            })}

          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-5 md:px-10 py-24 bg-white">

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

          {/* About Visual */}
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-700 to-indigo-900 rounded-3xl p-8 sm:p-12 text-white min-h-[390px] flex flex-col justify-between shadow-xl">

              <div className="flex items-center justify-between">
                <Logo light />

                <div className="bg-white/10 rounded-xl p-3">
                  <School size={27} />
                </div>
              </div>

              <div>
                <p className="text-blue-200 font-semibold text-sm tracking-widest">
                  OUR PURPOSE
                </p>

                <h3 className="text-3xl sm:text-4xl font-extrabold mt-4 leading-tight">
                  Making school administration simpler and smarter.
                </h3>

                <p className="text-blue-100 mt-5 leading-7">
                  One organised place for student information and
                  academic management.
                </p>
              </div>

            </div>

            <div className="hidden sm:flex absolute -bottom-7 -right-5 bg-white rounded-2xl shadow-xl border border-slate-100 p-5 items-center gap-3">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                <GraduationCap size={27} className="text-blue-700" />
              </div>

              <div>
                <p className="font-bold text-slate-900">
                  EduManage
                </p>
                <p className="text-xs text-slate-500">
                  Student Management Platform
                </p>
              </div>
            </div>
          </div>

          {/* About Text */}
          <div>

            <span className="text-blue-700 font-extrabold text-sm tracking-widest">
              ABOUT EDUMANAGE
            </span>

            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-4 leading-tight">
              Bringing School Management Together in One Place
            </h2>

            <p className="text-slate-600 leading-8 mt-6">
              EduManage is a student management platform designed
              to simplify the way student information is organised.
              It provides administrators and students with a convenient
              way to access and manage important academic information.
            </p>

            <div className="space-y-4 mt-8">
              {benefits.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle
                    size={21}
                    className="text-green-600 shrink-0"
                  />
                  <span className="font-semibold text-slate-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <Link
              to="/register"
              className="inline-flex items-center gap-3 mt-9 bg-blue-700 hover:bg-blue-800 text-white px-7 py-4 rounded-xl font-bold transition shadow-lg shadow-blue-700/20"
            >
              Get Started
              <ArrowRight size={19} />
            </Link>

          </div>

        </div>
      </section>

      {/* Call to Action */}
      <section className="px-5 md:px-10 py-20 bg-blue-800">

        <div className="max-w-5xl mx-auto text-center">

          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-7">
            <GraduationCap size={34} className="text-white" />
          </div>

          <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight">
            Ready to Make School Management Easier?
          </h2>

          <p className="text-blue-100 mt-5 text-lg leading-8 max-w-2xl mx-auto">
            Join EduManage and experience a simpler way to organise
            student information and academic records.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-9">

            <Link
              to="/register"
              className="inline-flex items-center gap-2 bg-white text-blue-800 px-7 py-4 rounded-xl font-extrabold hover:bg-blue-50 transition"
            >
              Create Your Account
              <ArrowRight size={19} />
            </Link>

            <Link
              to="/login"
              className="inline-flex items-center gap-2 border border-blue-300 text-white px-7 py-4 rounded-xl font-bold hover:bg-white/10 transition"
            >
              Login to Portal
            </Link>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-slate-950 text-white px-5 md:px-10 pt-16 pb-8">

        <div className="max-w-7xl mx-auto">

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12 pb-12">

            {/* Brand */}
            <div>
              <Logo light />

              <p className="text-slate-400 mt-5 leading-7 max-w-sm">
                Smarter school management, made simple.
                Organise student information and academic records
                with EduManage.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-bold text-lg mb-6">
                Quick Links
              </h3>

              <div className="flex flex-col gap-4 text-slate-400 text-sm">
                <Link to="/" className="hover:text-white transition">
                  Home
                </Link>

                <a href="#features" className="hover:text-white transition">
                  Features
                </a>

                <a href="#about" className="hover:text-white transition">
                  About Us
                </a>

                <Link to="/login" className="hover:text-white transition">
                  Login
                </Link>

                <Link to="/register" className="hover:text-white transition">
                  Create Account
                </Link>
              </div>
            </div>

            {/* Portal */}
            <div>
              <h3 className="font-bold text-lg mb-6">
                Student Portal
              </h3>

              <p className="text-slate-400 text-sm leading-7 mb-5">
                Access your account to manage your profile and
                academic information.
              </p>

              <Link
                to="/login"
                className="inline-flex items-center gap-2 text-blue-300 hover:text-white font-bold text-sm transition"
              >
                Access Portal
                <ArrowRight size={17} />
              </Link>
            </div>

          </div>

          <div className="border-t border-slate-800 pt-7 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-slate-500">
            <p>
              © {new Date().getFullYear()} EduManage. All rights reserved.
            </p>

            <p>
              Designed for smarter school management.
            </p>
          </div>

        </div>
      </footer>

    </div>
  )
}

export default Home
