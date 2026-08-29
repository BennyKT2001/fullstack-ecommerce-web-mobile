import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaAnglesDown } from "react-icons/fa6";
import { TbArrowsLeftDown } from "react-icons/tb";
import Pagination from '../Pagination';
import { FaHandHoldingUsd } from "react-icons/fa";
import { GrCurrency } from "react-icons/gr";
import { FaMoneyCheckAlt } from "react-icons/fa";



const Order = () => {

    const [currentPage, setCurrentPage] = useState(1);
    const [searchValue, setSearchValue] = useState('');
    const [perPage, setPerPage] = useState(5);
    const [expandeOrder, setExpandeOrder] = useState(false);
    // const [state, setState] = useState(true);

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
                <div className="flex items-center gap-3">
                    <button className="flex bg-white items-center gap-2 px-5 py-2.5 bg-surface-container-lowest text-on-surface-variant font-bold rounded-xl shadow-md hover:shadow-lg transition-all active:scale-95">
                        <span className="material-symbols-outlined text-lg">file_download</span>
                        Export
                    </button>
                    <button className="flex bg-blue-800 items-center text-white gap-2 px-5 py-2.5 bg-primary text-on-primary font-bold rounded-xl shadow-md hover:shadow-lg transition-all active:scale-95">
                        <span className="material-symbols-outlined text-lg">add</span>
                        Create Order
                    </button>
                </div>
            </div>
            {/* <!-- Filters Row --> */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
                <div className="relative w-full md:w-80 group">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors">search</span>
                    <input className="w-full pl-12 bg-white pr-4 py-3 bg-surface-container-lowest border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/10 custom-shadow transition-all" placeholder="Search orders..." type="text"/>
                </div>
                <div className="flex bg-white items-center gap-3 w-full md:w-auto">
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

            {/* <!-- Data Table Container for Orders --> */}
            <div className="bg-surface-container-lowest rounded-xl bg-white overflow-hidden custom-shadow">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        {/* <!-- Table Header --> */}
                        <thead>
                            <tr className="bg-blue-800 text-white">
                                <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-widest border-b border-outline-variant/10">Order ID</th>
                                <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-widest border-b border-outline-variant/10">Customer</th>
                                <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-widest border-b border-outline-variant/10">Price</th>
                                <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-widest border-b border-outline-variant/10">Payment Status</th>
                                <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-widest border-b border-outline-variant/10">Order Status</th>
                                <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-widest border-b border-outline-variant/10 text-right">Actions</th>
                                <th className="px-6 py-4 text-xs font-bold text-on-surface-variant uppercase tracking-widest border-b border-outline-variant/10">Customer Orders</th>
                            </tr>
                        </thead>
                        {/* <!-- Table Body --> */}
                        <tbody className="divide-y divide-outline-variant/5">
                            {/* <!-- Row 1 --> */}
                            <tr className="hover:bg-gray-200 transition-colors group">
                                <td className="px-6 py-5">
                                    <span className="font-headline font-bold text-on-surface">#ORD-94021</span>
                                </td>
                                <td className="px-6 py-5">
                                    <div className="flex items-center gap-3">
                                        {/* <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container font-bold text-xs">
                                            AS
                                        </div> */}
                                        <div>
                                            <p className="text-sm font-semibold text-on-surface">Alex Sterling</p>
                                            <p className="text-xs text-on-surface-variant">alex.s@example.com</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-5">
                                    <span className="font-headline font-bold text-primary">ZAR 249.99</span>
                                </td>
                                <td className="px-6 py-5">
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-green-100 text-green-800">
                                        Completed
                                    </span>
                                </td>
                                <td className="px-6 py-5">
                                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-800">
                                        Delivered
                                    </span>
                                </td>
                                <td className="px-6 py-5 text-right">
                                    <div className="flex items-center justify-center gap-2 opacity-100 transition-opacity">
                                        <Link to="" className="p-2 text-on-surface-variant hover:text-primary hover:bg-primary/10 rounded-lg transition-all">
                                            <span className="material-symbols-outlined text-lg">visibility</span>
                                        </Link>
                                        {/* <button className="p-2 text-on-surface-variant hover:text-primary hover:bg-primary/10 rounded-lg transition-all">
                                            <span className="material-symbols-outlined text-lg">more_vert</span>
                                        </button> */}
                                    </div>
                                </td>
                                <td className="px-6 py-5 text-left">
                                    <div className="flex items-center justify-center gap-2 opacity-100 transition-opacity">
                                        <button onClick={() => setExpandeOrder(!expandeOrder)} className="p-2 items-center text-on-surface-variant cursor-pointer hover:text-primary hover:bg-primary/10 rounded-lg transition-all">
                                            <TbArrowsLeftDown className="text-3xl items-center text-gray-600 hover:text-primary transition-colors" />
                                        </button>
                                    </div>
                                </td>
                            </tr>

                            {expandeOrder && (
                                    <tr className="border-b border-outline-variant/10 bg-blue-100 hover:bg-surface-container-low/30 transition-colors">

                                        <td className="px-6 py-5">
                                            <span className="font-headline font-bold text-on-surface">
                                                #ORD-94021-SELLER-01
                                            </span>
                                        </td>

                                        <td className="px-6 py-5">
                                            <div>
                                                <p className="text-sm font-semibold text-on-surface">
                                                    TechWorld Store
                                                </p>
                                                <p className="text-xs text-on-surface-variant">
                                                    Seller Order
                                                </p>
                                            </div>
                                        </td>

                                        <td className="px-6 py-5">
                                            <span className="font-headline font-bold text-primary">
                                                ZAR 120.00
                                            </span>
                                        </td>

                                        <td className="px-6 py-5">
                                            <span className="inline-flex px-2.5 py-1 rounded-full text-xs font-bold bg-green-100 text-green-800">
                                                Completed
                                            </span>
                                        </td>

                                        <td className="px-6 py-5">
                                            <span className="inline-flex px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-800">
                                                Delivered
                                            </span>
                                        </td>

                                        <td className="px-6 py-5 text-right">
                                            {/* <div className="flex items-center justify-center gap-2 opacity-100 transition-opacity">
                                                <Link to="" className="p-2 text-on-surface-variant hover:text-primary hover:bg-primary/10 rounded-lg transition-all">
                                                    <span className="material-symbols-outlined text-lg">visibility</span>
                                                </Link>
                                            </div> */}
                                        </td>

                                        <td>

                                        </td>

                                    </tr>
                                )}

                            {/* <!-- Row 2 --> */}
                            <tr className="hover:bg-gray-200 transition-colors group">
                                <td className="px-6 py-5">
                                    <span className="font-headline font-bold text-on-surface">#ORD-94022</span>
                                </td>
                                <td className="px-6 py-5">
                                    <div className="flex items-center gap-3">
                                        {/* <div className="w-8 h-8 rounded-full bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed-variant font-bold text-xs">
                                            MJ
                                        </div> */}
                                        <div>
                                            <p className="text-sm font-semibold text-on-surface">Marcus Jensen</p>
                                            <p className="text-xs text-on-surface-variant">m.jensen@example.com</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-5">
                                    <span className="font-headline font-bold text-primary">ZAR 1,120.00</span>
                                </td>
                                <td className="px-6 py-5">
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-green-100 text-green-800">
                                        Completed
                                    </span>
                                </td>
                                <td className="px-6 py-5">
                                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-surface-container-highest text-orange-800 bg-orange-100 text-on-surface-variant">
                                        Pending
                                    </span>
                                </td>
                                <td className="px-6 py-5 text-right">
                                    <div className="flex items-center justify-center gap-2 opacity-100 transition-opacity">
                                        <Link to="" className="p-2 text-on-surface-variant hover:text-primary hover:bg-primary/10 rounded-lg transition-all">
                                            <span className="material-symbols-outlined text-lg">visibility</span>
                                        </Link>
                                        {/* <button className="p-2 text-on-surface-variant hover:text-primary hover:bg-primary/10 rounded-lg transition-all">
                                            <span className="material-symbols-outlined text-lg">more_vert</span>
                                        </button> */}
                                    </div>
                                </td>
                                <td className="px-6 py-5 text-left">
                                    <div className="flex items-center justify-center gap-2 opacity-100 transition-opacity">
                                        <Link to="" className="p-2 items-center text-on-surface-variant hover:text-primary hover:bg-primary/10 rounded-lg transition-all">
                                            <TbArrowsLeftDown className="text-3xl items-center text-gray-600 hover:text-primary transition-colors" />
                                        </Link>
                                    </div>
                                </td>
                                </tr>
                            {/* <!-- Row 3 --> */}
                            <tr className="hover:bg-gray-200 transition-colors group">
                                <td className="px-6 py-5">
                                    <span className="font-headline font-bold text-on-surface">#ORD-94023</span>
                                </td>
                                <td className="px-6 py-5">
                                    <div className="flex items-center gap-3">
                                        {/* <div className="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center text-on-primary-fixed-variant font-bold text-xs">
                                        LH</div> */}
                                        <div>
                                            <p className="text-sm font-semibold text-on-surface">Linda Hsu</p>
                                            <p className="text-xs text-on-surface-variant">linda.hsu@web.com</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-5">
                                    <span className="font-headline font-bold text-primary">ZAR 45.50</span>
                                </td>
                                <td className="px-6 py-5">
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-error-container text-red-800 bg-red-100 text-on-error-container">
                                        Failed
                                    </span>
                                </td>
                                <td className="px-6 py-5">
                                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-error-container/30 text-red-800 bg-red-50 text-error">
                                        Cancelled
                                    </span>
                                </td>
                                <td className="px-6 py-5 text-right">
                                    <div className="flex items-center justify-center gap-2 opacity-100 transition-opacity">
                                        <Link to="" className="p-2 text-on-surface-variant hover:text-primary hover:bg-primary/10 rounded-lg transition-all">
                                            <span className="material-symbols-outlined text-lg">visibility</span>
                                        </Link>
                                        {/* <button className="p-2 text-on-surface-variant hover:text-primary hover:bg-primary/10 rounded-lg transition-all">
                                            <span className="material-symbols-outlined text-lg">more_vert</span>
                                        </button>*/}
                                    </div>
                                </td>
                                <td className="px-6 py-5 text-left">
                                    <div className="flex items-center justify-center gap-2 opacity-100 transition-opacity">
                                        <Link to="" className="p-2 items-center text-on-surface-variant hover:text-primary hover:bg-primary/10 rounded-lg transition-all">
                                            <TbArrowsLeftDown className="text-3xl items-center text-gray-600 hover:text-primary transition-colors" />
                                        </Link>
                                    </div>
                                </td>
                            </tr>
                            {/* <!-- Row 4 --> */}
                            <tr className="hover:bg-gray-200 transition-colors group">
                                <td className="px-6 py-5">
                                    <span className="font-headline font-bold text-on-surface">#ORD-94024</span>
                                </td>
                                <td className="px-6 py-5">
                                    <div className="flex items-center gap-3">
                                        {/* <div className="w-8 h-8 rounded-full bg-secondary-fixed-dim flex items-center justify-center text-on-secondary-fixed-variant font-bold text-xs">
                                            BT
                                        </div> */}
                                        <div>
                                            <p className="text-sm font-semibold text-on-surface">Ben Thompson</p>
                                            <p className="text-xs text-on-surface-variant">ben.t@corp.net</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-5">
                                    <span className="font-headline font-bold text-primary">ZAR 18.90</span>
                                </td>
                                <td className="px-6 py-5">
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-green-100 text-green-800">
                                        Completed
                                    </span>
                                </td>
                                <td className="px-6 py-5">
                                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-800">
                                        Delivered
                                    </span>
                                </td>
                                <td className="px-6 py-5 text-right">
                                    <div className="flex items-center justify-center gap-2 opacity-100 transition-opacity">
                                        <Link to="" className="p-2 text-on-surface-variant hover:text-primary hover:bg-primary/10 rounded-lg transition-all">
                                            <span className="material-symbols-outlined text-lg">visibility</span>
                                        </Link>
                                        {/* <Link to="" className="p-2 text-on-surface-variant hover:text-primary hover:bg-primary/10 rounded-lg transition-all">
                                            <span className="material-symbols-outlined text-lg">more_vert</span>
                                        </Link> */}
                                    </div>
                                </td>
                                <td className="px-6 py-5 text-left">
                                    <div className="flex items-center justify-center gap-2 opacity-100 transition-opacity">
                                        <Link to="" className="p-2 items-center text-on-surface-variant hover:text-primary hover:bg-primary/10 rounded-lg transition-all">
                                            <TbArrowsLeftDown className="text-3xl items-center text-gray-600 hover:text-primary transition-colors" />
                                        </Link>
                                    </div>
                                </td>
                            </tr>
                            {/* <!-- Row 5 --> */}
                            <tr className="hover:bg-gray-200 border-b border-outline-variant transition-colors group">
                                <td className="px-6 py-5">
                                    <span className="font-headline font-bold text-on-surface">#ORD-94025</span>
                                </td>
                                <td className="px-6 py-5">
                                    <div className="flex items-center gap-3">
                                        {/* <div className="w-8 h-8 rounded-full bg-secondary-fixed-dim flex items-center justify-center text-on-secondary-fixed-variant font-bold text-xs">
                                            SP
                                        </div> */}
                                        <div>
                                            <p className="text-sm font-semibold text-on-surface">Sarah Parker</p>
                                            <p className="text-xs text-on-surface-variant">s.parker@mail.com</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-5">
                                    <span className="font-headline font-bold text-primary">ZAR 156.45</span>
                                </td>
                                <td className="px-6 py-5">
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-green-100 text-green-800">
                                        Completed
                                    </span>
                                </td>
                                <td className="px-6 py-5">
                                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-secondary-fixed text-gray-800 bg-gray-200 text-on-secondary-fixed-variant">
                                        Shipped
                                    </span>
                                </td>
                                <td className="px-6 py-5 text-right">
                                    <div className="flex items-center justify-center gap-2 opacity-100 transition-opacity">
                                        <Link to="" className="p-2 text-on-surface-variant hover:text-primary hover:bg-primary/10 rounded-lg transition-all">
                                            <span className="material-symbols-outlined text-lg">visibility</span>
                                        </Link>
                                        {/* <Link to="" className="p-2 text-on-surface-variant hover:text-primary hover:bg-primary/10 rounded-lg transition-all">
                                            <FaAnglesDown className="text-3xl text-gray-600 hover:text-primary transition-colors" />
                                        </Link> */}
                                    </div>
                                </td>
                                <td className="px-6 py-5 text-left">
                                    <div className="flex items-center justify-center gap-2 opacity-100 transition-opacity">
                                        <Link to="" className="p-2 items-center text-on-surface-variant hover:text-primary hover:bg-primary/10 rounded-lg transition-all">
                                            <TbArrowsLeftDown className="text-2xl items-center text-gray-600 hover:text-primary transition-colors" />
                                        </Link>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <Pagination pageNumber={currentPage} setPageNumber={setCurrentPage} totalItems={100} perPage={perPage} showItem={2} />
            </div>

            {/* <!-- Dashboard Insights Widget Section --> */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <div className="bg-white p-6 rounded-xl custom-shadow shadow-xl/30 flex items-start gap-4">
                    <div className="p-3 bg-blue-100 rounded-xl text-primary">
                        <span className="material-symbols-outlined text-3xl">trending_up</span>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-on-surface-variant mb-1">Average Order Value</p>
                        <h3 className="text-2xl font-headline font-extrabold text-on-surface">ZAR 128.40</h3>
                        <p className="text-xs text-green-600 font-bold mt-1 flex items-center gap-1">
                            <span className="material-symbols-outlined text-sm">arrow_upward</span> 12% vs last month
                        </p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl custom-shadow shadow-xl/30 flex items-start gap-4">
                    <div className="p-3 bg-[#F0E68C] rounded-xl text-tertiary">
                        <span className="material-symbols-outlined text-3xl">hourglass_empty</span>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-on-surface-variant mb-1">Pending Fulfillment</p>
                        <h3 className="text-2xl font-headline font-extrabold text-on-surface">42</h3>
                        <p className="text-xs text-on-surface-variant font-medium mt-1">Requires attention today</p>
                    </div>
                </div>
                <div className="bg-blue-800 p-6 rounded-xl shadow-xl/30 shadow-primary/20 flex items-start gap-4 text-on-primary overflow-hidden relative">
                    <div className="relative z-10">
                        <p className="text-sm font-medium text-amber-50 opacity-80 mb-1">Net Revenue</p>
                        <h3 className="text-2xl font-headline text-white font-extrabold">ZAR 84,392.00</h3>
                        <p className="text-xs font-medium text-white opacity-80 mt-1">Updated 5 mins ago</p>
                    </div>
                    <div className="absolute -right-4 -bottom-4 opacity-10">
                        {/* <span className="material-symbols-outlined text-9xl">payments</span> */}
                        <FaMoneyCheckAlt className="text-9xl text-amber-50" />
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Order;