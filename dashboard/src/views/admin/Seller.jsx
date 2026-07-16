import React from 'react';
import { useState } from 'react';
import Pagination from '../Pagination';
import { Link } from 'react-router-dom';

const Seller = () => {

    const [perPage, setPerPage] = useState(5);
    const [currentPage, setCurrentPage] = useState(1);
    const [searchValue, setSearchValue] = useState('');
    const [showCategoryForm, setShowCategoryForm] = useState(false);

    return (
        <div>
            {/* <!-- Page Content --> */}
            <div className="p-8">
                <div className="mb-8">
                    <h2 className="font-headline text-3xl font-extrabold text-on-surface tracking-tight">Sellers</h2>
                    <p className="text-on-surface-variant mt-1">Manage and monitor your vendor ecosystem.</p>
                </div>
                {/* <!-- Table Controls --> */}
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-4 bg-surface-container-lowest p-1 rounded-xl shadow-sm">
                        <div className="relative bg-white">
                            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg">filter_list</span>
                            <input className="pl-10 pr-4 py-2 border-none focus:ring-0 text-sm w-64" placeholder="Search by shop name..." type="text" value={searchValue} onChange={(e) => setSearchValue(e.target.value)}/>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-sm text-on-surface-variant">Rows per page:</span>
                        <select className="bg-white border-none rounded-lg text-sm font-medium py-2 px-4 shadow-sm focus:ring-2 focus:ring-primary/10" value={perPage} onChange={(e) => setPerPage(parseInt(e.target.value))}>
                        <option value="5">5</option>
                        <option value="10">10</option>
                        <option value="15">15</option>
                        <option value="20">20</option>
                        </select>
                    </div>
                </div>
                {/* <!-- Sellers Table (Bento Card Style) --> */}
                <div className="bg-surface-container-lowest rounded-2xl shadow-[0_12px_40px_rgba(27,27,33,0.04)] overflow-hidden">
                    <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-blue-800">
                        <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-white">No</th>
                        <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-white">Image</th>
                        <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-white">Name</th>
                        <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-white">Shop Name</th>
                        <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-white">Payment Status</th>
                        <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-white">Email</th>
                        <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-white">Region</th>
                        <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-white">District</th>
                        <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-white">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y bg-white divide-surface-container-low">
                        {/* <!-- Entry 1 --> */}
                        <tr className="hover:bg-surface-container-lowest/50 transition-colors group">
                            <td className="px-6 py-5 text-sm font-medium text-on-surface-variant">01</td>
                            <td className="px-6 py-5">
                                <img className="w-12 h-12 rounded-xl object-cover ring-2 ring-surface-container-high group-hover:ring-primary-fixed transition-all" data-alt="A portrait of a young female entrepreneur with a confident smile, wearing a stylish business-casual outfit. The lighting is warm and natural, suggesting a bright and airy studio environment. The aesthetic is clean and modern, consistent with high-end SaaS dashboard imagery, featuring a soft-focus background of professional decor." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBmSAhuLp6Hc5HGzRsk5E2-3ONJNH3mrPu7LyKB2nMfb8OmKfGSLMZ06NN71-nRVINS49Hent4wUS4EEvZ9wWEklzNnL5u0zthCRM3JnYs9I9mC6vo7HsNdBpptejgC_uCnqobR5ELDreumAUXN5oqFyeyLyQuvu-Jmg1x4PbhGsUMl4VIRj4KAS8vnkIutLtjecacpupHwj2-kOXXueTY_qYXYhtYXk1QFG8uLi8Y4DCFbktcnQvvfIg"/>
                            </td>
                            <td className="px-6 py-5 text-sm font-bold text-on-surface">Arlene McCoy</td>
                            <td className="px-6 py-5 text-sm text-blue-800 font-semibold">Urban Elegance</td>
                            <td className="px-6 py-5">
                                <span className="inline-flex items-center px-2.5 py-1  rounded-full text-xs font-bold bg-green-100 text-on-secondary-fixed-variant">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-600 mr-1.5"></span> 
                                    Verified
                                </span>
                            </td>
                            <td className="px-6 py-5 text-sm text-on-surface-variant">arlene.m@elegance.com</td>
                            <td className="px-6 py-5 text-sm text-on-surface-variant">Dhaka</td>
                            <td className="px-6 py-5 text-sm text-on-surface-variant">Gulshan</td>
                            <td className="px-6 py-5">
                            <Link to="" className="p-2 bg-blue-100/100 text-on-primary-fixed-variant rounded-xl hover:bg-primary-container hover:text-on-primary transition-all">
                                <span className="material-symbols-outlined text-blue-800 text-xl">visibility</span>
                            </Link>
                            </td>
                        </tr>
                        {/* <!-- Entry 2 --> */}
                        <tr className="hover:bg-surface-container-lowest/50 transition-colors group">
                            <td className="px-6 py-5 text-sm font-medium text-on-surface-variant">02</td>
                            <td className="px-6 py-5">
                                <img className="w-12 h-12 rounded-xl object-cover ring-2 ring-surface-container-high group-hover:ring-primary-fixed transition-all" data-alt="A professional headshot of a male artisan in his 30s, wearing an apron over a crisp white shirt. He is standing in a brightly lit woodworking studio. The photography is sharp and high-contrast with a cool blue undertone that aligns with the dashboard's indigo theme, projecting a sense of quality and craftsmanship." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDeONAPZ7rOz7KG-Y0h4DNhc7gjIfHkQ9QoTsEFc58xPZWk8p7NynxYGDzKkKK3fi1-_L5QZCeLlMt6E3k8MrYcCB8y_oBnvgcxNJ2hXAWUWaQXSdd4bNDplmOJ5y29xXWfWuxQeBf--2MKvBA5q6lJlHLOqYKSaSIlz6jiOv7tU4wDZsQBMFiw3VbAjt6KJB9u8MmPf05aoZKUtly0Cj-gzIn9Vm6FL8ZC5O5bxjB4oBYR--yhiR-ovA"/>
                            </td>
                            <td className="px-6 py-5 text-sm font-bold text-on-surface">Brooklyn Simmons</td>
                            <td className="px-6 py-5 text-sm text-blue-800 font-semibold">Timber &amp; Thread</td>
                            <td className="px-6 py-5">
                                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-orange-100 text-on-tertiary-fixed-variant">
                                <span className="w-1.5 h-1.5 rounded-full bg-orange-600 mr-1.5"></span> 
                                    Pending
                                </span>
                            </td>
                            <td className="px-6 py-5 text-sm text-on-surface-variant">b.simmons@timber.com</td>
                            <td className="px-6 py-5 text-sm text-on-surface-variant">Chittagong</td>
                            <td className="px-6 py-5 text-sm text-on-surface-variant">Agrabad</td>
                            <td className="px-6 py-5">
                            <Link to="" className="p-2 bg-blue-100/100 text-on-primary-fixed-variant rounded-xl hover:bg-primary-container hover:text-on-primary transition-all">
                                <span className="material-symbols-outlined text-blue-800 text-xl">visibility</span>
                            </Link>
                            </td>
                        </tr>
                        {/* <!-- Entry 3 --> */}
                        <tr className="hover:bg-surface-container-lowest/50 transition-colors group">
                            <td className="px-6 py-5 text-sm font-medium text-on-surface-variant">03</td>
                            <td className="px-6 py-5">
                                <img className="w-12 h-12 rounded-xl object-cover ring-2 ring-surface-container-high group-hover:ring-primary-fixed transition-all" data-alt="A smiling, older professional woman in a bright yellow blazer, radiating positivity and expertise. She is positioned in a modern, minimalist office with large windows. The lighting is crisp and optimistic, utilizing white and soft indigo tones to match the BennyCart admin interface, emphasizing trustworthiness and success." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEND2ibfQ2qHFdJhfT4zcmyyuJ5JrKKiEx32opc2xfWpO86C0ltW_AJ-qawop1KyYUsy7-t3SsHS37mI-0kcoaDyqlSdPgNVnyFwGdo-rlE5sgjJ6CLgezQ3fw0pLzaUhuWtCT18IBa1MMV20bqfG0n_afJTQdKisrM_RZ8XT9o1FDfx8vDFqEtNeCR345zv3Q2wX3rOJMxzdG-OR31oDF7567B49eKKOIlPw6pFMdBFziIY4dejlggA"/>
                            </td>
                            <td className="px-6 py-5 text-sm font-bold text-on-surface">Dianne Russell</td>
                            <td className="px-6 py-5 text-sm text-blue-800 font-semibold">Radiant Blooms</td>
                            <td className="px-6 py-5">
                                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-green-100 text-on-secondary-fixed-variant">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-600 mr-1.5"></span> 
                                    Verified
                                </span>
                            </td>
                            <td className="px-6 py-5 text-sm text-on-surface-variant">dianne.r@blooms.io</td>
                            <td className="px-6 py-5 text-sm text-on-surface-variant">Sylhet</td>
                            <td className="px-6 py-5 text-sm text-on-surface-variant">Zindabazar</td>
                            <td className="px-6 py-5">
                            <Link to="" className="p-2 bg-blue-100/100 text-on-primary-fixed-variant rounded-xl hover:bg-primary-container hover:text-on-primary transition-all">
                                <span className="material-symbols-outlined text-blue-800 text-xl">visibility</span>
                            </Link>
                            </td>
                        </tr>
                    </tbody>
                    </table>
                    </div>
                    {/* <!-- Pagination --> */}
                    <div className="px-6 py-5 bg-surface-container-lowest border-t border-surface-container-low flex items-center justify-between">
                        <p className="text-sm text-on-surface-variant">Showing <span className="font-bold text-on-surface">1</span> to <span className="font-bold text-on-surface">3</span> of <span className="font-bold text-on-surface">24</span> sellers</p>
                        <div className="flex items-center gap-1">
                            <Pagination pageNumber={currentPage} setPageNumber={setCurrentPage} totalItems={24} perPage={perPage} showItem={1} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Seller;