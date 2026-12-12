import { Route, Routes } from 'react-router-dom'
import Signup from '../pages/signup'
import Login from '../pages/login'
import Layout from '../layouts/main'
import Home from '../features/home/page'


export default () => <>
    <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/dashboard' element={<Layout />} >
            <Route index element={<Home/>} />
            {/* <Route index element={<Home/>} />
            <Route index element={<Home/>} />
            <Route index element={<Home/>} /> */}
        </Route>
    </Routes>
</>

