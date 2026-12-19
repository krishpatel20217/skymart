import { useContext } from 'react';
import { Navigate, Outlet } from 'react-router'
import { Auth } from '../context/Authcontext';

const ProtectMain = () => {
    const {loggedinUser} = useContext(Auth);
    if(!loggedinUser){
        return <Navigate to={'/auth/signin'}/>
    }
  return <Outlet/>
}

export default ProtectMain
