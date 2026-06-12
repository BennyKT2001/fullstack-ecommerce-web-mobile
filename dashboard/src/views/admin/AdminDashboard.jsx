import React from 'react';
import { FaUserAstronaut, FaUsers } from "react-icons/fa";
import { TiShoppingCart } from "react-icons/ti";
import { BsCalendar2Date } from "react-icons/bs";
import { MdOutlinePayment } from "react-icons/md";
import { AiFillProduct } from "react-icons/ai";

const AdminDashboard = () => {
    return (
        <div className="p-8 space-y-8 bg-gray-150 min-h-screen">
            {/* <!-- Page Header --> */}
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-extrabold tracking-tight text-on-surface">Dashboard Overview</h2>
                    <p className="text-on-surface-variant mt-1">Performance tracking and live operations.</p>
                </div>
                <div className="flex gap-3">
                    <div className="flex items-center bg-surface-container-lowest px-4 py-2 rounded-xl shadow-sm text-sm   font-medium text-on-surface">
                        {/* <span className="material-symbols-outlined text-primary mr-2">calendar_today</span> */}
                        <BsCalendar2Date className="text-primary mr-2" />
                        June 09 - June 10, 2026
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {/* <!-- TOTAL SALES --> */}
                <div className="bg-surface-container-lowest p-2 rounded-xl shadow-lg duration-700 transition-shadow border border-outline-variant/10 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        {/* <span className="material-symbols-outlined">payments</span> */}
                        <MdOutlinePayment className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Total Sales</p>
                        <h4 className="text-xl font-extrabold text-on-surface">R 124,500</h4>
                    </div>
                </div>
                {/* <!-- TOTAL PRODUCTS --> */}
                <div className="bg-surface-container-lowest p-2 rounded-xl shadow-lg border border-outline-variant/10 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        {/* <span className="material-symbols-outlined">inventory_2</span> */}
                        <AiFillProduct className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">
                            Total Products
                        </p>
                        <h4 className="text-xl font-extrabold text-on-surface">1,240</h4>
                    </div>
                </div>
                {/* <!-- TOTAL SELLERS --> */}
                <div className="bg-surface-container-lowest p-2 rounded-xl shadow-lg border border-outline-variant/10 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        {/* <span className="material-symbols-outlined">group</span> */}
                        <FaUsers className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Total Sellers</p>
                        <h4 className="text-xl font-extrabold text-on-surface">85</h4>
                    </div>
                </div>
                {/* <!-- TOTAL ORDERS --> */}
                <div className="bg-surface-container-lowest p-2 rounded-xl shadow-lg border border-outline-variant/10 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        {/* <span className="material-symbols-outlined">shopping_cart</span> */}
                        <TiShoppingCart className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Total Orders</p>
                        <h4 className="text-xl font-extrabold text-on-surface">R 45,200</h4>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;