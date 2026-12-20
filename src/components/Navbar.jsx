
import { useContext } from 'react'
import { NavLink } from 'react-router'
import { Auth } from '../context/Authcontext'

const Navbar = () => {

  const {setloggedinUser}=useContext(Auth);


  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Users', path: '/users' },
    { name: 'Products', path: '/products' },
  ]

  return (
    <div className="h-full flex flex-col justify-between ">

      <div>
        <h1 className="text-2xl font-bold text-blue-950 mb-10">
          SkyMart
        </h1>

        <nav className="flex flex-col gap-3">

          {navLinks.map((elem, index) => (
            <NavLink
              key={index}
              to={elem.path}
              className={({ isActive }) =>
                `px-3 py-3 rounded-lg font-medium transition ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-blue-950 hover:bg-blue-200'
                }`
              }
            >
              {elem.name}
            </NavLink>
          ))}

        </nav>
      </div>

      <button
        onClick={() => {
          localStorage.removeItem('loggedinUser');
          setloggedinUser(null);
        }}
        className="bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded-lg transition"
      >
        Logout
      </button>

    </div>
  )
}

export default Navbar
