import {createBrowserRouter,RouterProvider} from "react-router"
import Authlayout from '../layouts/Authlayout'
import Signin from '../pages/Signin'
import Register from '../pages/Register'
import Mainlayout from '../layouts/Mainlayout'
import Home from '../pages/Home'
import About from '../pages/About'
import ProtectMain from './ProtectMain'
import PublicRoutes from "./PublicRoutes"
import Users from "../pages/Users"
import Product from "../pages/Product"

const Approutes = () => {
    let router = createBrowserRouter([
        {
            path:'/auth',
            element:<PublicRoutes/>,
            children:[
                {
                    path:'',
                    element:<Authlayout/>,
                    children:[
                        {
                            path:'signin',
                            element:<Signin/>
                        },
                        {
                            path:'register',
                            element:<Register/>
                        }
                    ]
                }
            ]
        },
        {
            path:'/',
            element:<ProtectMain/>,
            children:[
                {
                    path:'',
                    element:<Mainlayout/>,
                    children:[
                        {
                            path:'',
                            element:<Home/>
                        },
                        {
                            path:'about',
                            element:<About/>
                        },
                        {
                            path:'users',
                            element:<Users/>
                        },
                        {
                            path:'products',
                            element:<Product/>
                        }
                    ]
                }
            ]
        }
    ])
  return <RouterProvider router={router}/>
}

export default Approutes
