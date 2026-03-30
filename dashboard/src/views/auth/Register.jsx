import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaLinkedin, FaGithub, FaTwitter, FaInstagram } from 'react-icons/fa'

const Register = () => {
  const [showPassword, setShowPassword] = useState(false)

  // Defining state for form fields
  const [state, setState] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  })

  // Function to handle form input changes
  const inputHandler = (e) => {
    setState({
      ...state,
      [e.target.name]: e.target.value, // This will update the specific field in the state based on the input's name attribute.
    })
  }

  // function to handle form submission
  const submitHandler = (e) => {
    e.preventDefault() // This prevents the default form submission behavior which would cause a page reload.

    //! The form validation will perform logic to handle registration and login (with email format, password strength, etc.) to send the form data to the backend server.
    // Check if any of the form fields are empty
    if (state.name === "" || state.email === "" || state.phone === "" || state.password === "") {
      alert("Please fill in all the fields")
      return
    }
    
    console.log("Form submitted with data:", state)
    alert("Form submitted successfully!")
  }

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
          <form onSubmit={submitHandler} className="space-y-6 bg-white p-6 rounded-xl shadow-sm">

            {/* FULL NAME */}
            <div className="relative">
              <input onChange={inputHandler} value={state.name} type="text" required
                className="peer w-full h-12 px-4 pt-4 bg-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-indigo-200" placeholder=" " name='name' id='name'
              />
              <label htmlFor='name' className="absolute left-4 top-2 text-xs text-gray-500 transition-all
                peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs">
                Full Name
              </label>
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

            {/* PHONE NUMBER */}
            <div className="relative">
              <input onChange={inputHandler} value={state.phone} type="tel" required
                className="peer w-full h-12 px-4 pt-4 bg-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-indigo-200" placeholder=" " name='phone' id='phone'
              />
              <label htmlFor='phone' className="absolute left-4 top-2 text-xs text-gray-500 transition-all
                peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs">
                Phone Number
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
            <button type="submit"
              className="w-full h-12 rounded-xl text-white font-bold 
              bg-gradient-to-r from-indigo-700 to-indigo-600 
              hover: shadow-lg hover:opacity-95 active:scale-95 transition"
            >
              Sign Up
            </button>

            {/* DIVIDER */}
            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-gray-200"></div>
              <span className="text-xs text-gray-400 uppercase">OR</span>
              <div className="flex-1 h-px bg-gray-200"></div>
            </div>

            <div className="grid grid-cols-2 gap-3">
  
              {/* FACEBOOK */}
              <button
                type="button"
                className="h-12 flex items-center justify-center gap-2 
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
                <span className="text-sm font-semibold text-gray-600">Facebook</span>
              </button>

              {/* GOOGLE */}
              <button type="button"
                className="h-12 flex items-center justify-center gap-2 
                bg-gray-100 hover:bg-gray-200 rounded-xl transition"
              >
                <svg className="w-5 h-5" viewBox="0 0 48 48">
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.01 1.53 7.39 2.82l5.46-5.32C33.64 3.99 29.27 2 24 2 14.98 2 7.26 7.94 4.28 16.26l6.64 5.16C12.49 14.36 17.74 9.5 24 9.5z"/>
                  <path fill="#4285F4" d="M46.1 24.55c0-1.64-.15-3.21-.43-4.73H24v9h12.5c-.54 2.9-2.2 5.36-4.7 7.02l7.18 5.59C43.98 37.39 46.1 31.53 46.1 24.55z"/>
                  <path fill="#FBBC05" d="M10.92 28.42A14.5 14.5 0 019.5 24c0-1.54.27-3.03.76-4.42l-6.64-5.16A23.94 23.94 0 002 24c0 3.87.93 7.52 2.62 10.58l6.3-6.16z"/>
                  <path fill="#34A853" d="M24 46c6.48 0 11.92-2.13 15.9-5.78l-7.18-5.59c-2 1.35-4.56 2.15-8.72 2.15-6.26 0-11.51-4.86-13.08-11.92l-6.3 6.16C7.26 40.06 14.98 46 24 46z"/>
                </svg>
                <span className="text-sm font-semibold text-gray-600">Google</span>
                </button>

            </div>

            {/* LOGIN */}
            <p className="text-center text-sm text-gray-500 mt-6">
              Already have an account ?{" "}
              <Link to="/login" className="text-indigo-600 font-semibold hover:underline">
                Sign In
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

export default Register