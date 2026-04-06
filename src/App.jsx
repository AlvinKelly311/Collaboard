import React from 'react'
import { Outlet}  from "react-router-dom"
import CreateBoard from './component/layout/Createboard'

const App = () => {
  return (
    <div>
      <Outlet />
    </div>
  )
}

export default App
