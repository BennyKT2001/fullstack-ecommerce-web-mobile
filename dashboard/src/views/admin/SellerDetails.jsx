import React from 'react';
import { Link } from 'react-router-dom';

const SellerDetails = () => {
    return (
        <div className='p-8 space-y-8 bg-gray-150 min-h-screen'>
            {/* <!-- Page Canvas --> */}
            <div className="">
                {/* <!-- Breadcrumbs / Back navigation --> */}
                <nav className="flex items-center gap-2 text-sm text-on-surface-variant mb-6 font-label">
                    <Link to="/admin/dashboard/seller-request" className="hover:text-primary transition-colors flex items-center gap-1">
                        <span className="material-symbols-outlined text-lg">arrow_back</span>
                            Back to Sellers
                    </Link>
                </nav>
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="font-headline text-3xl font-extrabold text-on-surface tracking-tight">
                            Seller Details
                        </h1>
                        <p className="text-on-surface-variant mt-1">
                            Manage profile and operational data for this merchant account.
                        </p>
                    </div>
                    {/* <!-- Page Level Actions --> */}
                    {/* <div className="flex items-center gap-3">
                        <button className="px-4 py-2 rounded-lg text-on-surface bg-surface-container hover:bg-surface-container-high transition-colors font-medium text-sm flex items-center gap-2">
                            <span className="material-symbols-outlined text-lg">history</span>
                            View Audit Log
                        </button>
                    </div> */}
                </div>
                {/* <!-- Top Section: Seller Profile Header --> */}
                <div className="bg-white rounded-xl p-8 mb-8 ambient-shadow relative overflow-hidden group">
                    {/* <!-- Decorative background subtle element --> */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary-fixed-dim/20 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-8 relative z-10">
                        {/* <!-- Large Avatar Placeholder --> */}
                        <div className="relative">
                            <div className="w-32 h-32 rounded-lg overflow-hidden bg-surface-container border-4 border-white shadow-sm">
                                <img alt="Seller Profile Picture" className="w-full h-full object-cover" data-alt="A professional, well-lit studio portrait of a small business owner, looking friendly and confident. Neutral background, high resolution." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsPTzDRmhUKs9pZSm8dl-5VhWMpMzD2KpEY6y502srGhBnUCAhA4t8zi6HwopDMGMkiiHGNaA_vI8J_AI4ARhaEY1jIIchts3GH0KH5bEI1HvNsPa5sAnp11hbuNKSiCzUTdA2Dv47bz3EjoWxyGEqsda77HufFnTiPV-rOEibKsz-532vFMa8qA2LyejfoL96p7NY_VtxdwEhrmb6qytFb6uOUzf6taXSP9hkR_--UGVIHLlQjwwLow"/>
                            </div>
                            <div className="absolute bottom-0 right-0 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm border border-outline-variant/20">
                                <span className="material-symbols-outlined text-sm text-[#1b2f95]">verified</span>
                            </div>
                        </div>
                        {/* <!-- Primary Info & Actions --> */}
                        <div className="flex-1">
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                                <div>
                                    <div className="flex items-center gap-3 mb-1">
                                        <h2 className="font-headline text-2xl font-bold text-on-surface">
                                            Eleanor Vance
                                        </h2>
                                        {/* <!-- Status Chip --> */}
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary-fixed text-on-secondary-fixed-variant">
                                            Active
                                        </span>
                                    </div>
                                    <p className="text-on-surface-variant text-base mb-4">
                                        Vance Artisanal Goods • ID: #SEL-8942-X
                                    </p>
                                    <div className="flex flex-wrap gap-4 text-sm text-on-surface-variant">
                                        <div className="flex items-center gap-1.5">
                                            <span className="material-symbols-outlined text-lg text-outline">star</span>
                                            <span className="font-medium text-on-surface">4.8</span>
                                            <span>(124 reviews)</span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <span className="material-symbols-outlined text-lg text-outline">shopping_bag</span>
                                            <span className="font-medium text-on-surface">1,492</span>
                                            <span>Lifetime Sales</span>
                                        </div>
                                    </div>
                                </div>
                                {/* <!-- Actions --> */}
                                <div className="flex items-center gap-3 mt-4 md:mt-0">
                                    {/* <!-- Status Dropdown (Simulated with button for UI) --> */}
                                    <div className="relative">
                                        {/* <span className="text-xs font-extrabold font-medium text-on-surface-variant">
                                            Seller Status: 
                                        </span> */}
                                        <select className="bg-gray-100 border-none rounded-lg text-sm font-bold py-2 pl-3 pr-8 focus:ring-0 cursor-pointer">
                                            <option value="">--Select Status--</option>
                                            <option value="Active">Active</option>
                                            <option value="Inactive">Inactive</option>
                                        </select>
                                    </div>
                                    {/* <!-- Primary Submit/Save --> */}
                                    <button className="gradient-btn bg-blue-800 text-[#ffffff] px-6 py-2.5 rounded-lg font-medium text-sm hover:opacity-90 transition-opacity flex items-center gap-2 shadow-sm">
                                        <span className="material-symbols-outlined text-white text-lg">save</span>
                                        Save Changes
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* <!-- Main Row: Two Equal-Width Cards --> */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* <!-- Box 1: Seller Personal Information --> */}
                    <div className="bg-white rounded-xl p-6 ambient-shadow h-full flex flex-col">
                        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-outline-variant/15">
                            <div className="w-10 h-10 rounded-lg bg-[#f5f2fb] flex items-center justify-center text-primary">
                                <span className="material-symbols-outlined">person</span>
                            </div>
                            <h3 className="font-headline text-lg font-bold text-on-surface">
                                Personal Information
                            </h3>
                        </div>
                        <div className="space-y-6 flex-1">
                        {/* <!-- Form Field --> */}
                        <div>
                            <label className="block text-xs font-semibold text-[#454652] uppercase tracking-wider mb-2">
                                Full Name
                            </label>
                            <input className="w-full bg-[#e9e7f0] border-none rounded-md py-2.5 px-3 text-sm text-[#1b1b21] focus:bg-surface-container-lowest focus:ring-0 focus:outline-none transition-all border border-transparent focus:border-primary/20 shadow-sm" type="text" value="Eleanor Vance"/>
                        </div>
                        {/* <!-- Form Field --> */}
                        <div>
                            <label className="block text-xs font-semibold text-[#454652] uppercase tracking-wider mb-2">
                                Email Address
                            </label>
                            <input className="w-full bg-[#e9e7f0] border-none rounded-md py-2.5 px-3 text-sm text-[#1b1b21] focus:bg-surface-container-lowest focus:ring-0 focus:outline-none transition-all border border-transparent focus:border-primary/20 shadow-sm" type="email" value="eleanor.vance@artisanal.co"/>
                        </div>
                        {/* <!-- Form Field --> */}
                        <div>
                            <label className="block text-xs font-semibold text-[#454652] uppercase tracking-wider mb-2">Phone Number</label>
                            <input className="w-full bg-[#e9e7f0] border-none rounded-md py-2.5 px-3 text-sm text-[#1b1b21] focus:bg-surface-container-lowest focus:ring-0 focus:outline-none transition-all border border-transparent focus:border-primary/20 shadow-sm" type="tel" value="+1 (555) 019-2834"/>
                        </div>
                        {/* <!-- Static Info (Read Only) --> */}
                        <div className="pt-2">
                            <label className="block text-xs font-semibold text-[#454652] uppercase tracking-wider mb-1">Join Date</label>
                            <p className="text-sm text-[#1b1b21] font-medium flex items-center gap-2">
                                <span className="material-symbols-outlined text-outline text-base">calendar_today</span>
                                October 14, 2022
                            </p>
                        </div>
                        </div>
                    </div>
                    {/* <!-- Box 2: Shop Information --> */}
                    <div className="bg-white rounded-xl p-6 ambient-shadow h-full flex flex-col">
                        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-outline-variant/15">
                        <div className="w-10 h-10 rounded-lg bg-[#f5f2fb] flex items-center justify-center text-primary">
                        <span className="material-symbols-outlined">storefront</span>
                        </div>
                        <h3 className="font-headline text-lg font-bold text-on-surface">Shop Information</h3>
                        </div>
                        <div className="space-y-6 flex-1">
                        {/* <!-- Form Field --> */}
                        <div>
                        <label className="block text-xs font-semibold text-[#454652] uppercase tracking-wider mb-2">Shop Name</label>
                        <input className="w-full bg-[#e9e7f0] border-none rounded-md py-2.5 px-3 text-sm text-[#1b1b21] focus:bg-surface-container-lowest focus:ring-0 focus:outline-none transition-all border border-transparent focus:border-primary/20 shadow-sm" type="text" value="Vance Artisanal Goods"/>
                        </div>
                        {/* <!-- Form Field --> */}
                        <div>
                        <label className="block text-xs font-semibold text-[#454652] uppercase tracking-wider mb-2">Business Category</label>
                        <select className="w-full bg-[#e9e7f0] border-none rounded-md py-2.5 px-3 text-sm text-[#1b1b21] focus:bg-surface-container-lowest focus:ring-0 focus:outline-none transition-all border border-transparent focus:border-primary/20 shadow-sm appearance-none cursor-pointer">
                        <option>Handcrafted &amp; Artisan</option>
                        <option>Electronics</option>
                        <option>Apparel</option>
                        <option>Home Goods</option>
                        </select>
                        </div>
                        {/* <!-- Form Field --> */}
                        <div>
                        <label className="block text-xs font-semibold text-[#454652] uppercase tracking-wider mb-2">Location (Address)</label>
                        <input className="w-full bg-[#e9e7f0] border-none rounded-md py-2.5 px-3 text-sm text-[#1b1b21] focus:bg-surface-container-lowest focus:ring-0 focus:outline-none transition-all border border-transparent focus:border-primary/20 shadow-sm" type="text" value="1428 Elm Street, Suite 300"/>
                        </div>
                        {/* <!-- Multi-column Form Fields --> */}
                        <div className="grid grid-cols-2 gap-4">
                        <div>
                        <label className="block text-xs font-semibold text-[#454652] uppercase tracking-wider mb-2">State/Province</label>
                        <input className="w-full bg-[#e9e7f0] border-none rounded-md py-2.5 px-3 text-sm text-[#1b1b21] focus:bg-surface-container-lowest focus:ring-0 focus:outline-none transition-all border border-transparent focus:border-primary/20 shadow-sm" type="text" value="Oregon"/>
                        </div>
                        <div>
                        <label className="block text-xs font-semibold text-[#454652] uppercase tracking-wider mb-2">Country</label>
                        <select className="w-full bg-[#e9e7f0] border-none rounded-md py-2.5 px-3 text-sm text-[#1b1b21] focus:bg-surface-container-lowest focus:ring-0 focus:outline-none transition-all border border-transparent focus:border-primary/20 shadow-sm appearance-none cursor-pointer">
                        <option>United States</option>
                        <option>Canada</option>
                        <option>United Kingdom</option>
                        </select>
                        </div>
                        </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SellerDetails;