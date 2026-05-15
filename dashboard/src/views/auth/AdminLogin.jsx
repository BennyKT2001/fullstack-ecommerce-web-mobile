import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaLinkedin, FaGithub, FaTwitter, FaInstagram } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux'
import { admin_login, messageClear } from '../../store/Reducers/authReducer'
import { PropagateLoader } from 'react-spinners'
import { toast } from 'react-hot-toast'
// import 'react-toastify/dist/ReactToastify.css'


const AdminLogin = () => {
  const [showPassword, setShowPassword] = useState(false)

  const navigate = useNavigate()

  const currentYear = new Date().getFullYear() // This will dynamically update the year in the footer.

  const socialLinks = {
    linkedIn: "https://www.linkedin.com/in/benedictkt/",
    github: "https://github.com/BennyKT2001",
    twitter: "https://x.com/BennyKitwa?t=2IcpVRUBIBSuCPLNWEoVg&s=09",
    instagram: "https://www.instagram.com/benedict.kitwa/",
    designedBy: "https://benny-dev.vercel.app/",
  }

  //! This will be the login page for the admin. It will contain a form that will be used to login the admin. It will also contain a link to the registration page for the admin. The form will have two input fields, one for the email and one for the password. The form will also have a submit button that will be used to submit the form. When the form is submitted, it will dispatch the admin_login action that will be handled by the authReducer. The admin_login action will make a request to the backend to login the admin. If the login is successful, it will return the user information and set the isAuthenticated state to true. If the login is unsuccessful, it will return an error message and set the isAuthenticated state to false.

  const dispatch = useDispatch()

  const { loader, errorMessage, successMessage } = useSelector((state) => state.auth)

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
    dispatch(admin_login(state))
    // console.log("Form submitted with data:", state)
    // alert("Form submitted successfully!")
  }

  useEffect(() => {
    if(errorMessage) {
      toast.error(errorMessage, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        style: {
          border: '1px solid #f87171',
          padding: '10px',
          color: '#f87171',
          fontWeight: 'bold',
          backgroundColor: '#FFFAEE',
        },
        iconTheme: {
          primary: '#f87171',
          secondary: '#FFFAEE'
        },
      })
      setTimeout(() => {
        dispatch(messageClear());
      }, 20000); //! This will clear the error message after 20 seconds.
    } if (successMessage) {
      toast.success(successMessage, {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        style: {
          border: '1px solid #34d399',
          padding: '10px',
          color: '#34d399',
          fontWeight: 'bold',
          backgroundColor: '#ECFDF5',
        },
        iconTheme: {
          primary: '#34d399',
          secondary: '#ECFDF5'
        },
      })
      setTimeout(() => {
      dispatch(messageClear());
    }, 20000); //! This will clear the success message after 20 seconds.
      navigate("/")
    }
  }, [dispatch, errorMessage, successMessage])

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

          {/* FORM */}
          <form onSubmit={submitHandler} className="space-y-6 bg-white p-6 rounded-xl shadow-sm">

            {/* TITLE */}
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-extrabold text-gray-900 mb-2">
                Welcome To BennyCart
              </h2>
              <p className="text-sm text-gray-500">
                Please Sign In your account.
              </p>
            </div>

            <div>
                <div className="flex justify-center">
                    <img src="http://localhost:5173/images/Benny1.png" alt="image" className="w-50 h-50 rounded-full" />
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

            {/* BUTTON */}
            <button type="submit"
              disabled={loader ? true : false}
              className="w-full h-12 rounded-xl text-white font-bold 
              bg-gradient-to-r from-indigo-700 to-indigo-600 
              hover: shadow-lg hover:opacity-95 active:scale-95 transition"
            >
                {loader ? <PropagateLoader color="#fff" size={8} /> : "Sign In"}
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