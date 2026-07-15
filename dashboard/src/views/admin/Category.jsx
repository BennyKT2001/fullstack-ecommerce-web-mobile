import React from 'react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaRegEdit } from "react-icons/fa";
import Pagination from '../Pagination';

const Category = () => {

    const [perPage, setPerPage] = useState(5);
    const [currentPage, setCurrentPage] = useState(1);
    const [searchValue, setSearchValue] = useState('');
    const [showCategoryForm, setShowCategoryForm] = useState(false);


    return (
        // <!-- Main Content Area -->
        <div className="p-8 space-y-8 bg-gray-150 min-h-screen">
            <div className="flex flex-col gap-8 lg:flex-row">
                {/* <!-- Left Side: Category List --> */}
                <section className="flex-1">
                    <div className="bg-white rounded-[1.25rem] shadow-[0_12px_40px_rgba(27,27,33,0.04)] overflow-hidden">
                        {/* <!-- Table Header Controls --> */}
                        <div className="p-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-outline-variant/10">
                            <div className="relative w-full sm:w-80 group">
                                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]" data-icon="search">search</span>
                                <input className="w-full pl-11 pr-4 py-2.5 bg-gray-200 border-none rounded-full text-sm focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-on-surface-variant/50" placeholder="Search" type="text"/>
                            </div>
                            <div className="flex items-center gap-3">
                                <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">
                                    Rows per page
                                </label>
                                <select className="bg-surface-container-low border-none rounded-lg text-sm px-4 py-2 focus:ring-2 focus:ring-primary/20 cursor-pointer font-bold text-on-surface" onChange={(e) => setPerPage(parseInt(e.target.value))}>
                                    <option value="5">5</option>
                                    <option value="10">10</option>
                                    <option value="25">25</option>
                                    <option value="50">50</option>
                                </select>
                            </div>
                        </div>
                        {/* <!-- Categories Table --> */}
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="bg-blue-800 bg-gradient-to-br from-primary to-primary-container text-white">
                                        <th className="px-6 py-4 text-xs font-black text-on-surface-variant uppercase tracking-widest w-20">No</th>
                                        <th className="px-6 py-4 text-xs font-black text-on-surface-variant uppercase tracking-widest">IMAGE</th>
                                        <th className="px-6 py-4 text-xs font-black text-on-surface-variant uppercase tracking-widest">Name</th>
                                        <th className="px-6 py-4 text-xs font-black text-on-surface-variant uppercase tracking-widest text-right">ACTION</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-outline-variant/5">
                                    {/* <!-- Row 1 --> */}
                                    <tr className="hover:bg-gray-200 transition-colors group">
                                        <td className="px-6 py-4 font-body text-sm font-bold text-on-surface-variant">
                                            01
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="w-14 h-14 rounded-xl overflow-hidden ring-4 ring-surface-container-low transition-all group-hover:ring-primary/10">
                                                <img className="w-full h-full object-cover" data-alt="A high-tech electronics category image featuring a sleek, modern laptop with a vibrant display, surrounded by various smart devices like a smartwatch and wireless earbuds. The scene is set on a clean, minimalist desk with soft ambient lighting, emphasizing the cutting-edge technology and innovation of the products." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDu08HpCIG513Pjvcp-onhzo_-G_TlzqXzfOwT7vgl7Ui0lSNaaXJI3gZVMAUGeJp8mUm2xJnnoxEGQydEczF9g7MmFrQZnIpUpTIDeboWORp0mxd8GhmAIxnV8Vr3e01wYHRWTHLDPBxuaaaM5g407EoRXf3oGCBNGNpouN1bA8OMh9oxLYFN_zLLWOeC5Mi3JAa3harLlH4nsqliq1U2T2QR4y6HslBzpchEAJITNxmGEz3LMcwmTnV1O8SXROMo7GiwWtYGUu_tC"/>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 font-headline font-bold text-on-surface">
                                            Electronics
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <Link className="p-2 rounded-lg text-secondary hover:bg-secondary-container/50 transition-colors">
                                                    {/* <span className="material-symbols-outlined text-[20px]" data-icon="edit">edit</span> */}
                                                    <FaRegEdit className="text-[20px]"/>
                                                </Link>
                                                <button className="p-2 cursor-pointer text-red-600 rounded-lg text-error hover:bg-error-container/50 transition-colors">
                                                    <span className="material-symbols-outlined text-[20px]" data-icon="delete">delete</span>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                    {/* <!-- Row 2 --> */}
                                    <tr className="hover:bg-gray-200 transition-colors group">
                                        <td className="px-6 py-4 font-body text-sm font-bold text-on-surface-variant">
                                            02
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="w-14 h-14 rounded-xl overflow-hidden ring-4 ring-surface-container-low transition-all group-hover:ring-primary/10">
                                                <img className="w-full h-full object-cover" data-alt="A high-fashion category thumbnail showcasing a folded premium cashmere sweater in a neutral cream tone, accompanied by a luxury leather handbag. The shot is an editorial flat lay with soft morning shadows, set against a pristine white studio background. The mood is sophisticated and evokes high-end retail luxury in a clean, modern style." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDu08HpCIG513Pjvcp-onhzo_-G_TlzqXzfOwT7vgl7Ui0lSNaaXJI3gZVMAUGeJp8mUm2xJnnoxEGQydEczF9g7MmFrQZnIpUpTIDeboWORp0mxd8GhmAIxnV8Vr3e01wYHRWTHLDPBxuaaaM5g407EoRXf3oGCBNGNpouN1bA8OMh9oxLYFN_zLLWOeC5Mi3JAa3harLlH4nsqliq1U2T2QR4y6HslBzpchEAJITNxmGEz3LMcwmTnV1O8SXROMo7GiwWtYGUu_tC"/>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 font-headline font-bold text-on-surface">
                                            Fashion
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <Link className="p-2 rounded-lg text-secondary hover:bg-secondary-container/50 transition-colors">
                                                    {/* <span className="material-symbols-outlined text-[20px]" data-icon="edit">edit</span> */}
                                                    <FaRegEdit className="text-[20px]"/>
                                                </Link>
                                                <button className="p-2 cursor-pointer text-red-600 rounded-lg text-error hover:bg-error-container/50 transition-colors">
                                                    <span className="material-symbols-outlined text-[20px]" data-icon="delete">delete</span>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                    {/* <!-- Row 3 --> */}
                                    <tr className="hover:bg-gray-200 transition-colors group">
                                        <td className="px-6 py-4 font-body text-sm font-bold text-on-surface-variant">
                                            03
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="w-14 h-14 rounded-xl overflow-hidden ring-4 ring-surface-container-low transition-all group-hover:ring-primary/10">
                                                <img className="w-full h-full object-cover" data-alt="A minimalist Home and Living category image featuring a small geometric ceramic vase with a single dried eucalyptus branch. The scene is bathed in bright, soft light, emphasizing texture and clean lines. The palette includes muted earth tones and whites, creating a serene, Scandinavian-inspired e-commerce aesthetic for home decor." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAk0b_VK9ywalcI4YR_fGQ182VvuLQQtl2-DvKTd9mQCwA3QLs9tir5XxxU88K4n_gtwMhCbCa5sDkgBgs0R8xaW3Oa0qVtD4G294CgA1RG7ZvORk5XwBIl5-h-HC4GgZr169IR3Lt_Gs7BBvduo-D56ZsxyADzaHoVO10RaEQwJ-QCRhjCk0LvbrBXP6EoCpKUAcqe51QvI3ToY7a7b_8zJ6l_lXZSegk-OgMo8VVWUsEHMKhsTbD6LKA3OLKQmcIT4FOXOnh64QEE"/>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 font-headline font-bold text-on-surface">
                                            Home &amp; Living
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <Link className="p-2 rounded-lg text-secondary hover:bg-secondary-container/50 transition-colors">
                                                    <FaRegEdit className="text-[20px]"/>
                                                </Link>
                                                <button className="p-2 cursor-pointer rounded-lg text-red-600 hover:bg-error-container/50 transition-colors">
                                                    <span className="material-symbols-outlined text-[20px]" data-icon="delete">delete</span>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                    {/* <!-- Row 4 --> */}
                                    <tr className="hover:bg-gray-200 transition-colors group">
                                        <td className="px-6 py-4 font-body text-sm font-bold text-on-surface-variant">
                                            04
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="w-14 h-14 rounded-xl overflow-hidden ring-4 ring-surface-container-low transition-all group-hover:ring-primary/10">
                                                <img className="w-full h-full object-cover" data-alt="A luxury skincare category image showing a frosted glass serum bottle with a metallic dropper, resting on a clean piece of white marble. Soft water ripples are visible in the foreground, creating a refreshing and premium beauty look. The lighting is bright and cool-toned, aligning with professional cosmetic photography standards for high-end brands." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDu08HpCIG513Pjvcp-onhzo_-G_TlzqXzfOwT7vgl7Ui0lSNaaXJI3gZVMAUGeJp8mUm2xJnnoxEGQydEczF9g7MmFrQZnIpUpTIDeboWORp0mxd8GhmAIxnV8Vr3e01wYHRWTHLDPBxuaaaM5g407EoRXf3oGCBNGNpouN1bA8OMh9oxLYFN_zLLWOeC5Mi3JAa3harLlH4nsqliq1U2T2QR4y6HslBzpchEAJITNxmGEz3LMcwmTnV1O8SXROMo7GiwWtYGUu_tC"/>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 font-headline font-bold text-on-surface">
                                            Beauty &amp; Care
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <Link className="p-2 rounded-lg text-secondary hover:bg-secondary-container/50 transition-colors">
                                                    <FaRegEdit className="text-[20px]"/>
                                                </Link>
                                                <button className="p-2 cursor-pointer rounded-lg text-red-600 hover:bg-error-container/50 transition-colors">
                                                    <span className="material-symbols-outlined text-[20px]" data-icon="delete">delete</span>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        {/* <!-- Pagination Info --> */}
                        <div className="p-6 flex items-center justify-between border-t border-outline-variant/10">
                            {/* <p className="text-sm font-medium text-on-surface-variant">
                                Showing <span className="font-bold text-on-surface">4</span> of <span className="font-bold text-on-surface">48</span> categories
                            </p> */}
                            {/* <div className="flex items-center gap-2">
                                <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-outline-variant/20 hover:bg-surface-container-high transition-colors">
                                    <span className="material-symbols-outlined text-[18px]" data-icon="chevron_left">chevron_left</span>
                                </button>
                                <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-primary text-on-primary font-bold text-xs">
                                    1
                                </button>
                                <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-outline-variant/20 hover:bg-surface-container-high transition-colors text-xs font-bold">
                                    2
                                </button>
                                <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-outline-variant/20 hover:bg-surface-container-high transition-colors text-xs font-bold">
                                    3
                                </button>
                                <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-outline-variant/20 hover:bg-surface-container-high transition-colors">
                                    <span className="material-symbols-outlined text-[18px]" data-icon="chevron_right">chevron_right</span>
                                </button>
                            </div> */}

                            <Pagination pageNumber={currentPage} setPageNumber={setCurrentPage} totalItems={100} perPage={perPage} showItem={1} />


                        </div>
                    </div>
                </section>

                {/* <!-- Hidden Add Category for large screens --> */}

                <div className="flex justify-between lg:hidden md:hidden w-full bg-blue-800 bg-gradient-to-br from-primary to-primary-container text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:shadow-primary/30 active:scale-[0.98] transition-all p-2 gap-2">
                    <h1 className="p-2 rounded-lg text-secondary hover:bg-secondary-container/50 transition-colors">
                        Add Category
                    </h1>
                    <button onClick={() => setShowCategoryForm(true)} className="p-2 flex gap-2 cursor-pointer rounded-lg text-white hover:bg-error-container/50 transition-colors">
                        <span className="material-symbols-outlined items-center">add</span>
                        Category
                    </button>
                </div>

                {/* <!-- Right Side: Category Form w-full lg:w-[400px] shrink-0 --> */}
                <section className={`w-full lg:w-[400px] shrink-0 ${showCategoryForm ? 'block' : 'hidden'} lg:block`}>
                    <div className="bg-white rounded-[1.25rem] p-8 shadow-[0_12px_40px_rgba(27,27,33,0.04)]">

                    <div className={`flex justify-between lg:hidden md:hidden w-full bg-blue-800 bg-gradient-to-br from-primary to-primary-container text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:shadow-primary/30 active:scale-[0.98] transition-all p-2 gap-2 ${showCategoryForm ? 'block' : 'hidden'}`}>
                        <h1 className="p-2 rounded-lg text-secondary hover:bg-secondary-container/50 transition-colors">
                            Add Category
                        </h1>
                        <button onClick={() => setShowCategoryForm(false)} className="p-2 flex gap-2 cursor-pointer rounded-lg text-white hover:bg-error-container/50 transition-colors">
                            <span className="material-symbols-outlined items-center">close</span>
                            Close
                        </button>
                    </div>

                        <form className="flex flex-col gap-6" onsubmit="event.preventDefault();">
                            <div className="space-y-2">
                                <label className="font-body text-sm font-semibold text-on-surface ml-1">
                                    Category Name
                                </label>
                                <input className="w-full px-4 py-3 bg-gray-200 border-none rounded-xl text-on-surface placeholder:text-on-surface-variant/40 focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary/20 transition-all outline-none" name="category_name" placeholder="Category" type="text"/>
                            </div>
                            <div className="space-y-2">
                                <label htmlFor='image' className="font-body text-sm font-semibold text-on-surface ml-1">
                                    Select Image
                                </label>
                                <div className="relative group cursor-pointer">
                                    <input name='image' id='image' className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" type="file"/>
                                    <div className="w-full aspect-square rounded-2xl bg-[#fbf8ff] flex flex-col items-center justify-center gap-4 border-2 border-dashed border-outline-variant group-hover:border-primary/50 group-hover:bg-gray-100 transition-all">
                                        <div className="w-20 h-20 bg-white rounded-xl flex items-center justify-center shadow-sm text-primary group-hover:scale-110 transition-transform">
                                        <span className="material-symbols-outlined text-blue-800 text-4xl" data-icon="cloud_upload">cloud_upload</span>
                                        </div>
                                        <div className="text-center px-4">
                                            <p className="text-sm font-bold text-on-surface">Click or drag image</p>
                                            <p className="text-xs text-on-surface-variant mt-1">Recommended: 800x800px PNG/JPG</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <button className="w-full py-4 bg-blue-800 bg-gradient-to-br from-primary to-primary-container text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:shadow-primary/30 active:scale-[0.98] transition-all cursor-pointer mt-4" type="submit">
                                Add Category
                            </button>
                        </form>
                    </div>
                </section>
                
            </div>

        </div>
    );
};

export default Category;