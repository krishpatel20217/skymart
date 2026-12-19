import { createContext, useState } from "react";

export const Auth = createContext();


export const AuthProvider = ({children}) => {

    const [Users, setUsers] = useState(
        JSON.parse(localStorage.getItem('Users')) || []
    );

    const [loggedinUser, setloggedinUser] = useState(
        JSON.parse(localStorage.getItem('loggedinUser')) || null
    );

    return <Auth.Provider value={{Users,setUsers,loggedinUser,setloggedinUser}}>
        {children}
    </Auth.Provider>
}