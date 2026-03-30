import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaLinkedin, FaGithub, FaTwitter, FaInstagram } from 'react-icons/fa'

const AdminLogin = () => {
  const [showPassword, setShowPassword] = useState(false)

  const currentYear = new Date().getFullYear() // This will dynamically update the year in the footer.

  const socialLinks = {
    linkedIn: "https://www.linkedin.com/in/benedictkt/",
    github: "https://github.com/BennyKT2001",
    twitter: "https://x.com/BennyKitwa?t=2IcpVRUBIBSuCPLNWEoVg&s=09",
    instagram: "https://www.instagram.com/benedict.kitwa/",
    designedBy: "https://benny-dev.vercel.app/",
  }

  const [state, setState] = useState({
    email: "",
    password: "",
  })

  const inputHandler = (e) => {
    setState({
      ...state,
      [e.target.name]: e.target.value,
    })
  }

  const submitHandler = (e) => {
    e.preventDefault()
    console.log("Form submitted with data:", state)
    alert("Form submitted successfully!")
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
              Please Sign In your account.
            </p>
          </div>

          {/* FORM */}
          <form onSubmit={submitHandler} className="space-y-6 bg-white p-6 rounded-xl shadow-sm">

            <div>
                <div className="flex justify-center">
                    <img src="http://localhost:5173/images/Benny1.png" alt="image" className="w-80 h-80 rounded-full" />
                </div>
            </div>

            {/* EMAIL */}
            <div className="relative">
              <input onChange={inputHandler} value={state.email} type="email" required
                className="peer w-full h-12 px-4 pt-4 bg-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-indigo-200" placeholder=" " name='email' id='email'
              />
              <label htmlFor='email' className="absolute left-4 top-2 text-xs text-gray-500 transition-all
                peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs">
                Email Address
              </label>
            </div>

            {/* PASSWORD */}
            <div className="relative">
              <input onChange={inputHandler} value={state.password} type={showPassword ? "text" : "password"} required name='password' id='password'
                className="peer w-full h-12 px-4 pt-4 pr-10 bg-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-indigo-200" placeholder=""
              />

              {/* FLOAT LABEL */}
              <label htmlFor='password' className="absolute left-4 top-2 text-xs text-gray-500 transition-all
                peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs">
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
            {/* <div className="flex items-center gap-2">
              <input type="checkbox" className="w-4 h-4 accent-indigo-600" />
              <span className="text-xs text-gray-500">
                I agree to the{" "} */}
                {/* <a href="#" className="text-indigo-600 hover:underline">Terms and Conditions</a> */}
                {/* <span className="text-indigo-600 font-medium cursor-pointer hover:underline">
                  Terms & Conditions
                </span>
              </span>
            </div> */}

            {/* BUTTON */}
            <button type="submit"
              className="w-full h-12 rounded-xl text-white font-bold 
              bg-gradient-to-r from-indigo-700 to-indigo-600 
              hover: shadow-lg hover:opacity-95 active:scale-95 transition"
            >
              Sign In
            </button>

            {/* LOGIN */}
            <p className="text-center text-sm text-gray-500 mt-6">
              Don't have an account ?{" "}
              <Link to="/register" className="text-indigo-600 font-semibold hover:underline">
                Sign Up
              </Link>
            </p>

          </form>

        </div>
      </main>

      {/* FOOTER */}
      <footer className="text-center text-xs text-gray-400 py-6">
        &copy; {currentYear} BennyCart Atelier. All rights reserved | Built and Designed by{" "}
        <a href={socialLinks.designedBy} target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-medium hover:underline">
          Benny Kitwa K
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

export default AdminLogin