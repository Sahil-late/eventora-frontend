import { Route, Routes } from 'react-router-dom'
import Signup from '../pages/signup'
import Login from '../pages/login'
import Layout from '../layouts/main'
import Dashboard from '../features/home/page'
import Events from '../features/events/page'
import Bookings from '../features/bookings/page'
import Settings from '../features/settings/page'




export default () => <>
    <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
        <Route element={<Layout />} >
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/events" element={<Events />} />
            <Route path="/bookings" element={<Bookings />} />
            <Route path="/settings" element={<Settings />} />
        </Route>
    </Routes>
</>

