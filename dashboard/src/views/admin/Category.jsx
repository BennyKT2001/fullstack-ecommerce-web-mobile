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

                {/* <!-- Right Side: Category List --> */}
                <section className="flex-1">
                <div className="bg-surface-container-lowest rounded-[1.25rem] shadow-[0_12px_40px_rgba(27,27,33,0.04)] border border-outline-variant/10 overflow-hidden">
                {/* <!-- Table Header Controls --> */}
                <div className="p-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-outline-variant/10">
                <div className="relative w-full sm:w-80 group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]" data-icon="search">search</span>
                <input className="w-full pl-11 pr-4 py-2.5 bg-surface-container-low border-none rounded-full text-sm focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-on-surface-variant/50" placeholder="Search" type="text"/>
                </div>
                <div className="flex items-center gap-3">
                <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Rows per page</label>
                <select className="bg-surface-container-low border-none rounded-lg text-sm px-4 py-2 focus:ring-2 focus:ring-primary/20 cursor-pointer font-bold text-on-surface">
                <option>10</option>
                <option>25</option>
                <option>50</option>
                </select>
                </div>
                </div>
                {/* <!-- Categories Table --> */}
                <div className="overflow-x-auto">
                <table className="w-full text-left">
                <thead>
                <tr className="bg-surface-container-low/50">
                <th className="px-6 py-4 text-xs font-black text-on-surface-variant uppercase tracking-widest w-20">No</th>
                <th className="px-6 py-4 text-xs font-black text-on-surface-variant uppercase tracking-widest">IMAGE</th>
                <th className="px-6 py-4 text-xs font-black text-on-surface-variant uppercase tracking-widest">Name</th>
                <th className="px-6 py-4 text-xs font-black text-on-surface-variant uppercase tracking-widest text-right">ACTION</th>
                </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/5">
                {/* <!-- Row 1 --> */}
                <tr className="hover:bg-surface-container-low/30 transition-colors group">
                <td className="px-6 py-4 font-body text-sm font-bold text-on-surface-variant">01</td>
                <td className="px-6 py-4">
                <div className="w-12 h-12 rounded-full overflow-hidden ring-4 ring-surface-container-low transition-all group-hover:ring-primary/10">
                <img className="w-full h-full object-cover" data-alt="A clean product category shot for Electronics, showing a pair of high-end minimalist white headphones and a sleek smartphone arranged artistically on a light indigo pedestal. The lighting is soft and professional with an emphasis on high-tech clarity and premium materials. The background is a soft gradient of light lavender and pure white." src="https://www.gstatic.com/labs-code/stitch/stitch-placeholder-300x300.svg"/>
                </div>
                </td>
                <td className="px-6 py-4 font-headline font-bold text-on-surface">Electronics</td>
                <td className="px-6 py-4 text-right">
                <div className="flex items-center justify-end gap-2">
                <button className="p-2 rounded-lg text-secondary hover:bg-secondary-container/50 transition-colors">
                <span className="material-symbols-outlined text-[20px]" data-icon="edit">edit</span>
                </button>
                <button className="p-2 rounded-lg text-error hover:bg-error-container/50 transition-colors">
                <span className="material-symbols-outlined text-[20px]" data-icon="delete">delete</span>
                </button>
                </div>
                </td>
                </tr>
                {/* <!-- Row 2 --> */}
                <tr className="hover:bg-surface-container-low/30 transition-colors group">
                <td className="px-6 py-4 font-body text-sm font-bold text-on-surface-variant">02</td>
                <td className="px-6 py-4">
                <div className="w-12 h-12 rounded-full overflow-hidden ring-4 ring-surface-container-low transition-all group-hover:ring-primary/10">
                <img className="w-full h-full object-cover" data-alt="A high-fashion category thumbnail showcasing a folded premium cashmere sweater in a neutral cream tone, accompanied by a luxury leather handbag. The shot is an editorial flat lay with soft morning shadows, set against a pristine white studio background. The mood is sophisticated and evokes high-end retail luxury in a clean, modern style." src="https://www.gstatic.com/labs-code/stitch/stitch-placeholder-300x300.svg"/>
                </div>
                </td>
                <td className="px-6 py-4 font-headline font-bold text-on-surface">Fashion</td>
                <td className="px-6 py-4 text-right">
                <div className="flex items-center justify-end gap-2">
                <button className="p-2 rounded-lg text-secondary hover:bg-secondary-container/50 transition-colors">
                <span className="material-symbols-outlined text-[20px]" data-icon="edit">edit</span>
                </button>
                <button className="p-2 rounded-lg text-error hover:bg-error-container/50 transition-colors">
                <span className="material-symbols-outlined text-[20px]" data-icon="delete">delete</span>
                </button>
                </div>
                </td>
                </tr>
                {/* <!-- Row 3 --> */}
                <tr className="hover:bg-surface-container-low/30 transition-colors group">
                <td className="px-6 py-4 font-body text-sm font-bold text-on-surface-variant">03</td>
                <td className="px-6 py-4">
                <div className="w-12 h-12 rounded-full overflow-hidden ring-4 ring-surface-container-low transition-all group-hover:ring-primary/10">
                <img className="w-full h-full object-cover" data-alt="A minimalist Home and Living category image featuring a small geometric ceramic vase with a single dried eucalyptus branch. The scene is bathed in bright, soft light, emphasizing texture and clean lines. The palette includes muted earth tones and whites, creating a serene, Scandinavian-inspired e-commerce aesthetic for home decor." src="https://www.gstatic.com/labs-code/stitch/stitch-placeholder-300x300.svg"/>
                </div>
                </td>
                <td className="px-6 py-4 font-headline font-bold text-on-surface">Home &amp; Living</td>
                <td className="px-6 py-4 text-right">
                <div className="flex items-center justify-end gap-2">
                <button className="p-2 rounded-lg text-secondary hover:bg-secondary-container/50 transition-colors">
                <span className="material-symbols-outlined text-[20px]" data-icon="edit">edit</span>
                </button>
                <button className="p-2 rounded-lg text-error hover:bg-error-container/50 transition-colors">
                <span className="material-symbols-outlined text-[20px]" data-icon="delete">delete</span>
                </button>
                </div>
                </td>
                </tr>
                {/* <!-- Row 4 --> */}
                <tr className="hover:bg-surface-container-low/30 transition-colors group">
                <td className="px-6 py-4 font-body text-sm font-bold text-on-surface-variant">04</td>
                <td className="px-6 py-4">
                <div className="w-12 h-12 rounded-full overflow-hidden ring-4 ring-surface-container-low transition-all group-hover:ring-primary/10">
                <img className="w-full h-full object-cover" data-alt="A luxury skincare category image showing a frosted glass serum bottle with a metallic dropper, resting on a clean piece of white marble. Soft water ripples are visible in the foreground, creating a refreshing and premium beauty look. The lighting is bright and cool-toned, aligning with professional cosmetic photography standards for high-end brands." src="https://www.gstatic.com/labs-code/stitch/stitch-placeholder-300x300.svg"/>
                </div>
                </td>
                <td className="px-6 py-4 font-headline font-bold text-on-surface">Beauty &amp; Care</td>
                <td className="px-6 py-4 text-right">
                <div className="flex items-center justify-end gap-2">
                <button className="p-2 rounded-lg text-secondary hover:bg-secondary-container/50 transition-colors">
                <span className="material-symbols-outlined text-[20px]" data-icon="edit">edit</span>
                </button>
                <button className="p-2 rounded-lg text-error hover:bg-error-container/50 transition-colors">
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
                <p className="text-sm font-medium text-on-surface-variant">Showing <span className="font-bold text-on-surface">4</span> of <span className="font-bold text-on-surface">48</span> categories</p>
                <div className="flex items-center gap-2">
                <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-outline-variant/20 hover:bg-surface-container-high transition-colors">
                <span className="material-symbols-outlined text-[18px]" data-icon="chevron_left">chevron_left</span>
                </button>
                <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-primary text-on-primary font-bold text-xs">1</button>
                <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-outline-variant/20 hover:bg-surface-container-high transition-colors text-xs font-bold">2</button>
                <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-outline-variant/20 hover:bg-surface-container-high transition-colors text-xs font-bold">3</button>
                <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-outline-variant/20 hover:bg-surface-container-high transition-colors">
                <span className="material-symbols-outlined text-[18px]" data-icon="chevron_right">chevron_right</span>
                </button>
                </div>
                </div>
                </div>
                </section>
                
            </div>
        </div>
    );
};

export default Category;