import { useContext } from 'react';
import { Navigate, Outlet } from 'react-router'
import { Auth } from '../context/Authcontext';

const PublicRoutes = () => {
    const {loggedinUser} = useContext(Auth);
    if(loggedinUser){
        return <Navigate to={'/'}/>
    }
  return <Outlet/>
}

export default PublicRoutes
