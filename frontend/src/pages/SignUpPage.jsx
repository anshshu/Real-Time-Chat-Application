import { EyeIcon, EyeOff, Loader, LockIcon, MailIcon, MessageSquare, MessageSquareIcon, User2Icon } from 'lucide-react';
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import AuthImagePattern from '../components/AuthImagePattern.jsx';
import { useAuthStore } from '../store/useAuthStore.js';
const  SignUpPage=()=> {
  const [showPassword,setShowPassword]=useState(false);
  const [formData,setFormData]=useState({
    fullName:"",
    email:"",
    password:"",
  });
  const {signup,isSigningUp}=useAuthStore();
  const validateForm=()=>{
    if(!formData.fullName.trim()) return toast.error("Full name is required");
    if(!formData.email.trim()) return toast.error("Emal is required");
    if(!/\S+@\S+\.\S+/.test(formData.email)) return toast.error("Invalid email format");
    if (!formData.password) return toast.error("Password is required");
    if (formData.password.length < 6) return toast.error("Password must be at least 6 characters");
    return true;
  };
  const handleSubmit=(e)=>{
    e.preventDefault()
    if(validateForm){
      signup(formData);
    }
  }

  return( <div className='min-h-screen grid lg:grid-cols-2'>
    {/* {left side.....} */}
    <div className="flex flex-col justify-center items-center p-6 sm:p-12">
        <div className="w-full max-w-md space-y-8">
          {/* LOGO */}
          <div className="text-center mb-8">
            <div className="flex flex-col items-center gap-2 group">
              <div
                className="size-12 rounded-xl bg-primary/10 flex items-center justify-center 
              group-hover:bg-primary/20 transition-colors"
              >
                <MessageSquareIcon className="size-6 text-primary" />
              </div>
              <h1 className="text-2xl font-bold mt-2">Create Account</h1>
              <p className="text-base-content/60">Get started with your free account</p>
            </div>
          </div>
    <form onSubmit={handleSubmit} className='space-y-6'>
    <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Full Name</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"> 
                  <User2Icon className="size-10 text-base-content/40 " />
                </div>
                <input
                  type="text"
                  className={`input input-bordered w-full pl-10`}
                  placeholder="John Doe"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                />
              </div>
            </div>
            {/* //Email.... */}
            <div className='form-control'>
              <label className='label'>
                <span className='label-text font-medium'>Email</span> </label>
                <div className='relative'>
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <MailIcon className="size-5 text-base-content/40" />
                </div>

                <input
                type='email'
                className={`inpu input-bordered w-full pl-10`}
                value={formData.email}
                placeholder='example@gmail.com'
                onChange={(e)=> setFormData({...formData,email:e.target.value})}
                
                
                />
                </div>
            </div>
            {/* //password.. */}
            <div className="form-control">
              <label className="label">
                <span className="label-text font-medium">Password</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <LockIcon className="size-5 text-base-content/40" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  className={`input input-bordered w-full pl-10`}
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="size-5 text-base-content/40" />
   ): (
                    <EyeIcon className="size-5 text-base-content/40" />
                  )}
                </button>
              </div>
            </div>

                    <button className='btn btn-primary w-full' type='submit' disabled={isSigningUp}>
                      { isSigningUp ?(
                        <>

                        <Loader className='size-5 animate-spin'/>
                    Loading....
                        </>
                    ):(
                      
                      "Create Account.."
                      
                    ) 

                      }


                    </button>

 
    </form>
    <div className="text-center">
            <p className="text-base-content/60">
              Already have an account?{" "}
              <Link to="/login" className="link link-primary">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* right side */}

      <AuthImagePattern className='min-h-screen grid lg:grid-cols-2'
        title="Join our community"
        subtitle="Connect with friends, share moments, and stay in touch with your loved ones."
      />
  </div>
  
  );
};

export default SignUpPage;