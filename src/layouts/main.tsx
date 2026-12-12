import React from 'react'
import Navbar from '../components/Navbar'
import {Outlet} from 'react-router-dom'

const Main = () => {
  return (
    <div className='h-dvh w-dvw'>
      <Navbar/>
      <main className='h-[calc(100%-63px)] w-full'>
        <Outlet/>
      </main>
    </div>
  )
}

export default Main