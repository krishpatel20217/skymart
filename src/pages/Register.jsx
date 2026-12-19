import { useNavigate } from 'react-router'
import {useForm} from 'react-hook-form'
import { useContext } from 'react';
import { Auth } from '../context/Authcontext';

const Register = () => {
    const navigate = useNavigate()
    const {handleSubmit,register,reset,formState:{errors}} = useForm({
      mode:'onChange'
    });
    const {Users,setUsers,setloggedinUser} = useContext(Auth);
    
    const submitdata = (data) => {

      const existingUser = Users.find(
          (user) => user.email === data.email
      );

      if (existingUser) {
          alert("Email already registered!");
          return;
      }
      

      const Data = [...Users,data]
      setloggedinUser(data);
      setUsers(Data)

      localStorage.setItem('Users', JSON.stringify(Data));
      localStorage.setItem('loggedinUser', JSON.stringify(data));

      navigate('/')
      reset();
      
    }
    
    
    
    
    
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 ">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl">

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white">
            Create Account
          </h1>
          <p className="text-slate-400 mt-2">
            Sign up to get started with us
          </p>
        </div>

        <form 
        onSubmit={handleSubmit(submitdata)}
        className="space-y-5">

          <div>
            <label className="block text-sm text-slate-300 mb-2">
              Full Name
            </label>
            <input
              {...register('name',{
                required:'Name is required',
                minLength:{
                  value:3,
                  message:'Name must contain atleast 3 letters'
                },
                maxLength:{
                  value:10,
                  message:'Name should be less then 10 letters'
                }
              })}
              type="text"
              placeholder="Enter your name"
              className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
            />
          </div>
          {errors.name && <p className='text-red-400'>{errors.name.message}</p>}

          <div>
            <label className="block text-sm text-slate-300 mb-2">
              Email Address
            </label>
            <input
              {...register('email',{
                required:"email is required",
                pattern:{
                    value:/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
                    message:"Please enter valid email"
                }
              })}
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
            />
          </div>
          {errors.email && <p className='text-red-400'>{errors.email.message}</p>}

          <div>
            <label className="block text-sm text-slate-300 mb-2">
              Password
            </label>
            <input
              {...register('password',{
                required:'password is required',
                minLength:{
                  value:6,
                  message:'password must contain atleast 6 letters'
                },
                maxLength:{
                  value:10,
                  message:'password should be less then 10 letters'
                }
              })}
              type="password"
              placeholder="Create a password"
              className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
            />
          </div>
          {errors.password && <p className='text-red-400'>{errors.password.message}</p>}

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 rounded-lg transition duration-300"
          >
            Create Account
          </button>

        </form>

        <p className="text-center text-slate-400 mt-6 text-sm">
          Already have an account?{' '}
          <button className="text-blue-500 cursor-pointer" onClick={()=> navigate('/auth/signin') }>
            Sign In
          </button>
        </p>

      </div>
    </div>
    
  )
}

export default Register
