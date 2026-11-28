
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Eye, EyeOff, Utensils, Mail, Lock, User, ArrowRight
} from 'lucide-react'

function Signup() {
  const [showPassword, setShowPassword] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  const handleSignup = async (e) => {
    e.preventDefault()
    setMessage('')
    setLoading(true)

    try {
      const response = await fetch('http://localhost:5000/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, email, password })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Signup failed')
      }

      setMessage('Account created successfully!')
      setTimeout(() => navigate('/login'), 1200)

    } catch (error) {
      setMessage(error.message || 'Unable to connect to server')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f0fdf4] p-5">

      <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-green-200/50 blur-3xl" />
      <div className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-emerald-200/50 blur-3xl" />

      <div className="relative w-full max-w-md animate-[fadeIn_0.5s_ease-out] rounded-3xl border border-white bg-white/90 p-8 shadow-2xl shadow-green-900/10 backdrop-blur">

        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-600 text-white shadow-lg shadow-green-200 transition duration-300 hover:rotate-6 hover:scale-110">
            <Utensils size={32} />
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Food<span className="text-green-600">Dash</span>
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Create your account and get started with FoodDash.
          </p>
        </div>

        <form onSubmit={handleSignup} className="space-y-4">

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Full Name
            </label>

            <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-4 transition duration-300 focus-within:border-green-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-green-100">
              <User size={19} className="text-slate-400" />
              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Email Address
            </label>

            <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-4 transition duration-300 focus-within:border-green-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-green-100">
              <Mail size={19} className="text-slate-400" />
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Password
            </label>

            <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 px-4 transition duration-300 focus-within:border-green-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-green-100">
              <Lock size={19} className="text-slate-400" />

              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="w-full bg-transparent px-3 py-3.5 text-sm outline-none"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-slate-400 transition hover:text-green-600"
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
            <p className="mt-1.5 text-xs text-slate-400">
              Password must contain at least 6 characters.
            </p>
          </div>

          {message && (
            <p className={`rounded-lg p-3 text-center text-sm ${
              message.includes('successfully')
                ? 'bg-green-50 text-green-700'
                : 'bg-red-50 text-red-600'
            }`}>
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="group flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 py-3.5 font-semibold text-white shadow-lg shadow-green-200 transition duration-300 hover:-translate-y-1 hover:bg-green-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Creating Account...' : 'Create Account'}
            {!loading && <ArrowRight size={19} className="transition group-hover:translate-x-1" />}
          </button>

        </form>

        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-slate-200" />
          <span className="text-xs text-slate-400">ALREADY REGISTERED?</span>
          <div className="h-px flex-1 bg-slate-200" />
        </div>

        <p className="text-center text-sm text-slate-500">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-green-600 transition hover:text-green-800">
            Sign in
          </Link>
        </p>

        <p className="mt-7 text-center text-xs text-slate-400">
          © 2026 FoodDash. All rights reserved.
        </p>

      </div>
    </div>
  )
}

export default Signup
