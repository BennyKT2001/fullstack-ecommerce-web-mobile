import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaLinkedin, FaGithub, FaTwitter, FaInstagram } from 'react-icons/fa'

const Register = () => {
  const [showPassword, setShowPassword] = useState(false)

  const currentYear = new Date().getFullYear() // This will dynamically update the year in the footer.

  const socialLinks = {
    linkedIn: "https://www.linkedin.com/in/benedictkt/",
    github: "https://github.com/BennyKT2001",
    twitter: "https://x.com/BennyKitwa?t=2IcpVRUBIBSuCPLNWEoVg&s=09",
    instagram: "https://www.instagram.com/benedict.kitwa/",
    designedBy: "https://benny-dev.vercel.app/",
  }

  return (
    <div className="min-h-screen bg-[#fbf8ff] flex flex-col">

      {/* HEADER */}
      <header className="w-full px-6 py-4">
        <h1 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          🛍️ BennyCart
        </h1>
      </header>

      {/* MAIN */}
      <main className="flex-grow flex justify-center px-4 py-10">
        <div className="w-full max-w-md">

          {/* TITLE */}
          <div className="mb-8">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-2">
              Welcome To BennyCart
            </h2>
            <p className="text-sm text-gray-500">
              Please enter your details to create an account.
            </p>
          </div>

          {/* FORM */}
          <form className="space-y-6 bg-white p-6 rounded-xl shadow-sm">

            {/* FULL NAME */}
            <div className="relative">
              <input
                type="text"
                required
                className="peer w-full h-12 px-4 pt-4 bg-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-indigo-200"
                placeholder=" "
              />
              <label className="absolute left-4 top-2 text-xs text-gray-500 transition-all
                peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm
                peer-focus:top-2 peer-focus:text-xs">
                Full Name
              </label>
            </div>

            {/* EMAIL */}
            <div className="relative">
              <input
                type="email"
                required
                className="peer w-full h-12 px-4 pt-4 bg-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-indigo-200"
                placeholder=" "
              />
              <label className="absolute left-4 top-2 text-xs text-gray-500 transition-all
                peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm
                peer-focus:top-2 peer-focus:text-xs">
                Email Address
              </label>
            </div>

            {/* PHONE NUMBER */}
            <div className="relative">
              <input
                type="tel"
                required
                className="peer w-full h-12 px-4 pt-4 bg-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-indigo-200"
                placeholder=" "
              />
              <label className="absolute left-4 top-2 text-xs text-gray-500 transition-all
                peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm
                peer-focus:top-2 peer-focus:text-xs">
                Phone Number
              </label>
            </div>

            {/* PASSWORD */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                className="peer w-full h-12 px-4 pt-4 pr-10 bg-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-indigo-200"
                placeholder=""
              />

              {/* FLOAT LABEL */}
              <label className="absolute left-4 top-2 text-xs text-gray-500 transition-all
                peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm
                peer-focus:top-2 peer-focus:text-xs">
                Password
              </label>

              {/* TOGGLE BUTTON */}
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-gray-500 text-sm"
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>

            {/* TERMS */}
            <div className="flex items-center gap-2">
              <input type="checkbox" className="w-4 h-4 accent-indigo-600" />
              <span className="text-xs text-gray-500">
                I agree to the{" "}
                <span className="text-indigo-600 font-medium cursor-pointer hover:underline">
                  Terms & Conditions
                </span>
              </span>
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              className="w-full h-12 rounded-xl text-white font-bold 
              bg-gradient-to-r from-indigo-700 to-indigo-600 
              shadow-lg hover:opacity-95 active:scale-95 transition"
            >
              Register
            </button>

            {/* DIVIDER */}
            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-gray-200"></div>
              <span className="text-xs text-gray-400 uppercase">OR</span>
              <div className="flex-1 h-px bg-gray-200"></div>
            </div>

            {/* FACEBOOK */}
            <button
              type="button"
              className="w-full h-12 flex items-center justify-center gap-3 
              bg-gray-100 hover:bg-gray-200 rounded-xl transition"
            >
              <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 
                5.373-12 12c0 5.99 4.388 10.954 
                10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 
                1.792-4.669 4.533-4.669 1.312 0 
                2.686.235 2.686.235v2.953H15.83c-1.491 
                0-1.956.925-1.956 1.874v2.25h3.328l-.532 
                3.47h-2.796v8.385C19.612 23.027 
                24 18.062 24 12.073z"/>
              </svg>

              <span className="text-sm font-semibold text-gray-600">
                Or register with Facebook
              </span>
            </button>

          </form>

          {/* LOGIN */}
          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-indigo-600 font-semibold hover:underline">
              Login here
            </Link>
          </p>

        </div>
      </main>

      {/* FOOTER */}
      <footer className="text-center text-xs text-gray-400 py-6">
        &copy; {currentYear} BennyCart Atelier. All rights reserved | Built by{" "}
        <a href={socialLinks.designedBy} target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-medium hover:underline">
          Benny Kitwa
        </a>
        <div className="flex justify-center mt-2 gap-4">
          <a href={socialLinks.linkedIn} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-600 transition">
            <FaLinkedin size={18} /> 
          </a>
          <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-600 transition">
            <FaGithub size={18} /> 
          </a>
          <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-600 transition">
            <FaTwitter size={18} /> 
          </a>
          <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-600 transition">
            <FaInstagram size={18} /> 
          </a>
        </div>
          
      </footer>

    </div>
  )
}

export default Register