import React from 'react';
import { FaUserAstronaut, FaUsers } from "react-icons/fa";
import { TiShoppingCart } from "react-icons/ti";
import { BsCalendar2Date } from "react-icons/bs";
import { MdOutlinePayment } from "react-icons/md";
import { AiFillProduct } from "react-icons/ai";
import Chart from 'react-apexcharts';
import { Link, Links } from 'react-router-dom';

const AdminDashboard = () => {

    // Sample data for the performance graph
    const state = {
        series : [
            {
                name: 'Orders',
                data: [10, 15, 8, 20, 25, 30, 18, 22, 28, 12, 20, 35]
            },
            {
                name: 'Revenue',
                data: [9, 12, 6, 18, 22, 27, 15, 20, 25, 10, 18, 30]
            },
            {
                name: 'Sellers',
                data: [6, 10, 4, 12, 18, 22, 10, 15, 20, 8, 12, 25]
            }
        ],
        options : {
            colors: ['#1E90FF', '#28a745', '#ffc107'],
            plotOptions: {
                radius: 30,
            },
            chart: {
                background: 'transparent',
                toolbar: {
                    show: true,
                     tools: {
                        download: true,
                        selection: true,
                        zoom: true,
                        zoomin: true,
                        zoomout: true,
                        pan: true,
                        reset: true,

                    }
                }
        },
            dataLabels: {
                enabled: false,
            },
            stroke: {
                curve: 'smooth',
                show: true,
                lineCap: 'butt',
                color: '#9e9e9e',
                dashArray: 0,
            },
            xaxis: {
                categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            },
            legend: {
                position: 'top',
                horizontalAlign: 'right',
                floating: true,
                offsetY: -25,
                offsetX: -5
            },
            responsive: [{
                breakpoint: 600,
                yaxis: {
                    categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                },
                options: {
                    chart: {
                        height: 300
                    },
                    legend: {
                        position: 'bottom',
                        offsetX: 0,
                        offsetY: 0
                    },
                    plotOptions: {
                        bar: {
                            horizontal: true,
                        }
                    }
                }
            }],
             tooltip: {
                theme: 'dark',
                marker: {
                    show: true,
                    radius: 3
                }
             }
        }
    }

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

            {/* <!-- Row 1: Performance Bento flex flex-col --> */}
            <div className="grid grid-cols-1 md:grid-cols-2 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 lg:grid-cols-3 gap-6">

                {/* <!-- Large Performance Graph --> */}
                <div className="lg:col-span-2 bg-surface-container-lowest p-6 rounded-xl shadow-sm relative overflow-hidden group hover:shadow-lg transition-shadow">
                    <div className="flex justify-between items-start mb-8">
                        <div>
                            <h3 className="font-headline text-lg font-bold">Performance Trends</h3>
                            <p className="text-sm text-on-surface-variant">Daily transaction volume &amp; revenue growth</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="flex items-center gap-1 text-[11px] font-bold text-green-600 bg-green-50 px-2 py-1 rounded-lg">
                                <span className="material-symbols-outlined text-xs">trending_up</span> +12.5%
                            </span>
                        </div>
                    </div>
                    {/* <!-- Simplified Visual Representation of a Bar Graph --> */}
                    <div className="flex flex-col lg:flex-row lg:items-end mt-1 items-end justify-between h-[400px] gap-3">
                    
                        <div className="flex-1 bg-gray-300 h-[400px] justify-between rounded-t-lg">
                            {/* <!-- Bar Graph with Apex Charts --> */}
                            <Chart options={state.options} series={state.series} type='bar' height='100%'/>
                        </div>

                        {/* Sample of the bar graph */}
                        {/* <div className="flex-1 bg-gray-300 rounded-t-lg" style={{ height: '45%' }} />
                        <div className="flex-1 bg-gray-300 rounded-t-lg" style={{ height: '75%' }} />
                        <div className="flex-1 bg-gray-300 rounded-t-lg" style={{ height: '90%' }} />
                        <div className="flex-1 bg-blue-600 rounded-t-lg" style={{ height: '50%' }} />
                        <div className="flex-1 bg-gray-300 rounded-t-lg" style={{ height: '55%' }} />
                        <div className="flex-1 bg-gray-300 rounded-t-lg" style={{ height: '80%' }} />
                        <div className="flex-1 bg-gray-300 rounded-t-lg" style={{ height: '35%' }} /> */}

                    </div>

                    {/* <div className="flex justify-between mt-4 text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">
                        <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                    </div> */}

                </div>

                {/* <!-- Chat/Messages Widget --> */}
                <div className="bg-surface-container-low rounded-xl flex flex-col overflow-hidden shadow-sm border  border-outline-variant/10 transition-shadow hover:shadow-lg">
                    <div className="p-6 bg-surface-container-lowest border-b border-outline-variant/10 flex justify-between items-center">
                        <h3 className="font-headline font-bold">Recent Messages</h3>
                        <span className="bg-primary text-on-primary text-[10px] px-2 py-0.5 rounded-full">4 New</span>
                    </div>

                    {/* <!-- Message List --> */}
                    <div className="flex-1 p-4 space-y-4 overflow-y-auto max-h-[300px]">

                            {/* <!-- Message Item --> */}
                            <div className="flex gap-3 hover:bg-surface-container-lowest p-2 rounded-xl transition-colors cursor-pointer group">
                                <div className="relative flex-shrink-0">
                                    <img className="w-10 h-10 rounded-full object-cover" data-alt="Close up portrait of a smiling female customer support representative in a bright office environment. She is wearing a light-toned headset and looks professional and approachable, set against a backdrop of indigo brand colors and modern furniture." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDu08HpCIG513Pjvcp-onhzo_-G_TlzqXzfOwT7vgl7Ui0lSNaaXJI3gZVMAUGeJp8mUm2xJnnoxEGQydEczF9g7MmFrQZnIpUpTIDeboWORp0mxd8GhmAIxnV8Vr3e01wYHRWTHLDPBxuaaaM5g407EoRXf3oGCBNGNpouN1bA8OMh9oxLYFN_zLLWOeC5Mi3JAa3harLlH4nsqliq1U2T2QR4y6HslBzpchEAJITNxmGEz3LMcwmTnV1O8SXROMo7GiwWtYGUu_tC"/>

                                        <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-surface-container-low rounded-full"></span>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-baseline">
                                        <Link>
                                            <p className="text-sm font-bold truncate">User 1</p>
                                        </Link>
                                        <time>
                                            <span className="text-[10px] text-on-surface-variant">2m ago</span>
                                        </time>
                                    </div>
                                    <p className="text-xs text-on-surface-variant truncate">Dear Benny Kitwa, I'am reaching out regarding...</p>
                                </div>
                            </div>
                            {/* <!-- Message Item --> */}
                            <div className="flex gap-3 hover:bg-surface-container-lowest p-2 rounded-xl transition-colors cursor-pointer group">
                                <div className="relative flex-shrink-0">
                                    <img className="w-10 h-10 rounded-full object-cover" data-alt="A portrait of a male vendor with a warm smile, wearing a casual denim shirt. He represents a professional seller on the BennyCart platform. The scene is shot with a shallow depth of field in a clean, brightly lit workshop with subtle blue-toned lighting in the shadows." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAk0b_VK9ywalcI4YR_fGQ182VvuLQQtl2-DvKTd9mQCwA3QLs9tir5XxxU88K4n_gtwMhCbCa5sDkgBgs0R8xaW3Oa0qVtD4G294CgA1RG7ZvORk5XwBIl5-h-HC4GgZr169IR3Lt_Gs7BBvduo-D56ZsxyADzaHoVO10RaEQwJ-QCRhjCk0LvbrBXP6EoCpKUAcqe51QvI3ToY7a7b_8zJ6l_lXZSegk-OgMo8VVWUsEHMKhsTbD6LKA3OLKQmcIT4FOXOnh64QEE"/>

                                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-surface-container-low rounded-full"></span>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-baseline">
                                        <Link>
                                            <p className="text-sm font-bold truncate">User 2 </p>
                                        </Link>
                                        <time>
                                            <span className="text-[10px] text-on-surface-variant">1h ago</span>
                                        </time>
                                    </div>
                                    <p className="text-xs text-on-surface-variant truncate">Dear Kitwa, Please note that I have updated the stock for the...</p>
                                </div>
                            </div>
                            {/* <!-- Message Item --> */}
                            <div className="flex gap-3 hover:bg-surface-container-lowest p-2 rounded-xl transition-colors cursor-pointer group">
                                <div className="relative flex-shrink-0">
                                    <img className="w-10 h-10 rounded-full object-cover" data-alt="A portrait of a male vendor with a warm smile, wearing a casual denim shirt. He represents a professional seller on the BennyCart platform. The scene is shot with a shallow depth of field in a clean, brightly lit workshop with subtle blue-toned lighting in the shadows." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAk0b_VK9ywalcI4YR_fGQ182VvuLQQtl2-DvKTd9mQCwA3QLs9tir5XxxU88K4n_gtwMhCbCa5sDkgBgs0R8xaW3Oa0qVtD4G294CgA1RG7ZvORk5XwBIl5-h-HC4GgZr169IR3Lt_Gs7BBvduo-D56ZsxyADzaHoVO10RaEQwJ-QCRhjCk0LvbrBXP6EoCpKUAcqe51QvI3ToY7a7b_8zJ6l_lXZSegk-OgMo8VVWUsEHMKhsTbD6LKA3OLKQmcIT4FOXOnh64QEE"/>

                                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-gray-400 border-2 border-surface-container-low rounded-full"></span>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-baseline">
                                        <Link>
                                             <p className="text-sm font-bold truncate">User 3</p>
                                        </Link>
                                        <time>
                                            <span className="text-[10px] text-on-surface-variant">3h ago</span>
                                        </time>
                                    </div>
                                    <p className="text-xs text-on-surface-variant truncate">Benny Kitwa, I'm following up regarding the order made last week is...</p>
                                </div>
                            </div>
                            {/* <!-- View All Messages Button --> */}
                            <Link to="" className="p-3 text-xs text-center items-center font-bold text-blue-600 hover:bg-surface-container-high transition-colors w-full uppercase tracking-tighter cursor-pointer rounded-b-xl border-t border-outline-variant/10">
                                View All Messages
                            </Link>
                            {/* <button className="p-3 text-xs font-bold text-blue-600 hover:bg-surface-container-high transition-colors w-full uppercase tracking-tighter cursor-pointer rounded-b-xl">
                                    View All Messages
                            </button> */}
                        </div>
                </div>
            </div>

            {/* <!-- Row 2: Recent Orders Table --> */}
            <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">
                <div className="px-6 py-5 border-b border-outline-variant/10 flex justify-between items-center">
                    <h3 className="font-headline text-lg font-bold text-on-surface">Recent Orders</h3>
                    <button className="text-sm font-semibold text-primary hover:bg-surface-container-low px-4 py-2 rounded-lg transition-colors">
                        Export CSV
                    </button>
                    <Link to="orders" className="text-sm font-semibold text-primary hover:bg-surface-container-low px-4 py-2 rounded-lg transition-colors">
                        View All Orders
                    </Link>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-surface-container-low/50">
                                <th scope='col' className="px-6 py-4 text-[11px] font-extrabold uppercase tracking-widest text-on-surface-variant">
                                    Order ID
                                </th>
                                <th scope='col' className="px-6 py-4 text-[11px] font-extrabold uppercase tracking-widest text-on-surface-variant">
                                    Price
                                </th>
                                <th scope='col' className="px-6 py-4 text-[11px] font-extrabold uppercase tracking-widest text-on-surface-variant">
                                    Payment Status
                                </th>
                                <th scope='col' className="px-6 py-4 text-[11px] font-extrabold uppercase tracking-widest text-on-surface-variant">
                                    Order Status
                                </th>
                                <th scope='col' className="px-6 py-4 text-[11px] font-extrabold uppercase tracking-widest text-on-surface-variant text-right">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-outline-variant/5">
                            {/* <!-- Order 1 --> */}
                            <tr className="hover:bg-surface-container-low transition-colors">
                                <td scope='row' className="px-6 py-4 font-bold text-sm text-primary">
                                    #ORD-94021
                                </td>
                                <td scope='row' className="px-6 py-4 text-sm font-medium">
                                    ZAR 249.99
                                </td>
                                <td scope='row' className="px-6 py-4">
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant text-[11px] font-bold">
                                        <span className="w-1.5 h-1.5 rounded-full bg-green-600"></span>
                                        Completed
                                    </span>
                                </td>
                                <td scope='row' className="px-6 py-4">
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-highest text-on-surface-variant text-[11px] font-bold">
                                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                                        Shipped
                                    </span>
                                </td>
                                <td scope='row' className="px-6 py-4 text-right">
                                    <button className="p-1.5 text-on-surface-variant hover:text-primary hover:bg-primary/10 rounded-lg transition-all">
                                        <span className="material-symbols-outlined">visibility</span>
                                    </button>
                                    <button className="p-1.5 text-on-surface-variant hover:text-error hover:bg-error/10 rounded-lg transition-all ml-2">
                                        <span className="material-symbols-outlined">more_vert</span>
                                    </button>
                                </td>
                            </tr>
                            {/* <!-- Order 2 --> */}
                            <tr className="hover:bg-surface-container-low transition-colors">
                                <td scope='row' className="px-6 py-4 font-bold text-sm text-primary">
                                    #ORD-93882
                                </td>
                                <td scope='row' className="px-6 py-4 text-sm font-medium">
                                    ZAR 89.00
                                </td>
                                <td scope='row' className="px-6 py-4">
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant text-[11px] font-bold">
                                        <span className="w-1.5 h-1.5 rounded-full bg-green-600"></span>
                                        Completed
                                    </span>
                                </td>
                                <td scope='row' className="px-6 py-4">
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant text-[11px] font-bold">
                                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-600"></span>
                                    Pending
                                </span>
                                </td>
                                <td scope='row' className="px-6 py-4 text-right">
                                    <button className="p-1.5 text-on-surface-variant hover:text-primary hover:bg-primary/10 rounded-lg transition-all">
                                        <span className="material-symbols-outlined">visibility</span>
                                    </button>
                                    <button className="p-1.5 text-on-surface-variant hover:text-error hover:bg-error/10 rounded-lg transition-all ml-2">
                                        <span className="material-symbols-outlined">more_vert</span>
                                    </button>
                                </td>
                            </tr>
                            {/* <!-- Order 3 --> */}
                            <tr className="hover:bg-surface-container-low transition-colors">
                                <td scope='row' className="px-6 py-4 font-bold text-sm text-primary">
                                    #ORD-93710
                                </td>
                                <td scope='row' className="px-6 py-4 text-sm font-medium">
                                    ZAR 1,250.50
                                </td>
                                <td scope='row' className="px-6 py-4">
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-error-container text-on-error-container text-[11px] font-bold">
                                    <span className="w-1.5 h-1.5 rounded-full bg-red-600"></span>
                                    Failed
                                </span>
                                </td>
                                <td scope='row' className="px-6 py-4">
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-highest text-on-surface-variant text-[11px] font-bold">
                                    <span className="w-1.5 h-1.5 rounded-full bg-gray-600"></span>
                                    Cancelled
                                </span>
                                </td>
                                <td scope='row' className="px-6 py-4 text-right">
                                    <button className="p-1.5 text-on-surface-variant hover:text-primary hover:bg-primary/10 rounded-lg transition-all">
                                        <span className="material-symbols-outlined">visibility</span>
                                    </button>
                                    <button className="p-1.5 text-on-surface-variant hover:text-error hover:bg-error/10 rounded-lg transition-all ml-2">
                                        <span className="material-symbols-outlined">more_vert</span>
                                    </button>
                                </td>
                            </tr>
                            {/* <!-- Order 4 --> */}

                            {
                                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((item, index) => <tr key={index} className="hover:bg-surface-container-low transition-colors">
                                    <td scope='row' className="px-6 py-4 font-bold text-sm text-primary">
                                        #ORD-93665
                                    </td>
                                    <td scope='row' className="px-6 py-4 text-sm font-medium">
                                        ZAR 42.00
                                    </td>
                                    <td scope='row' className="px-6 py-4">
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant text-[11px] font-bold">
                                        <span className="w-1.5 h-1.5 rounded-full bg-green-600"></span> Completed
                                    </span>
                                    </td>
                                    <td scope='row' className="px-6 py-4">
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant text-[11px] font-bold">
                                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span> Delivered
                                    </span>
                                    </td>
                                    <td scope='row' className="px-6 py-4 text-right">
                                        <Link to="" className="p-1.5 text-on-surface-variant hover:text-primary hover:bg-primary/10 rounded-lg transition-all">
                                            <span className="material-symbols-outlined">visibility</span>
                                        </Link>
                                        <button className="p-1.5 text-on-surface-variant hover:text-error hover:bg-error/10 rounded-lg transition-all ml-2">
                                            <span className="material-symbols-outlined">more_vert</span>
                                        </button>
                                    </td>
                            </tr>)
                            }
                        </tbody>
                    </table>
                </div>
                <div className="px-6 py-4 bg-surface-container-low/30 border-t border-outline-variant/10 flex justify-between items-center">
                    <p className="text-xs text-on-surface-variant">Showing 4 of 1,240 orders</p>
                    <div className="flex gap-2">
                        <button className="p-2 rounded-lg bg-surface-container-lowest border border-outline-variant/20 hover:bg-surface-container-high transition-colors">
                            <span className="material-symbols-outlined text-sm">chevron_left</span>
                        </button>
                        <button className="p-2 rounded-lg bg-surface-container-lowest border border-outline-variant/20 hover:bg-surface-container-high transition-colors">
                            <span className="material-symbols-outlined text-sm">chevron_right</span>
                        </button>
                    </div>
                </div>
            </div>


        </div>
    );
};

export default AdminDashboard;

// bg-surface-container-low grid-cols-1 md:grid-cols-2 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 lg:grid-cols-3 gap-6 border flex flex-col border-outline-variant/10 rounded-xl shadow-md overflow-hidden