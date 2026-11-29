import {
  BrowserRouter as Router, 
  Routes, 
  Route,
} from 'react-router-dom'
import "./utils/ErrorInterceptor"

import {
  LoginPages
} from "./pages/LoginPages"
import {RegisterPages} from "./pages/RegisterPages"
import { DashboardLayout } from "./components/DashboardLayout"
import { DashboardPages } from "./pages/dashboard/DashboardPages"
import { ClassesHistoryPages } from "./pages/dashboard/ClassesHistoryPages"
import { SettingsPages } from "./pages/dashboard/SettingsPages"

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

          <Route path='dashboard' element={<DashboardLayout/>}>
            <Route index element={<DashboardPages/>}/>
            <Route path='classes' element={<ClassesHistoryPages/>}/>
            <Route path='history' element={<ClassesHistoryPages/>}/>
            <Route path='settings' element={<SettingsPages/>}/>
          </Route>
        </Routes>
      </Router>
  )
}