import { useNavigate } from "react-router";
import {useForm} from 'react-hook-form'
import { useContext } from 'react';
import { Auth } from '../context/Authcontext';

const Signin = () => {

      const navigate = useNavigate();
      const {handleSubmit,register,reset,formState:{errors}} = useForm({
        mode:'onChange'
      });
      const {Users,setloggedinUser} = useContext(Auth);

      const submitdata = (data) => {
          let user = Users.find((val) => val.email === data.email && val.password === data.password)
          if (!user) {
              alert("Invalid email or password!");
              return;
          }

          setloggedinUser(user);

          localStorage.setItem('loggedinUser',JSON.stringify(user));

          navigate('/');
          reset();
          
          
        }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4 py-10">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl">

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white">
            Welcome Back
          </h1>
          <p className="text-slate-400 mt-2">
            Sign in to continue to your account
          </p>
        </div>

        <form 
        onSubmit={handleSubmit(submitdata)}
        className="space-y-5">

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
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm text-slate-300">
                Password
              </label>
            </div>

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
              placeholder="Enter your password"
              className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white placeholder-slate-500 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
            />
          </div>
          {errors.password && <p className='text-red-400'>{errors.password.message}</p>}


          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 rounded-lg transition duration-300"
          >
            Sign In
          </button>

        </form>

        <p className="text-center text-slate-400 mt-6 text-sm">
          Don't have an account?{' '}
          <button className="text-blue-500 cursor-pointer" onClick={()=> navigate('/auth/register')} >
            Create Account
          </button>
        </p>

      </div>
    </div>
  )
}

export default Signin
