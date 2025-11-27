import { Route, Routes } from 'react-router-dom'
import './App.css'

import Home from './User/pages/Home'

import Condact from './User/pages/Contact'
import Profile from './User/pages/Profile'
import View from './User/pages/View'
import AdminHome from './admin/pages/AdminHome'
import AdminCollection from './admin/pages/AdminCollections'
import AdminProfile from './admin/pages/AdminProfile'
import Auth from './pages/Auth'
import Pnf from './pages/Pnf'
import Contact from './User/pages/Contact'
import Book from './User/pages/Book'
import Preloader from './components/Preloader'
import { useState } from 'react'
function App() {
const [loading,setLoading] = useState(true)
setTimeout(() => {
  setLoading(false)
},7500

);
  return (
    <>

      <Routes>
        <Route path='/' element={loading?<Preloader/>: <Home/>} />
        <Route path='/login' element={<Auth />} />
        <Route path='/register' element={<Auth insideRegister={true} />} />
        <Route path='/contact' element={<Contact/>} />
        <Route path='/books' element={<Book />} />


        <Route path='/user/profie' element={<Profile/>} />
        <Route path='/books/:id/view' element={<View/>} />


        <Route path='/admin/home' element={<AdminHome/>} />
        <Route path='/admin/profile' element={<AdminProfile/>} />
        <Route path='/admin/resources' element={<AdminCollection/>} />
         <Route path='/*' element={<Pnf />}/>


      </Routes>

    </>
  )
}

export default App
