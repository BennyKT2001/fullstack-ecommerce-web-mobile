import React from 'react'
import { Link } from 'react-router-dom'

const Register = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#e9e7f7] px-4">

      <div className="w-full max-w-md bg-white rounded-xl shadow-md p-6">

        {/* Logo / Title */}
        <div className="mb-6">
          <h1 className="text-lg font-semibold flex items-center gap-2 text-gray-700">
            🛍️ BennyCart
          </h1>
        </div>

        {/* Heading */}
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Welcome To BennyCart
        </h2>
        <p className="text-sm text-gray-500 mb-6">
          Please enter your details to create an account.
        </p>

        {/* Form */}
        <form className="space-y-4">

          {/* Full Name */}
          <div>
            <label className="text-xs font-semibold text-gray-500">
              FULL NAME
            </label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full mt-1 px-4 py-3 rounded-md bg-gray-100 outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-xs font-semibold text-gray-500">
              EMAIL ADDRESS
            </label>
            <input
              type="email"
              placeholder="email@example.com"
              className="w-full mt-1 px-4 py-3 rounded-md bg-gray-100 outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-xs font-semibold text-gray-500">
              PASSWORD
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full mt-1 px-4 py-3 rounded-md bg-gray-100 outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* Checkbox */}
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <input type="checkbox" className="accent-indigo-600" />
            <span>
              I agree to the{" "}
              <a href="#" className="text-indigo-600 font-medium">
                Terms & Conditions
              </a>
            </span>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-md text-white font-semibold 
            bg-gradient-to-br from-indigo-600 to-indigo-700 
            hover:opacity-90 transition"
          >
            Register
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 my-4">
            <div className="flex-1 h-px bg-gray-300"></div>
            <span className="text-gray-400 text-sm">OR</span>
            <div className="flex-1 h-px bg-gray-300"></div>
          </div>

          {/* Social Button */}
          <button
            type="button"
            className="w-full flex items-center justify-center gap-2 bg-gray-200 py-3 rounded-md text-gray-700 font-medium hover:bg-gray-300 transition"
          >
            <img
              src="/assets/facebook.png"
              alt="facebook"
              className="w-5 h-5"
            />
            Or register with Facebook
          </button>

          {/* Login Link */}
          <p className="text-center text-sm text-gray-600 mt-4">
            Already have an account?{" "}
            <Link to="/login" className="text-indigo-600 font-medium">
              Login here
            </Link>
          </p>

        </form>

        {/* Footer */}
        <div className="text-center text-xs text-gray-400 mt-8 space-y-2">
          <p>© 2024 BennyCart Atelier. All rights reserved.</p>
          <div className="flex justify-center gap-4">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Help Center</a>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Register