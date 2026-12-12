import { CalendarDays } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLocation } from 'react-router-dom'

const sections: Array<{ page: string, to: string }> = [
    { page: 'Home', to: '/dashboard' },
    { page: 'Events', to: '/events' },
    { page: 'Bookings', to: '/bookings' },
    { page: 'Settings', to: '/settings' }
]

const Navbar = () => {
    const {pathname} = useLocation()
    
    return (
        <nav className="sticky top-0 z-50 flex flex-wrap items-center justify-between gap-3 border-b border-violet-200/60 bg-white/80 px-4 py-3 shadow-[0_8px_30px_-12px_rgba(109,40,217,0.18)] backdrop-blur-xl">
            <div className="branding group flex cursor-pointer items-center gap-2.5 select-none">
                <CalendarDays
                    size={34}
                    className="rounded-xl bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-600 p-1.5 text-white shadow-md shadow-violet-500/30 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3"
                />
                <div className="brandName font-display bg-gradient-to-r from-slate-900 via-violet-950 to-violet-700 bg-clip-text text-xl font-extrabold tracking-tight text-transparent ">
                    Eventora
                </div>
            </div>
            <ul className="sections flex flex-wrap items-center gap-1 rounded-2xl border border-violet-100/80 bg-violet-50/70 p-1 shadow-inner shadow-violet-100/50">
                {
                    sections.map((section, index) => (
                        <Link to={section.to}  key={index}>
                            <li
                                className={`${pathname === section.to ? 'bg-black  text-white' : 'hover:bg-white hover:text-violet-700 hover:shadow-sm hover:shadow-violet-200/60'} cursor-pointer rounded-xl px-3 py-1.5 text-xs font-semibold tracking-wide text-slate-600 transition-all duration-200  active:scale-95`}
                            >
                                {section.page}
                            </li>
                        </Link>
                    ))
                }
            </ul>
        </nav>
    )
}

export default Navbar
