import React from 'react';
import { Link } from 'react-router-dom';

const SellerDetails = () => {
    return (
        <div className="p-3 sm:p-5 md:p-6 lg:p-8 space-y-5 sm:space-y-6 md:space-y-8 bg-gray-150 min-h-screen">

            {/* Page Canvas */}
            <div className="w-full min-w-0">

                {/* Breadcrumbs / Back navigation */}
                <nav className="flex items-center gap-2 text-xs sm:text-sm text-on-surface-variant mb-4 sm:mb-6 font-label">
                    <Link
                        to="/admin/dashboard/seller-request"
                        className="hover:text-primary transition-colors flex items-center gap-1"
                    >
                        <span className="material-symbols-outlined text-base sm:text-lg">
                            arrow_back
                        </span>
                        Back to Sellers
                    </Link>
                </nav>

                {/* Page Heading */}
                <div className="flex flex-col gap-3 sm:gap-4 mb-6 sm:mb-8">
                    <div>
                        <h1 className="font-headline text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
                            Seller Details
                        </h1>

                        <p className="text-sm sm:text-base text-on-surface-variant mt-1 max-w-2xl">
                            Manage profile and operational data for this merchant account.
                        </p>
                    </div>
                </div>

                {/* Top Section: Seller Profile Header */}
                <div className="bg-white rounded-xl p-4 sm:p-6 md:p-8 mb-6 sm:mb-8 ambient-shadow relative overflow-hidden">

                    {/* Decorative background subtle element */}
                    <div className="absolute top-0 right-0 w-48 sm:w-64 h-48 sm:h-64 bg-primary-fixed-dim/20 rounded-full blur-3xl -mr-12 sm:-mr-16 -mt-12 sm:-mt-16 pointer-events-none">
                    </div>

                    <div className="flex flex-col md:flex-row items-center md:items-center gap-5 sm:gap-6 md:gap-8 relative z-10">

                        {/* Seller Avatar */}
                        <div className="relative shrink-0">
                            <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-lg overflow-hidden bg-surface-container border-4 border-white shadow-sm">
                                <img
                                    alt="Seller Profile Picture"
                                    className="w-full h-full object-cover"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsPTzDRmhUKs9pZSm8dl-5VhWMpMzD2KpEY6y502srGhBnUCAhA4t8zi6HwopDMGMkiiHGNaA_vI8J_AI4ARhaEY1jIIchts3GH0KH5bEI1HvNsPa5sAnp11hbuNKSiCzUTdA2Dv47bz3EjoWxyGEqsda77HufFnTiPV-rOEibKsz-532vFMa8qA2LyejfoL96p7NY_VtxdwEhrmb6qytFb6uOUzf6taXSP9hkR_--UGVIHLlQjwwLow"
                                />
                            </div>

                            <div className="absolute bottom-0 right-0 w-7 h-7 sm:w-8 sm:h-8 bg-white rounded-full flex items-center justify-center shadow-sm border border-outline-variant/20">
                                <span className="material-symbols-outlined text-sm text-primary">
                                    verified
                                </span>
                            </div>
                        </div>

                        {/* Primary Info & Actions */}
                        <div className="flex-1 min-w-0 w-full">

                            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">

                                {/* Seller Information */}
                                <div className="min-w-0 text-center md:text-left">

                                    <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 sm:gap-3 mb-1">
                                        <h2 className="font-headline text-xl sm:text-2xl font-bold text-on-surface">
                                            Eleanor Vance
                                        </h2>

                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary-fixed text-on-secondary-fixed-variant">
                                            Active
                                        </span>
                                    </div>

                                    <p className="text-on-surface-variant text-sm sm:text-base mb-4">
                                        Vance Artisanal Goods • ID: #SEL-8942-X
                                    </p>

                                    {/* Seller Statistics */}
                                    <div className="flex flex-wrap justify-center md:justify-start gap-3 sm:gap-4 text-xs sm:text-sm text-on-surface-variant">

                                        <div className="flex items-center gap-1.5">
                                            <span className="material-symbols-outlined text-lg text-outline">
                                                star
                                            </span>

                                            <span className="font-medium text-on-surface">
                                                4.8
                                            </span>

                                            <span>
                                                (124 reviews)
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-1.5">
                                            <span className="material-symbols-outlined text-lg text-outline">
                                                shopping_bag
                                            </span>

                                            <span className="font-medium text-on-surface">
                                                1,492
                                            </span>

                                            <span>
                                                Lifetime Sales
                                            </span>
                                        </div>

                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="w-full lg:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-2 lg:mt-0 shrink-0">

                                    {/* Status Dropdown */}
                                    <div className="relative w-full sm:w-auto">
                                        <select
                                            className="w-full sm:w-auto bg-gray-100 border-none rounded-lg text-sm font-bold py-3 sm:py-2.5 pl-3 pr-8 focus:ring-0 cursor-pointer"
                                            defaultValue=""
                                        >
                                            <option value="">
                                                --Select Status--
                                            </option>

                                            <option value="Active">
                                                Active
                                            </option>

                                            <option value="Inactive">
                                                Inactive
                                            </option>
                                        </select>
                                    </div>

                                    {/* Save Button */}
                                    <button
                                        className="w-full sm:w-auto gradient-btn bg-blue-800 text-white px-6 py-3 sm:py-2.5 rounded-lg font-medium text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-sm"
                                    >
                                        <span className="material-symbols-outlined text-white text-lg">
                                            save
                                        </span>

                                        Save Changes
                                    </button>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Row: Two Equal-Width Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 lg:gap-8">

                    {/* Box 1: Seller Personal Information */}
                    <div className="bg-white rounded-xl p-4 sm:p-6 ambient-shadow h-full flex flex-col min-w-0">

                        {/* Card Header */}
                        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-outline-variant/15">

                            <div className="w-10 h-10 rounded-lg bg-[#f5f2fb] flex items-center justify-center text-primary shrink-0">
                                <span className="material-symbols-outlined">
                                    person
                                </span>
                            </div>

                            <h3 className="font-headline text-lg font-bold text-on-surface">
                                Personal Information
                            </h3>
                        </div>

                        {/* Form Fields */}
                        <div className="space-y-5 sm:space-y-6 flex-1">

                            {/* Full Name */}
                            <div>
                                <label className="block text-xs font-semibold text-[#454652] uppercase tracking-wider mb-2">
                                    Full Name
                                </label>

                                <input
                                    className="w-full bg-[#e9e7f0] border-none rounded-md py-3 sm:py-2.5 px-3 text-sm text-[#1b1b21] focus:bg-surface-container-lowest focus:ring-0 focus:outline-none transition-all border border-transparent focus:border-primary/20 shadow-sm"
                                    type="text"
                                    defaultValue="Eleanor Vance"
                                />
                            </div>

                            {/* Email Address */}
                            <div>
                                <label className="block text-xs font-semibold text-[#454652] uppercase tracking-wider mb-2">
                                    Email Address
                                </label>

                                <input
                                    className="w-full bg-[#e9e7f0] border-none rounded-md py-3 sm:py-2.5 px-3 text-sm text-[#1b1b21] focus:bg-surface-container-lowest focus:ring-0 focus:outline-none transition-all border border-transparent focus:border-primary/20 shadow-sm"
                                    type="email"
                                    defaultValue="eleanor.vance@artisanal.co"
                                />
                            </div>

                            {/* Phone Number */}
                            <div>
                                <label className="block text-xs font-semibold text-[#454652] uppercase tracking-wider mb-2">
                                    Phone Number
                                </label>

                                <input
                                    className="w-full bg-[#e9e7f0] border-none rounded-md py-3 sm:py-2.5 px-3 text-sm text-[#1b1b21] focus:bg-surface-container-lowest focus:ring-0 focus:outline-none transition-all border border-transparent focus:border-primary/20 shadow-sm"
                                    type="tel"
                                    defaultValue="+1 (555) 019-2834"
                                />
                            </div>

                            {/* Join Date */}
                            <div className="pt-1 sm:pt-2">

                                <label className="block text-xs font-semibold text-[#454652] uppercase tracking-wider mb-1">
                                    Join Date
                                </label>

                                <p className="text-sm text-[#1b1b21] font-medium flex items-center gap-2">
                                    <span className="material-symbols-outlined text-outline text-base">
                                        calendar_today
                                    </span>

                                    October 14, 2022
                                </p>

                            </div>

                        </div>
                    </div>

                    {/* Box 2: Shop Information */}
                    <div className="bg-white rounded-xl p-4 sm:p-6 ambient-shadow h-full flex flex-col min-w-0">

                        {/* Card Header */}
                        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-outline-variant/15">

                            <div className="w-10 h-10 rounded-lg bg-[#f5f2fb] flex items-center justify-center text-primary shrink-0">
                                <span className="material-symbols-outlined">
                                    storefront
                                </span>
                            </div>

                            <h3 className="font-headline text-lg font-bold text-on-surface">
                                Shop Information
                            </h3>

                        </div>

                        {/* Form Fields */}
                        <div className="space-y-5 sm:space-y-6 flex-1">

                            {/* Shop Name */}
                            <div>
                                <label className="block text-xs font-semibold text-[#454652] uppercase tracking-wider mb-2">
                                    Shop Name
                                </label>

                                <input
                                    className="w-full bg-[#e9e7f0] border-none rounded-md py-3 sm:py-2.5 px-3 text-sm text-[#1b1b21] focus:bg-surface-container-lowest focus:ring-0 focus:outline-none transition-all border border-transparent focus:border-primary/20 shadow-sm"
                                    type="text"
                                    defaultValue="Vance Artisanal Goods"
                                />
                            </div>

                            {/* Business Category */}
                            <div>
                                <label className="block text-xs font-semibold text-[#454652] uppercase tracking-wider mb-2">
                                    Business Category
                                </label>

                                <select
                                    className="w-full bg-[#e9e7f0] border-none rounded-md py-3 sm:py-2.5 px-3 text-sm text-[#1b1b21] focus:bg-surface-container-lowest focus:ring-0 focus:outline-none transition-all border border-transparent focus:border-primary/20 shadow-sm appearance-none cursor-pointer"
                                    defaultValue="Handcrafted & Artisan"
                                >
                                    <option>
                                        Handcrafted &amp; Artisan
                                    </option>

                                    <option>
                                        Electronics
                                    </option>

                                    <option>
                                        Apparel
                                    </option>

                                    <option>
                                        Home Goods
                                    </option>
                                </select>
                            </div>

                            {/* Location */}
                            <div>
                                <label className="block text-xs font-semibold text-[#454652] uppercase tracking-wider mb-2">
                                    Location (Address)
                                </label>

                                <input
                                    className="w-full bg-[#e9e7f0] border-none rounded-md py-3 sm:py-2.5 px-3 text-sm text-[#1b1b21] focus:bg-surface-container-lowest focus:ring-0 focus:outline-none transition-all border border-transparent focus:border-primary/20 shadow-sm"
                                    type="text"
                                    defaultValue="1428 Elm Street, Suite 300"
                                />
                            </div>

                            {/* State / Country */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-4">

                                {/* State */}
                                <div>
                                    <label className="block text-xs font-semibold text-[#454652] uppercase tracking-wider mb-2">
                                        State/Province
                                    </label>

                                    <input
                                        className="w-full bg-[#e9e7f0] border-none rounded-md py-3 sm:py-2.5 px-3 text-sm text-[#1b1b21] focus:bg-surface-container-lowest focus:ring-0 focus:outline-none transition-all border border-transparent focus:border-primary/20 shadow-sm"
                                        type="text"
                                        defaultValue="Oregon"
                                    />
                                </div>

                                {/* Country */}
                                <div>
                                    <label className="block text-xs font-semibold text-[#454652] uppercase tracking-wider mb-2">
                                        Country
                                    </label>

                                    <select
                                        className="w-full bg-[#e9e7f0] border-none rounded-md py-3 sm:py-2.5 px-3 text-sm text-[#1b1b21] focus:bg-surface-container-lowest focus:ring-0 focus:outline-none transition-all border border-transparent focus:border-primary/20 shadow-sm appearance-none cursor-pointer"
                                        defaultValue="United States"
                                    >
                                        <option>
                                            United States
                                        </option>

                                        <option>
                                            Canada
                                        </option>

                                        <option>
                                            United Kingdom
                                        </option>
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