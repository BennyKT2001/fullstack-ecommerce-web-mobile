import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Order = () => {

    const [page, setPage] = useState(1);
    const [searchValue, setSearchValue] = useState('');
    const [perPage, setPerPage] = useState(10);

    return (
        <div className="p-8 space-y-8 bg-gray-150 min-h-screen">
            {/* <!-- Header Section --> */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                    <h2 className="text-3xl font-headline font-extrabold text-on-surface tracking-tight">Orders</h2>
                    <p className="text-on-surface-variant font-body mt-1">
                        Total of <span className="font-bold text-blue-600 text-primary">1,240</span> orders processed this month.
                    </p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-5 py-2.5 bg-surface-container-lowest text-on-surface-variant font-bold rounded-xl shadow-md hover:shadow-lg transition-all active:scale-95">
                        <span className="material-symbols-outlined text-lg">file_download</span>
                        Export
                    </button>
                    <button className="flex items-center gap-2 px-5 py-2.5 bg-primary text-on-primary font-bold rounded-xl shadow-md hover:shadow-lg transition-all active:scale-95">
                        <span className="material-symbols-outlined text-lg">add</span>
                        Create Order
                    </button>
                </div>
            </div>
            {/* <!-- Filters Row --> */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
                <div className="relative w-full md:w-80 group">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors">search</span>
                    <input className="w-full pl-12 pr-4 py-3 bg-surface-container-lowest border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/10 custom-shadow transition-all" placeholder="Search orders..." type="text"/>
                </div>
                <div className="flex items-center gap-3 w-full md:w-auto">
                    <div className="relative w-full md:w-35 rounded-xl shadow-md focus:shadow-lg hover:shadow-lg transition-all active:scale-95">
                        <select onChange={(e) => (setPerPage(parseInt(e.target.value)))} className="w-full pl-4 pr-10 py-3 text-center bg-surface-container-lowest border-none rounded-xl text-sm appearance-none focus:ring-2 focus:ring-primary/10 custom-shadow cursor-pointer font-medium text-on-surface-variant">
                            <option value='5'>5</option>
                            <option value='10'>10</option>
                            <option value='20'>20</option>
                            <option value='25'>25</option>
                            <option value='30'>30</option>
                        </select>
                        <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">expand_more</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Order;