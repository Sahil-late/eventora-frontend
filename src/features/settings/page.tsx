import { type ChangeEvent, type FormEvent, useRef, useState } from "react";
import { socioAuthData } from '../../hooks/firebase.auth'
import { logout } from '../../utils/firebase.auth'
import { useNavigate } from "react-router-dom";
import {
  Camera,
  Check,
  Mail,
  ShieldCheck,
  UserPlus,
  Users,
} from "lucide-react";
import { fetchData } from "../../utils/fetchData";

interface Admin {
  id: number;
  name: string;
  email: string;
  role: "Admin";
  initials: string;
}

const INITIAL_ADMINS: Admin[] = [
  {
    id: 1,
    name: "Maya Johnson",
    email: "maya@eventora.com",
    role: "Admin",
    initials: "MJ",
  },
  {
    id: 2,
    name: "Daniel Kim",
    email: "daniel@eventora.com",
    role: "Admin",
    initials: "DK",
  },
];

const getInitials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

export default function Settings() {
  const authData = socioAuthData()
  const navigate = useNavigate()
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [profile, setProfile] = useState({
    name: "Alex Morgan",
    email: "alex@eventora.com",
  });
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [profileSaved, setProfileSaved] = useState(false);
  const [admins, setAdmins] = useState<Admin[]>(INITIAL_ADMINS);
  const [adminForm, setAdminForm] = useState({
    name: "",
    email: "",
    role: "Event Manager" as Admin["role"],
  });
  const [adminAdded, setAdminAdded] = useState(false);

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => setProfileImage(String(reader.result));
    reader.readAsDataURL(file);
  };

  const handleLogout = async () => {
    try {
      let res = await fetchData('auth/logout', {
        credentials: 'include',
        headers: {
          'content-type': 'application/json'
        },
        method: 'get'
      })
      const { message } = await res?.json()
      if (authData) logout()
      if (res?.ok) navigate('/')
      return alert(message)
    } catch (error) {
      console.error(error)
    }
  }

  const handleProfileSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setProfileSaved(true);
    window.setTimeout(() => setProfileSaved(false), 2500);
  };

  const handleAddAdmin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const name = adminForm.name.trim();
    const email = adminForm.email.trim();

    if (!name || !email) return;

    setAdmins((current) => [
      ...current,
      {
        id: Date.now(),
        name,
        email,
        role: adminForm.role,
        initials: getInitials(name),
      },
    ]);
    setAdminForm({ name: "", email: "", role: "Admin" });
    setAdminAdded(true);
    window.setTimeout(() => setAdminAdded(false), 2500);
  };

  return (
    <section className="min-h-full w-full bg-[#f6f4ff] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-6">
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Settings
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage your profile and team access
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <section className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex justify-between gap-3 border-b border-slate-100 pb-5">
              <div className='flex gap-2 items-center'>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    Profile Settings
                  </h2>
                  <p className="text-xs text-slate-500">
                    Update your personal information
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="group flex items-center gap-2.5 rounded-xl border border-red-500/20 bg-red-500/10 px-5 py-3 text-sm font-semibold text-red-500 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-red-500 hover:bg-red-500 hover:text-white hover:shadow-lg hover:shadow-red-500/20 active:scale-95"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  <path d="M10 17l5-5-5-5" />
                  <path d="M15 12H3" />
                  <path d="M12 3h6a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3h-6" />
                </svg>
                <span>Sign out</span>
              </button>
            </div>

            <form onSubmit={handleProfileSubmit} className="mt-6">
              <div className="flex items-center gap-4">
                <div className="relative h-20 w-20 shrink-0">
                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt="Profile"
                      className="h-full w-full rounded-2xl object-cover ring-4 ring-violet-100"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-xl font-bold text-white ring-4 ring-violet-100">
                      {getInitials(profile.name)}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    aria-label="Upload profile picture"
                    className="absolute -right-2 -bottom-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-slate-900 text-white shadow-md transition hover:bg-violet-700"
                  >
                    <Camera size={14} />
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">
                    Profile picture
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    JPG, PNG or GIF. Maximum 5 MB.
                  </p>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="mt-2 text-xs font-bold text-violet-700 hover:text-violet-800"
                  >
                    Change photo
                  </button>
                </div>
              </div>

              <div className="mt-7 space-y-4">
                <label className="block">
                  <span className="mb-1.5 block text-xs font-bold text-slate-700">
                    Full name
                  </span>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(event) =>
                      setProfile((current) => ({
                        ...current,
                        name: event.target.value,
                      }))
                    }
                    required
                    className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:ring-3 focus:ring-violet-100"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-bold text-slate-700">
                    Email address
                  </span>
                  <div className="flex h-11 items-center rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 transition focus-within:border-violet-500 focus-within:bg-white focus-within:ring-3 focus-within:ring-violet-100">
                    <Mail size={16} className="mr-2.5 shrink-0 text-slate-400" />
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(event) =>
                        setProfile((current) => ({
                          ...current,
                          email: event.target.value,
                        }))
                      }
                      required
                      className="w-full bg-transparent text-sm text-slate-800 outline-none"
                    />
                  </div>
                </label>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-5">
                <span
                  aria-live="polite"
                  className={`flex items-center gap-1.5 text-xs font-semibold text-emerald-600 transition ${profileSaved ? "opacity-100" : "opacity-0"
                    }`}
                >
                  <Check size={14} />
                  Profile updated
                </span>
                <button
                  type="submit"
                  className="h-10 rounded-xl bg-violet-600 px-5 text-xs font-bold text-white shadow-md shadow-violet-200 transition hover:bg-violet-700 active:scale-[0.98]"
                >
                  Update Profile
                </button>
              </div>
            </form>
          </section>

          <section className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
                <Users size={20} />
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Add Another Admin
                </h2>
                <p className="text-xs text-slate-500">
                  Invite a team member to manage Eventora
                </p>
              </div>
            </div>

            <form
              onSubmit={handleAddAdmin}
              className="mt-6 grid gap-4 sm:grid-cols-2"
            >
              <label className="block sm:col-span-2">
                <span className="mb-1.5 block text-xs font-bold text-slate-700">
                  Full name
                </span>
                <input
                  type="text"
                  value={adminForm.name}
                  onChange={(event) =>
                    setAdminForm((current) => ({
                      ...current,
                      name: event.target.value,
                    }))
                  }
                  placeholder="Enter full name"
                  required
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:ring-3 focus:ring-violet-100"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-bold text-slate-700">
                  Email address
                </span>
                <input
                  type="email"
                  value={adminForm.email}
                  onChange={(event) =>
                    setAdminForm((current) => ({
                      ...current,
                      email: event.target.value,
                    }))
                  }
                  placeholder="admin@example.com"
                  required
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:ring-3 focus:ring-violet-100"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-bold text-slate-700">
                  Access level
                </span>
                <select
                  value={adminForm.role}
                  onChange={(event) =>
                    setAdminForm((current) => ({
                      ...current,
                      role: event.target.value as Admin["role"],
                    }))
                  }
                  className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 text-sm text-slate-800 outline-none transition focus:border-violet-500 focus:bg-white focus:ring-3 focus:ring-violet-100"
                >
                  <option>Event Manager</option>
                  <option>Administrator</option>
                </select>
              </label>

              <div className="flex items-center justify-between gap-3 sm:col-span-2">
                <span
                  aria-live="polite"
                  className={`flex items-center gap-1.5 text-xs font-semibold text-emerald-600 transition ${adminAdded ? "opacity-100" : "opacity-0"
                    }`}
                >
                  <Check size={14} />
                  Admin added
                </span>
                <button
                  type="submit"
                  className="flex h-10 items-center gap-2 rounded-xl bg-slate-900 px-5 text-xs font-bold text-white shadow-md shadow-slate-200 transition hover:bg-violet-700 active:scale-[0.98]"
                >
                  <UserPlus size={15} />
                  Add Admin
                </button>
              </div>
            </form>

            <div className="mt-7 border-t border-slate-100 pt-5">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-800">
                  Current admins
                </h3>
                <span className="rounded-full bg-violet-50 px-2.5 py-1 text-[10px] font-bold text-violet-700">
                  {admins.length} members
                </span>
              </div>
              <div className="space-y-2">
                {admins.map((admin) => (
                  <div
                    key={admin.id}
                    className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-100 text-xs font-bold text-violet-700">
                      {admin.initials}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-slate-800">
                        {admin.name}
                      </p>
                      <p className="truncate text-xs text-slate-500">
                        {admin.email}
                      </p>
                    </div>
                    <span className="hidden rounded-full bg-white px-2.5 py-1 text-[10px] font-bold text-slate-500 shadow-xs sm:block">
                      {admin.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
