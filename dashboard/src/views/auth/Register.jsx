import React from 'react'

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
            </form>

            <p className='text-sm mt-3 text-center text-[#ffffff]'>
              Already have an account? <a href="/login" className='text-[#ffffff] font-bold'>Login</a>
            </p>

          </div>
        </div>
    </div>
  )
}

export default Register