import {
  BrowserRouter as Router, 
  Routes, 
  Route,
} from 'react-router-dom'
import "./utils/ErrorInterceptor"

import {
  LoginPages
} from "./module/auth/pages/LoginPages"
import {RegisterPages} from "./module/auth/pages/RegisterPages"
import { DashboardLayout } from "./components/DashboardLayout"
import { DashboardPages } from "./module/teacher/pages/Dashboard"
import { ClassesHistoryPages } from "./module/teacher/pages/Classroom"
import { SettingsPages } from "./module/teacher/pages/Settings"
import { ProtectRoute } from './utils/routes/ProtectRoute'

import { ROLES } from './module/auth/types/user.types'

export default function App() {
  return(
      <Router>
        <Routes>
          <Route path='/' element={
            <div>
              Hello Worlds
            </div>
          }/>

          <Route path='login' element={
            <LoginPages/>
          }/>
          <Route path='register' element={
            <RegisterPages/>
          }/>

          <Route element={<ProtectRoute allowedRoles={[ROLES.TEACHER]}/>}>
              <Route path='teacher' element={<DashboardLayout />}>
                  <Route path='dashboard' element={<DashboardPages/>}/>
                  <Route path='classes' element={<ClassesHistoryPages/>}/>
                  <Route path='history' element={<ClassesHistoryPages/>}/>
                  <Route path='settings' element={<SettingsPages/>}/>
              </Route>
          </Route>
        </Routes>
      </Router>
  )
}