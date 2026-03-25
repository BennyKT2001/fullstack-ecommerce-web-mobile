import React from 'react'
import { Link } from 'react-router-dom'

const Register = () => {
  return (
    <div className='min-w-screen min-h-screen bg-[#cdcae9] flex justify-center items-center'>
        <div className='w-[350px] text-[#ffffff] p-2'>
          <div className='bg-[#6f68d1] p-4 rounded-md'>
            <h2 className='text-xl mb-3 font-bold text-[#ffffff]'>
              Welcome To BennyCart
            </h2>
            <p className='text-sm mb-3 text-[#ffffff]'>
              Please enter your details to create an account.
            </p>

            <form className='flex flex-col gap-3'>
              <div className='flex flex-col w-full gap-1 mb-3'>
                <label htmlFor="name" className='text-sm text-[#ffffff]'>Name</label>
                <input type="text" id='name' className='px-3 py-2 outline-none rounded-md border border-slate-700 bg-transparent' placeholder='Enter your name' required />
              </div>

              <div className='flex flex-col w-full gap-1 mb-3'>
                <label htmlFor="email" className='text-sm text-[#ffffff]'>Email</label>
                <input type="email" id='email' className='px-3 py-2 outline-none rounded-md border border-slate-700 bg-transparent' placeholder='Enter your email' required />
              </div>

              <div className='flex flex-col w-full gap-1 mb-3'>
                <label htmlFor="password" className='text-sm text-[#ffffff]'>Password</label>
                <input type="password" id='password' className='px-3 py-2 outline-none rounded-md border border-slate-700 bg-transparent' placeholder='Enter your password' required />
              </div>

              <div className='flex items-center w-full gap-3 mb-3'>
                <input type="checkbox" name='checkbox' id='checkbox'  className='w-4 h-4 accent-[#ffffff] overflow-hidden border border-gray-300 focus:ring-blue-500' required />
                <label htmlFor="checkbox" className='text-sm text-[#ffffff]'>
                  I agree to the <a href="/terms" className='text-[#ffffff] font-bold'>Terms & Conditions</a>
                </label>
              </div>

              <button type='submit' className='w-full bg-slate-800 text-white py-2 rounded-md font-bold transition hover:shadow-blue-300 hover:shadow-lg px-7 mb-3'>
                Register
              </button>

              <div>
                <p className='text-sm text-center text-[#ffffff]'>Or register with</p>
                <div className='flex items-center justify-center gap-3 mt-2'>
                  <button className='flex items-center gap-2 border border-slate-700 rounded-md px-3 py-2 transition hover:shadow-blue-300 hover:shadow-lg'>
                    <img src="Google.png" alt="Google" className='w-5 h-5' />
                  </button>
                  <button className='flex items-center gap-2 border border-slate-700 rounded-md px-3 py-2 transition hover:shadow-blue-300 hover:shadow-lg'>
                    <img src="/assets/facebook.png" alt="Facebook" className='w-5 h-5' />
                    Facebook
                  </button>
                </div>
              </div>

              <div className='flex items-center mb-3 gap-3 justify-center'>
                <p className='text-sm text-center text-[#ffffff] mt-3'>
                  Already have an account? <Link to='/login' className='text-[#ffffff] font-bold underline'>Sign in here</Link>
                </p>
              </div>

            </form>

          </div>
        </div>
    </div>
  )
}

export default Register