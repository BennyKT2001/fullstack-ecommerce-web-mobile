import React, { useState } from 'react';
import Pagination from '../Pagination';
import { Link } from 'react-router-dom';

const DeactivateSeller = () => {

    const [perPage, setPerPage] = useState(5);
    const [currentPage, setCurrentPage] = useState(1);
    const [searchValue, setSearchValue] = useState('');

    return (
        <div className="p-8 space-y-8 bg-gray-150 min-h-screen">
                {/* <!-- Hero Header --> */}
                <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div className="space-y-2">
                        <h2 className="font-headline text-4xl font-extrabold tracking-tight text-on-surface">Deactivate Seller</h2>
                        <p className="text-on-surface-variant max-w-lg leading-relaxed">
                            Manage seller account status and marketplace access. Deactivating a seller will temporarily hide their listings and restrict portal access.
                        </p>
                    </div>
                    <div className="flex gap-4">
                        <button className="px-4 py-2 text-sm font-semibold text-blue-800 border border-primary/20 rounded-xl hover:bg-primary/5 transition-colors">
                            Bulk Actions
                        </button>
                        <button className="px-4 py-2 text-sm font-semibold bg-blue-800 text-white rounded-xl shadow-md hover:opacity-90 transition-opacity">
                            Export List
                        </button>
                    </div>
                </div>
                {/* <!-- Bento Card for Controls & Table --> */}
                <div className="rounded-[1.5rem] shadow-[0_12px_40px_rgba(27,27,33,0.04)] bg-white overflow-hidden">
                    {/* <!-- Table Controls --> */}
                    <div className="p-6 flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="relative bg-gray-100 rounded-sm w-full md:w-80">
                            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm">filter_list</span>
                            <input className="w-full pl-10 pr-4 py-2.5 bg-surface-container-low border-none rounded-lg text-sm focus:ring-2 focus:ring-primary/10 transition-all" placeholder="Filter by name or email..." type="text"/>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-xs font-medium text-on-surface-variant">Rows per page:</span>
                            <select value={perPage} onChange={(e) => setPerPage(parseInt(e.target.value))} className="bg-gray-100 border-none rounded-lg text-xs font-bold py-2 pl-3 pr-8 focus:ring-0 cursor-pointer">
                            <option value="5">5</option>
                            <option value="10">10</option>
                            <option value="15">15</option>
                            <option value="20">20</option>
                            </select>
                        </div>
                    </div>

                    {/* <!-- Data Table --> */}
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-blue-800 text-white uppercase tracking-wider font-bold text-xs">
                                    <th className="px-6 py-4 text-[11px] font-extrabold uppercase tracking-widest">
                                        Seller No.
                                    </th>
                                    <th className="px-6 py-4 text-[11px] font-extrabold uppercase tracking-widest ">
                                        Seller
                                    </th>
                                    <th className="px-6 py-4 text-[11px] font-extrabold uppercase tracking-widest">
                                        Contact Info
                                    </th>
                                    <th className="px-6 py-4 text-[11px] font-extrabold uppercase tracking-widest">
                                        Payment Status
                                    </th>
                                    <th className="px-6 py-4 text-[11px] font-extrabold uppercase tracking-widest">
                                        Account Status
                                    </th>
                                    <th className="px-6 py-4 text-[11px] font-extrabold uppercase tracking-widest text-right">
                                        Action
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-surface-container-low">
                                {/* <!-- Row 1 --> */}
                                <tr className="hover:bg-gray-200 transition-colors group">
                                    <td className="px-6 py-5 text-sm font-medium text-on-surface-variant">#1024</td>
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-3">
                                            <img className="w-10 h-10 rounded-lg object-cover" data-alt="A minimalist logo for a boutique coffee roaster called 'Urban Bean'. The logo features a stylized coffee bean in deep indigo and wood tones on a clean white background. High-quality digital graphic designed for a premium marketplace dashboard." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVx7wZIcMg7wRFQCCxy9qTU4XKMNCVaF_O9t1fqC-M9uUeQHiTZrX8O6rdXfDLhl5puqhZKAiqjuF2lJ_b3y0VslfUy52TMFPhWF8uAoW__9ILRyBLqPeH0biHIpKX-vQwUoaE6jr1vV9Mf7T73J_wqcWc9yXMCTACgoWzhq9w8m4RkopuH5LqREGQTf1vaiI_ar0ge1FFkpHSHcJqaYqwaO_o56SamhNwWGXug09hdr19hIYFrZUDYg"/>
                                            <div>
                                                <p className="text-sm font-bold text-on-surface">Urban Bean Roastery</p>
                                                <p className="text-xs text-on-surface-variant">Artisan Coffee</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 text-sm text-on-surface-variant">orders@urbanbean.com</td>
                                    <td className="px-6 py-5">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-secondary-container text-on-secondary-fixed-variant">
                                            Verified
                                        </span>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-primary"></span>
                                            <span className="text-xs font-bold text-primary">Active</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 text-right">
                                        <Link to="" className="p-2 bg-blue-100/100 text-on-primary-fixed-variant rounded-xl hover:bg-primary-container hover:text-on-primary transition-all">
                                            <span className="material-symbols-outlined text-blue-800 text-xl">visibility</span>
                                        </Link>
                                    </td>
                                    </tr>
                                {/* <!-- Row 2 --> */}
                                <tr className="hover:bg-gray-200 transition-colors group">
                                    <td className="px-6 py-5 text-sm font-medium text-on-surface-variant">#1025</td>
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-3">
                                            <img className="w-10 h-10 rounded-lg object-cover" data-alt="A sleek, modern brand mark for 'Nova Electronics'. The icon uses sharp geometric lines forming an 'N' with a gradient of indigo and deep blue. It is presented on a soft gray background, conveying tech-forward innovation and reliable quality." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCALxs-clSPIOi4JgAQD1OW1xwd__XIDlY9tQl5DFMx4bmK_dSNchUcetlIxZ9RMqT75HrbLW5yK-M3an79bnvZZHyNbg-f7iIV9-FG7YDA4EDKKH_p_seiodh_HHuAqy0asxskBkslZRupbxnMoCHB-XspRQwYMqGA4yeEES3AEC4iW66XALD0sOzchxHcuOiFIhgqZFWcHBuNi1a9hxj0Yf77oLujlwBr9k_gRwwW9hvwJSBEZs6vZA"/>
                                            <div>
                                                <p className="text-sm font-bold text-on-surface">Nova Electronics</p>
                                                <p className="text-xs text-on-surface-variant">Gadgets &amp; Tech</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 text-sm text-on-surface-variant">support@novaelectro.io</td>
                                    <td className="px-6 py-5">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-tertiary-fixed text-on-tertiary-fixed-variant">
                                            Pending
                                        </span>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-error"></span>
                                            <span className="text-xs font-bold text-error">Suspended</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 text-right">
                                        <Link to="" className="p-2 bg-blue-100/100 text-on-primary-fixed-variant rounded-xl hover:bg-primary-container hover:text-on-primary transition-all">
                                            <span className="material-symbols-outlined text-blue-800 text-xl">visibility</span>
                                        </Link>
                                    </td>
                                    </tr>
                                {/* <!-- Row 3 --> */}
                                <tr className="hover:bg-gray-200 transition-colors group">
                                    <td className="px-6 py-5 text-sm font-medium text-on-surface-variant">#1028</td>
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-3">
                                            <img className="w-10 h-10 rounded-lg object-cover" data-alt="Brand identity for 'Floral &amp; Fern' flower delivery service. A delicate botanical illustration of a fern leaf in soft muted greens and ink-indigo. The style is organic and sophisticated, suitable for a high-end e-commerce admin interface." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCaa2rG0mkqSxMM3QbXA5zl6fsJyjKkhbgFstuNZeH3djqaw_BTOLgtmD5CI_Fr--ZHJBo_0hLLvuJpyyoD05ZsuR4je0ZyCWU85wG7UajLR32x8xHj-UgaNSzPNQLVAXh8tskuAJnuyXKfTqDCSR3trbNPWxyLreiLcBLqoLU1nlCFkoGX5arA_EeKH6BH30USg0ul1UMA2pVkCIpgd7x5F73kfSL_ygU2tLSRLMADz0c39vwHUeuhDA"/>
                                            <div>
                                                <p className="text-sm font-bold text-on-surface">Floral &amp; Fern</p>
                                                <p className="text-xs text-on-surface-variant">Home &amp; Garden</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 text-sm text-on-surface-variant">hello@floralfern.com</td>
                                    <td className="px-6 py-5">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-secondary-container text-on-secondary-fixed-variant">
                                            Verified
                                        </span>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-primary"></span>
                                            <span className="text-xs font-bold text-primary">Active</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 text-right">
                                        <Link to="" className="p-2 bg-blue-100/100 text-on-primary-fixed-variant rounded-xl hover:bg-primary-container hover:text-on-primary transition-all">
                                            <span className="material-symbols-outlined text-blue-800 text-xl">visibility</span>
                                        </Link>
                                    </td>
                                </tr>
                                {/* <!-- Row 4 --> */}
                                <tr className="hover:bg-gray-200 transition-colors group">
                                    <td className="px-6 py-5 text-sm font-medium text-on-surface-variant">#1031</td>
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-3">
                                            <img className="w-10 h-10 rounded-lg object-cover" data-alt="Luxury fashion label 'Apex Attire' logo. A bold, minimalist triangle shape representing a mountain peak, rendered in premium dark indigo. The background is a crisp white linen texture, embodying high-end retail elegance and professional marketplace standards." src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3jJE6eLPDzGeR49he-9xHHnsakvoWzxlTxFBDatV9OmbM22m0PSnhFrx-R50JG2ruuwKBfYPwIAu5jH_Qy7IkUl2YYCi2h7VcdLbkPX5CmNUbr-l-uybO4mIPkLhMQNesq1TapqoymF0PCeQ2x27pgwqF9rflBf4z_le_KApSRL_zwI2q5xI5KoFhUqmGakvpeTqT0qMLIDfq62wasVZmZU0PItM5_9zERNHA9VPoYDNGlWBgr-89KA"/>
                                            <div>
                                                <p className="text-sm font-bold text-on-surface">Apex Attire</p>
                                                <p className="text-xs text-on-surface-variant">Luxury Fashion</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 text-sm text-on-surface-variant">admin@apexattire.co</td>
                                    <td className="px-6 py-5">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-secondary-container text-on-secondary-fixed-variant">
                                            Verified
                                        </span>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-primary"></span>
                                            <span className="text-xs font-bold text-primary">Active</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 text-right">
                                        <Link to="" className="p-2 bg-blue-100/100 text-on-primary-fixed-variant rounded-xl hover:bg-primary-container hover:text-on-primary transition-all">
                                            <span className="material-symbols-outlined text-blue-800 text-xl">visibility</span>
                                        </Link>
                                    </td>
                                </tr>
                                {/* <!-- Row 5 --> */}
                                <tr className="hover:bg-gray-200 transition-colors group">
                                    <td className="px-6 py-5 text-sm font-medium text-on-surface-variant">#1040</td>
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-3">
                                            <img className="w-10 h-10 rounded-lg object-cover" data-alt="A modern and friendly logo for 'Pet Paradise'. It features a simple outline of a dog and cat silhouette in a soft indigo hue. The lighting is bright and cheerful, designed for a user-friendly and approachable marketplace administrator dashboard." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBgG4zYKs4H9pWt_ypGOOdpx9upqhvK7-ptgidCYXwn1TwgCqGGKrxAa0XzIPfkRFvxMof2zHf_M1W2x0S_YR_36qeOH2pgJ4owZ8qFFjGsSe8dCjJcfToTK0DGrbxx0wkH0YU-vcrmPyfR8cv5DkaNufDmCBGenkgxRNm7AJJ-0jLNu244npYxuvhW0fPQVuLEw_Fl4RpBCHNFPbgXtXRBhhkYLtex3-rTEA5QHaZaAllVHhAmurQlog"/>
                                            <div>
                                                <p className="text-sm font-bold text-on-surface">Pet Paradise</p>
                                                <p className="text-xs text-on-surface-variant">Pet Supplies</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 text-sm text-on-surface-variant">care@petparadise.com</td>
                                    <td className="px-6 py-5">
                                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-tertiary-fixed text-on-tertiary-fixed-variant">
                                            Pending
                                        </span>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-primary"></span>
                                            <span className="text-xs font-bold text-primary">Active</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 text-right">
                                        <Link to="" className="p-2 bg-blue-100/100 text-on-primary-fixed-variant rounded-xl hover:bg-primary-container hover:text-on-primary transition-all">
                                            <span className="material-symbols-outlined text-blue-800 text-xl">visibility</span>
                                        </Link>
                                    </td>
                                </tr>
                            </tbody>
                        </table>

                        {/* <!-- Pagination --> */}
                        <div className="px-6 py-5 bg-surface-container-lowest border-t border-surface-container-low flex items-center justify-between">
                            <p className="text-sm text-on-surface-variant">Showing <span className="font-bold text-on-surface">1</span> to <span className="font-bold text-on-surface">3</span> of <span className="font-bold text-on-surface">24</span> sellers</p>
                            <div className="flex items-center gap-1">
                                <Pagination pageNumber={currentPage} setPageNumber={setCurrentPage} totalItems={24} perPage={perPage} showItem={1} />
                            </div>
                        </div>
                        {/* <div className="p-6 flex items-center justify-between bg-surface-container-low/20">
                            <p className="text-xs text-on-surface-variant">
                                Showing <span className="font-bold text-on-surface">1 - 5</span> of 124 sellers
                            </p>
                            <div className="flex items-center gap-2">
                                <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-container-high transition-colors text-on-surface-variant disabled:opacity-30" disabled="">
                                    <span className="material-symbols-outlined text-sm">chevron_left</span>
                                </button>
                                <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-primary text-on-primary font-bold text-xs">1</button>
                                <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-container-high transition-colors text-on-surface-variant font-bold text-xs">2</button>
                                <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-container-high transition-colors text-on-surface-variant font-bold text-xs">3</button>
                                    <span className="text-on-surface-variant mx-1">...</span>
                                <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-container-high transition-colors text-on-surface-variant font-bold text-xs">25</button>
                                <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-container-high transition-colors text-on-surface-variant">
                                    <span className="material-symbols-outlined text-sm">chevron_right</span>
                                </button>
                            </div>
                        </div> */}
                    </div>
                </div>
                {/* <!-- Contextual Warning / Information --> */}
                <div className="mt-8 p-6 rounded-xl bg-red-100 border border-tertiary-fixed-dim/20 flex gap-4 items-start">
                    <span className="material-symbols-outlined text-tertiary">info</span>
                    <div>
                        <h4 className="text-sm font-bold text-on-tertiary-fixed">I
                            mportant Deactivation Policy
                        </h4>
                        <p className="text-xs text-on-tertiary-fixed-variant leading-relaxed mt-1">
                            Sellers with pending orders or unresolved disputes cannot be fully deactivated until all transactions are cleared. Toggling a status will trigger an automated email notification to the seller's registered email address.
                        </p>
                    </div>
                </div>
        </div>
    );
};

export default DeactivateSeller;