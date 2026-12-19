import React from 'react'
import { Outlet } from 'react-router'

const Mainlayout = () => {
  return (
    <div className=''>
      <Outlet/>
    </div>
  )
}

export default Mainlayout
