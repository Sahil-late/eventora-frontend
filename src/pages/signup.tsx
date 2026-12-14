
import { useState } from "react";
import {
  Ticket,
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  CalendarDays,
} from "lucide-react";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    const form = e?.currentTarget
    e.preventDefault();
    const formdata = new FormData(e.currentTarget)
    const email = formdata.get('email')
    const password = formdata.get('password')
    const fullName = formdata.get('fullName')

    try {
      let res = await fetch('http://localhost:3000/auth/register', {
        method: 'post',
        headers: {
          'content-type': 'application/json'
        },
        body: JSON.stringify({ email, password, fullName, provider: 'password' })
      })
      const { msg } = await res.json()
      alert(msg)
      form.reset()
    } catch (error) {
      console.error(error)
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f5ff] p-2 ">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl shadow-violet-200/50 lg:grid-cols-2">

        {/* Signup Form */}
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

          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Create Your Account
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Join Eventora and never miss an event.
          </p>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            {/* Full Name */}
            <div className="flex h-12 items-center rounded-xl border border-slate-200 transition focus-within:border-violet-500 focus-within:ring-4 focus-within:ring-violet-100">
              <UserRound className="ml-4 text-slate-400" size={18} />
              <input
                type="text"
                placeholder="Full Name"
                name='fullName'
                required
                className="h-full w-full bg-transparent px-3 text-sm outline-none placeholder:text-slate-400"
              />
            </div>

            {/* Email */}
            <div className="flex h-12 items-center rounded-xl border border-slate-200 transition focus-within:border-violet-500 focus-within:ring-4 focus-within:ring-violet-100">
              <Mail className="ml-4 text-slate-400" size={18} />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                required
                className="h-full w-full bg-transparent px-3 text-sm outline-none placeholder:text-slate-400"
              />
            </div>

            {/* Password */}
            <div className="flex h-12 items-center rounded-xl border border-slate-200 transition focus-within:border-violet-500 focus-within:ring-4 focus-within:ring-violet-100">
              <LockKeyhole className="ml-4 text-slate-400" size={18} />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                name='password'
                required
                minLength={8}
                className="h-full w-full bg-transparent px-3 text-sm outline-none placeholder:text-slate-400"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="mr-4 text-slate-400 hover:text-violet-600"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {/* Confirm Password */}
            <div className="flex h-12 items-center rounded-xl border border-slate-200 transition focus-within:border-violet-500 focus-within:ring-4 focus-within:ring-violet-100">
              <LockKeyhole className="ml-4 text-slate-400" size={18} />
              <input
                type="password"
                placeholder="Confirm Password"
                required
                minLength={8}
                className="h-full w-full bg-transparent px-3 text-sm outline-none placeholder:text-slate-400"
              />
            </div>

            {/* Terms */}
            <label className="flex cursor-pointer items-start gap-2 text-xs leading-5 text-slate-500">
              <input
                type="checkbox"
                required
                className="mt-0.5 h-4 w-4 accent-violet-600"
              />
              I agree to the{" "}
              <a href="/terms" className="font-semibold text-violet-600">
                Terms & Conditions
              </a>
            </label>

            {/* Submit */}
            <button
              type="submit"
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-violet-600 font-semibold text-white shadow-lg shadow-violet-200 transition hover:bg-violet-700 active:scale-[0.98]"
            >
              Create Account
              <ArrowRight size={18} />
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-500">
            Already have an account?{" "}
            <a
              href="/"
              className="font-bold text-violet-600 hover:underline"
            >
              Login
            </a>
          </p>
        </section>

        {/* Illustration */}
        <section className="relative hidden min-h-[500px] items-center justify-center overflow-hidden bg-gradient-to-br from-[#f5f0ff] via-[#eee6ff] to-[#e5d9ff] lg:flex">
          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-purple-300/30 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-violet-400/20 blur-3xl" />

          <div className="relative flex h-64 w-64 rotate-[-15deg] items-center justify-center rounded-[40px] bg-gradient-to-br from-violet-500 to-indigo-700 shadow-2xl shadow-purple-500/30">
            <Ticket size={120} strokeWidth={1.5} className="text-white" />
            <div className="absolute -right-5 -top-5 rounded-2xl bg-white p-4 shadow-xl">
              <CalendarDays size={30} className="text-violet-600" />
            </div>
          </div>

          <div className="absolute bottom-20 px-8 text-center">
            <h2 className="text-2xl font-bold text-indigo-950">
              Your Next Experience Starts Here.
            </h2>
            <p className="mt-3 text-sm text-indigo-800/70">
              Discover events, book tickets, and create memories.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
