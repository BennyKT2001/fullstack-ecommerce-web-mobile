import React, { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { getNav } from '../navigation'


const Sidebar = ({ showSidebar, setShowSidebar }) => {
    console.log(showSidebar)

    const { pathname } = useLocation()

    const [allNav, setAllNav] = useState([])

    useEffect(() => {
        const navLinks = getNav('seller') //! This provides a role-based access control for the navigation links.
        setAllNav(navLinks)
    }, [])

    // console.log(allNav)

  const menuItems = [
    // {
    //   name: 'Dashboard',
    //   icon: 'dashboard',
    // //   path: '/'
    // },
    {
      name: 'Orders',
      icon: 'shopping_cart',
    //   path: '/orders'
    },
    {
      name: 'Categories',
      icon: 'category',
    //   path: '/categories'
    },
    {
      name: 'Sellers',
      icon: 'storefront',
    //   path: '/sellers'
    },
    {
      name: 'Analytics',
      icon: 'monitoring',
    //   path: '/analytics'
    }
  ]

  return (
    <div>
        <div onClick={() => setShowSidebar(false)} className={`fixed inset-0 bg-black/30 z-30 lg:hidden transition-opacity duration-300 ${!showSidebar ? 'invisible' : 'visible opacity-100'}`}>

        </div>
        <aside className={`fixed top-0 left-0 w-[260px] h-screen z-40 bg-[#fff] border-r border-[#ece8f5] overflow-y-auto 
                transition-transform duration-300 ${showSidebar ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
                `}
        >

            {/* LOGO */}
            <Link to='/'>
                <div className='flex items-center gap-3 px-5 py-4 mb-8'>
                    <div className=' w-[45px] h-[45px] rounded-xl bg-[#1b2f95] flex items-center 
                        justify-center text-white text-xl'
                    >
                    🛍️
                    </div>

                    <div>
                        <h1 className='text-[20px] font-bold text-[#1b2f95] leading-none font-headline'>
                            BennyCart
                        </h1>

                        <p className='text-[11px] uppercase tracking-[2px] text-[#6b7280] mt-1'>
                            Admin Dashboard
                        </p>
                    </div>
                </div>
            </Link>

            {/* MENU */}
            <nav className='flex-1 flex flex-col gap-4 px-3'>

                {allNav.map((item) => (
        
                    <NavLink key={item.id} to={item.path}
                        className={({ isActive }) =>
                        `flex items-center gap-1 px-5 py-4 hover:pl-4 duration-700 cursor-pointer rounded shadow text-[14px] font-medium

                        ${isActive
                            ? 'bg-[#1b2f95] text-white'
                            : 'text-[#4b5563] hover:bg-[#ebe8f3]'
                        }
                        `
                        }
                    >

                        {({ isActive }) => (
                        <>
                            <div className={`flex items-center gap-2 hover:pl-4 duration-700
                                    ${isActive ? 'text-white' : 'text-[#4b5563] hover:bg-[#ebe8f3]'}
                                        `}
                                    >
                                        <span className={` material-symbols-outlined text-[22px]
                                        ${isActive ? 'text-white' : ''}
                                        `}
                                        >
                                            {item.icon}
                                        </span>

                                        <span className={`${isActive ? 'text-white' : ''}`}>
                                            {item.title}
                                        </span>
                            </div>
                        </>
                        )}

                    </NavLink>

                ))}

            </nav>

            {/* BUTTON */}
            {/* <div className='py-5'>

                <button className=' w-full h-[50px] rounded-xl bg-gradient-to-br from-[#1b2f95] to-[#3749ad] text-white font-semibold text-[14px] flex
                items-center justify-center gap-2 shadow-lg hover:scale-[1.02] transition-all duration-200
                '
                >

                    <span className='material-symbols-outlined text-[20px]'>
                        add
                    </span>

                    <span>
                        Create Listing
                    </span>

                </button>

            </div> */}

            {/* FOOTER */}
            <div className='border-t mb-10 border-[#e5e7eb] pt-5 flex flex-col gap-1'>

                <button className=' flex items-center gap-3 px-4 py-3 rounded-xl 
                    text-[#4b5563] hover:bg-[#ebe8f3] transition-all
                '
                >

                    <span className='material-symbols-outlined'>
                        help
                    </span>

                    <span className='text-[14px] font-medium'>
                        Help Center
                    </span>

                </button>

                <button className='flex items-center gap-3 px-4 py-3 rounded-xl text-red-500
                    hover:bg-red-100 transition-all
                '
                >

                    <span className='material-symbols-outlined'>
                        logout
                    </span>

                    <span className='text-[14px] font-medium'>
                        Logout
                    </span>

                </button>

            </div>

        </aside>
    </div>
  )
}

export default Sidebar