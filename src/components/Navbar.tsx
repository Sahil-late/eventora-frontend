import React from 'react'
import { CalendarDays } from 'lucide-react'

const sections:Array<string> = ['Home','Events','Bookings','Settings']
const Navbar = () => {
  return (
    <nav className='flex justify-between px-2'>
        <div className="branding flex">
            <CalendarDays size={30} className="text-violet-600" />
            <div className="brandName">
                Eventora
            </div>
        </div>
        <ul className="sections flex gap-4">
            {
                sections.map((section,index)=>(
                    <li key={index}>{section}</li>
                ))
            }
        </ul>
    </nav>
  )
}

export default Navbar
