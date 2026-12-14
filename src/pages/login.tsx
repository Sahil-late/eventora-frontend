import { fetchData } from "../utils/fetchData";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Ticket,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  CalendarDays,
} from "lucide-react";
import { github, google } from '../utils/firebase.auth'
import { socioAuthData } from '../hooks/firebase.auth'

export default function LoginPage() {
  const navigate = useNavigate()
  const authData = socioAuthData()
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async(e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formdata = new FormData(e.currentTarget)
    const email = formdata.get('email')
    const password = formdata.get('password')
    try{
      let res = await fetch('http://localhost:3000/auth/login', {
        method: 'post',
        credentials: 'include',
        headers: {
          'content-type': 'application/json'
        },
        body: JSON.stringify({email,password})
      })

      let {msg} = await res.json()      
      if (res?.ok) {
        navigate('dashboard')
        return alert(msg)
      }
      alert(msg)
    }catch(error){
      console.error(error)
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await google();
    } catch (error) {
      console.error(error);
    }
  };

  const handleGithubLogin = async () => {
    try {
      await github();
    } catch (error) {
      console.error(error);
    }
  };


  useEffect(() => {
    async function authenticate() {
      let me = await fetchData('auth/me', {
        method: 'get',
        credentials: 'include',
        headers: {
          'content-type': 'application/json'
        }
      })

      let { msg } = await me?.json()
      if (me?.ok) {
        navigate('dashboard')
        return alert(msg)
      }
      if (!authData) return
      let res = await fetch('http://localhost:3000/auth/registerAuth', {
        method: 'post',
        credentials: 'include',
        headers: {
          'content-type': 'application/json'
        },
        body: JSON.stringify(authData)
      })

      let {msg:message} = await res.json()      
      if (res?.ok) {
        navigate('dashboard')
        return alert(message)
      }
      alert(message)
    }
    authenticate()
  }, [authData])


  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f5ff] p-4">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl shadow-violet-200/50 lg:grid-cols-2">

        {/* Login Form */}
        <section className="flex flex-col justify-center p-7 sm:p-12">
          {/* Logo */}
          <a href="/" className="mb-10 flex w-fit items-center gap-2.5">
            <div className="rounded-lg bg-violet-600 p-2 text-white">
              <Ticket size={22} />
            </div>

            <span className="text-xl font-extrabold text-slate-900">
              Eventora
            </span>
          </a>

          {/* Heading */}
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Login to Eventora
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Welcome back! Please login to your account.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {/* Email */}
            <div className="flex h-12 items-center rounded-xl border border-slate-200 transition focus-within:border-violet-500 focus-within:ring-4 focus-within:ring-violet-100">
              <Mail className="ml-4 text-slate-400" size={18} />

              <input
                type="email"
                name='email'
                placeholder="Email Address"
                required
                autoComplete="email"
                className="h-full w-full bg-transparent px-3 text-sm outline-none placeholder:text-slate-400"
              />
            </div>

            {/* Password */}
            <div className="flex h-12 items-center rounded-xl border border-slate-200 transition focus-within:border-violet-500 focus-within:ring-4 focus-within:ring-violet-100">
              <LockKeyhole className="ml-4 text-slate-400" size={18} />

              <input
                type={showPassword ? "text" : "password"}
                name='password'
                placeholder="Password"
                required
                autoComplete="current-password"
                className="h-full w-full bg-transparent px-3 text-sm outline-none placeholder:text-slate-400"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="mr-4 text-slate-400 transition hover:text-violet-600"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between gap-3 text-sm">
              <label className="flex cursor-pointer items-center gap-2 text-slate-600">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded accent-violet-600"
                />
                Remember me
              </label>

              <a
                href="/forgot-password"
                className="text-xs font-semibold text-violet-600 hover:underline"
              >
                Forgot password?
              </a>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-violet-600 font-semibold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700 active:scale-[0.98]"
            >
              Login
              <ArrowRight size={18} />
            </button>
          </form>

          {/* Divider */}
          <div className="my-7 flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-xs text-slate-400">
              or continue with
            </span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={handleGoogleLogin}
              type="button"
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <span className="font-bold text-lg text-blue-500">G</span>
              Google
            </button>

            <button
              onClick={handleGithubLogin}
              type="button"
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <span className="text-lg font-bold text-slate-900">●</span>
              GitHub
            </button>
          </div>

          {/* Register Link */}
          <p className="mt-8 text-center text-sm text-slate-500">
            Don't have an account?{" "}
            <a
              href="/signup"
              className="font-bold text-violet-600 hover:underline"
            >
              Register
            </a>
          </p>
        </section>

        {/* Illustration */}
        <section className="relative hidden min-h-[650px] items-center justify-center overflow-hidden bg-gradient-to-br from-[#f5f0ff] via-[#eee6ff] to-[#e5d9ff] lg:flex">
          {/* Background effects */}
          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-purple-300/30 blur-3xl" />

          <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-violet-400/20 blur-3xl" />

          {/* Ticket Illustration */}
          <div className="relative flex h-64 w-64 rotate-[-15deg] items-center justify-center rounded-[40px] bg-gradient-to-br from-violet-500 to-indigo-700 shadow-2xl shadow-purple-500/30">
            <Ticket
              size={120}
              strokeWidth={1.5}
              className="text-white"
            />

            <div className="absolute -right-5 -top-5 rounded-2xl bg-white p-4 shadow-xl">
              <CalendarDays size={30} className="text-violet-600" />
            </div>
          </div>

          {/* Illustration Text */}
          <div className="absolute bottom-20 px-8 text-center">
            <h2 className="text-2xl font-bold text-indigo-950">
              Welcome Back!
            </h2>

            <p className="mt-3 text-sm text-indigo-800/70">
              Your next unforgettable experience is waiting.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
