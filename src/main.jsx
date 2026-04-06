import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { ThemeProvider } from "./context/ThemeContext";
import { ProfileProvider } from "./context/ProfileContext";
import { BoardProvider } from "./context/BoardContext";
import Dashboard from './pages/Dashboard'
import Board from './pages/Board'
import Signup from './pages/Auth/Signup'
// import Login from './pages/Auth/Login' 
import SettingsLayout from "./pages/settings/SettingsLayout";
import Account from "./pages/settings/Account";
import Security from "./pages/settings/Security";
import Preferences from "./pages/settings/Preferences";
import Toggle from './pages/Auth/Toggle'
import Profile from "./pages/Profile/Profile";
import EditProfile from "./pages/Profile/EditProfile";
import { createBrowserRouter,  RouterProvider } from 'react-router-dom'

const router = createBrowserRouter([
  
  {
    path:'/',

    element:<Dashboard />,
    
  },
  
  {
    path:'/board/:id',

    element:<Board />,
    
  },
  // {
  //   path:'/Login',

  //   element:<Login/>,
  // },
  {
    path:'/Signup',

    element:<Signup/>,
  },
  {
    path: '/auth',
    element: <Toggle />
  },

  {
    path: '/profile/:username',
    element: <Profile/>
  },

  {
    path: '/profile/edit',
    element: <EditProfile/>
  },
  {
    path: "/settings",
    element: <SettingsLayout />,
    children: [
      {
        path: "account",
        element: <Account />,
      },
      {
        path: "security",
        element: <Security />,
      },
      {
        path: "preferences",
        element: <Preferences />,
      },
    ],
  },
 
  
])


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <ProfileProvider>
        <BoardProvider>
          <RouterProvider router={router} />
        </BoardProvider>
      </ProfileProvider>
    </ThemeProvider>
  </StrictMode>
);