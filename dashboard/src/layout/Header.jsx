import React from 'react';

const Header = ({showSidebar, setShowSidebar}) => {
    return (
        <header className="ml-0 lg:ml-[260px] fixed mb-3 top-3 left-3 right-3 h-[65px] z-40 bg-[#f5f2fb] rounded-md shadow-[0_12px_40px_rgba(27,27,33,0.06)]">
            <div className="flex justify-between items-center px-8 py-4 w-full h-[60px]">

                <button className="lg:hidden  w-[40px] h-[40px] shadow-lg p-2 rounded-md justify-center items-center cursor-pointer hover:bg-surface-container-low transition-colors text-on-surface-variant" onClick={() => setShowSidebar(!showSidebar)}>
                    <span className="material-symbols-outlined">menu</span>
                </button>

                {/* <!-- Search Section --> */}
                <div className="flex-1 max-w-xl">
                    <div className="relative flex items-center">
                        <span className="material-symbols-outlined absolute left-4 text-on-surface-variant">search</span>
                        <input className="w-full pl-12 pr-4 py-2.5 bg-surface-container-high border-none rounded-xl text-on-surface bg-gray-200 placeholder:text-on-surface-variant/60 focus:ring-2 focus:ring-primary/20 focus:bg-surface-container-lowest transition-all" placeholder="Search orders, sellers, or products..." type="text"/>
                    </div>
                </div>
                {/* <!-- Trailing Actions --> */}
                <div className="flex items-center gap-4">
                    {/* <button className="p-2 rounded-full hover:bg-surface-container-low transition-colors text-on-surface-variant relative">
                        <span className="material-symbols-outlined">notifications</span>
                        <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full"></span>
                    </button>

                    <button className="p-2 rounded-full hover:bg-surface-container-low transition-colors text-on-surface-variant">
                        <span className="material-symbols-outlined">settings</span>
                    </button> */}

                    <div className="h-8 w-[1px] bg-outline-variant/30 mx-2"></div>
                    <div className="flex items-center gap-3 pl-2">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-bold text-on-surface leading-none">Admin User</p>
                            <p className="text-[11px] text-on-surface-variant font-medium mt-1">Super Admin</p>
                        </div>
                        <img className="h-10 w-10 rounded-full object-cover" src="https://images.unsplash.com/photo-1502685104226-ee32379fefbe?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YWRtaW4lMjB1c2VyJTIwcHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60" alt="User Avatar"/>
                    </div>
                </div>
            </div>
        </header>


    );
};

export default Header;


{/* <div className='ml-0 lg:ml-[260px] fixed top-0 left-0 right-0 h-[95px] bg-[#fff] border-b border-[#ece8f5] flex items-center px-5 z-10'>
            <h1>Header</h1>
        </div> 
        
        bg-surface dark:bg-surface-dim
        */}