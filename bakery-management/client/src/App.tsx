import { Route,Routes } from 'react-router-dom'
import './App.css'
import Auth from './components/Auth'
import Login from './components/pages/Login'
import Signup from './components/pages/Signup'


function App() {
  return (
    <>
      <Routes>
        <Route path="auth" element={<Auth/>}>
          <Route index element={<Login/>} />
          <Route path='login' element={<Login/>}/>
          <Route path='signup' element={<Signup/>}/>
        </Route>
      </Routes>
    </>
  )
}

export default App
