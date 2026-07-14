import React from 'react';

const Category = () => {
    return (
        // <!-- Main Content Area -->
        <div className="p-8 space-y-8 bg-gray-150 min-h-screen">
            <div className="flex flex-col gap-8 lg:flex-row">
                {/* <!-- Left Side: Category Form --> */}
                <section className="w-full lg:w-[400px] shrink-0">
                    <div className="bg-surface-container-lowest rounded-[1.25rem] p-8 shadow-[0_12px_40px_rgba(27,27,33,0.04)] border border-outline-variant/10">
                        <h2 className="text-xl font-headline font-bold text-on-surface mb-8">Add Category</h2>
                        <form className="flex flex-col gap-6" onsubmit="event.preventDefault();">
                            <div className="space-y-2">
                                <label className="font-body text-sm font-semibold text-on-surface ml-1">
                                    Category Name
                                </label>
                                <input className="w-full px-4 py-3 bg-surface-container-high border-none rounded-xl text-on-surface placeholder:text-on-surface-variant/40 focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary/20 transition-all outline-none" placeholder="Category" type="text"/>
                            </div>
                            <div className="space-y-2">
                                <label className="font-body text-sm font-semibold text-on-surface ml-1">
                                    Select Image
                                </label>
                                <div className="relative group cursor-pointer">
                                    <input className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" type="file"/>
                                    <div className="w-full aspect-square rounded-2xl bg-surface-container-high flex flex-col items-center justify-center gap-4 border-2 border-dashed border-outline-variant group-hover:border-primary/50 group-hover:bg-primary/5 transition-all">
                                        <div className="w-16 h-16 bg-surface-container-lowest rounded-full flex items-center justify-center shadow-sm text-primary group-hover:scale-110 transition-transform">
                                        <span className="material-symbols-outlined text-3xl" data-icon="cloud_upload">cloud_upload</span>
                                        </div>
                                        <div className="text-center px-4">
                                            <p className="text-sm font-bold text-on-surface">Click or drag image</p>
                                            <p className="text-xs text-on-surface-variant mt-1">Recommended: 800x800px PNG/JPG</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <button className="w-full py-4 bg-gradient-to-br from-primary to-primary-container text-on-primary font-bold rounded-xl shadow-lg shadow-primary/20 hover:shadow-primary/30 active:scale-[0.98] transition-all mt-4" type="submit">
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