import { Route,Routes } from 'react-router-dom'
import './App.css'
import Login from './components/pages/auth/Login'
import Signup from './components/pages/auth/Signup'
import DashboardLayout from './components/layouts/DashboardLayout'
import AuthLayout from './components/layouts/AuthLayout'


function App() {
  return (
    <>
      <Routes>
        <Route path="/auth" element={<AuthLayout/>}>
          <Route index element={<Login/>} />
          <Route path='login' element={<Login/>}/>
          <Route path='signup' element={<Signup/>}/>
        </Route>

        <Route path='/dashboard' element={<DashboardLayout/>}>

        </Route>
      </Routes>
    </>
  )
}

export default App
