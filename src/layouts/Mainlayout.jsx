import { Outlet } from 'react-router'
import Navbar from '../components/Navbar'

const Mainlayout = () => {
  return (
    <div className="flex h-screen overflow-hidden">

      {/* Sidebar */}
      <div className="w-56 shrink-0 p-4 h-screen overflow-y-auto">
        <Navbar />
      </div>

      {/* Main Content */}
      <div className="flex-1 bg-slate-50 p-6 min-w-0 overflow-y-auto">
        <Outlet />
      </div>

    </div>
    // <div className='flex flex-row min-h-screen overflow-hidden'>

    //   <div className='w-[15%] border-r-2 border-gray-400 p-2 overflow-y-auto'>
    //     <Navbar/>
    //   </div>

    //   <div className='w-full overflow-y-auto p-2'>
    //     <Outlet/>
    //   </div>
    // </div>
  )
}

export default Mainlayout
