import React from 'react'
import { Outlet } from 'react-router'

const Authlayout = () => {
  return (
    <div className='w-full min-h-screen'> 
      <Outlet/>
    </div>
  )
}

export default Authlayout
