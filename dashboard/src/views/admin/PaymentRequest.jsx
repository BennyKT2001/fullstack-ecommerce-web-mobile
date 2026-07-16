import React from 'react';
// import { FixedSizeList as List } from 'react-window';

const PaymentRequest = () => {
    return (
        <div className="p-8 space-y-8 bg-gray-150 min-h-screen">
            <div className="p-8 space-y-8">
                {/* <!-- Header Section --> */}
                <div className="flex justify-between items-end">
                    <div className="space-y-1">
                        <h1 className="text-3xl font-extrabold tracking-tight font-headline text-on-surface">Withdrawal Request</h1>
                        <p className="text-on-surface-variant">Manage and review pending payouts to vendors and partners.</p>
                    </div>
                    <div className="flex gap-3">
                        <button className="px-5 py-2.5 rounded-xl border border-outline-variant text-on-surface font-semibold hover:bg-surface-container-low transition-colors flex items-center gap-2">
                            <span className="material-symbols-outlined text-lg">filter_list</span>
                            Filter
                        </button>
                        <button className="px-5 py-2.5 rounded-xl border border-outline-variant text-on-surface font-semibold hover:bg-surface-container-low transition-colors flex items-center gap-2">
                            <span className="material-symbols-outlined text-lg">download</span>
                            Export
                        </button>
                    </div>
                </div>

                {/* <!-- Dashboard Stats Bento (Optional but adds value) --> */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-surface-container-lowest p-6 rounded-xl space-y-2">
                        <p className="text-sm font-medium text-on-surface-variant">Total Pending</p>
                        <div className="flex items-baseline gap-2">
                            <h3 className="text-2xl font-bold font-headline">$24,500.00</h3>
                            <span className="text-xs font-bold text-tertiary px-2 py-0.5 bg-tertiary-fixed rounded-full">12 Requests</span>
                        </div>
                    </div>
                    <div className="bg-surface-container-lowest p-6 rounded-xl space-y-2">
                        <p className="text-sm font-medium text-on-surface-variant">Approved Today</p>
                        <div className="flex items-baseline gap-2">
                            <h3 className="text-2xl font-bold font-headline">$8,230.50</h3>
                            <span className="text-xs font-bold text-primary px-2 py-0.5 bg-primary-fixed rounded-full">+4.2%</span>
                        </div>
                    </div>
                    <div className="bg-surface-container-lowest p-6 rounded-xl space-y-2">
                        <p className="text-sm font-medium text-on-surface-variant">Avg. Processing Time</p>
                        <div className="flex items-baseline gap-2">
                            <h3 className="text-2xl font-bold font-headline">1.4 Days</h3>
                            <span className="text-xs font-bold text-on-secondary-fixed-variant px-2 py-0.5 bg-secondary-fixed rounded-full">-2h</span>
                        </div>
                    </div>
                </div>

                {/* <!-- Table Section --> */}
                <div className="bg-surface-container-lowest rounded-xl overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-surface-container-low">
                                    <th className="px-6 py-4 text-sm font-bold text-on-surface-variant font-headline first:rounded-tl-xl">No</th>
                                    <th className="px-6 py-4 text-sm font-bold text-on-surface-variant font-headline">Amount</th>
                                    <th className="px-6 py-4 text-sm font-bold text-on-surface-variant font-headline">Status</th>
                                    <th className="px-6 py-4 text-sm font-bold text-on-surface-variant font-headline">Date</th>
                                    <th className="px-6 py-4 text-sm font-bold text-on-surface-variant font-headline last:rounded-tr-xl">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-surface-container-high">
                                {/* <!-- Row 1 --> */}
                                <tr className="hover:bg-surface-container-low transition-colors group">
                                    <td className="px-6 py-5 text-sm font-medium text-on-surface">#WR-2940</td>
                                    <td className="px-6 py-5 text-sm font-bold text-on-surface">$1,200.00</td>
                                    <td className="px-6 py-5">
                                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-tertiary-fixed text-on-tertiary-fixed-variant">
                                            Pending
                                        </span>
                                    </td>
                                    <td className="px-6 py-5 text-sm text-on-surface-variant">Oct 24, 2023</td>
                                    <td className="px-6 py-5">
                                        <button className="w-8 h-8 rounded-lg flex items-center justify-center text-primary bg-primary/5 hover:bg-primary hover:text-on-primary transition-all active:scale-90">
                                            <span className="material-symbols-outlined text-lg">visibility</span>
                                        </button>
                                    </td>
                                </tr>
                                {/* <!-- Row 2 --> */}
                                <tr className="hover:bg-surface-container-low transition-colors group">
                                    <td className="px-6 py-5 text-sm font-medium text-on-surface">#WR-2939</td>
                                    <td className="px-6 py-5 text-sm font-bold text-on-surface">$4,500.00</td>
                                    <td className="px-6 py-5">
                                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-primary-fixed text-on-primary-fixed-variant">
                                            Approved
                                        </span>
                                    </td>
                                    <td className="px-6 py-5 text-sm text-on-surface-variant">Oct 23, 2023</td>
                                    <td className="px-6 py-5">
                                        <button className="w-8 h-8 rounded-lg flex items-center justify-center text-primary bg-primary/5 hover:bg-primary hover:text-on-primary transition-all active:scale-90">
                                            <span className="material-symbols-outlined text-lg">visibility</span>
                                        </button>
                                    </td>
                                </tr>
                                {/* <!-- Row 3 --> */}
                                <tr className="hover:bg-surface-container-low transition-colors group">
                                    <td className="px-6 py-5 text-sm font-medium text-on-surface">#WR-2938</td>
                                    <td className="px-6 py-5 text-sm font-bold text-on-surface">$750.25</td>
                                    <td className="px-6 py-5">
                                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-error-container text-on-error-container">
                                            Rejected
                                        </span>
                                    </td>
                                    <td className="px-6 py-5 text-sm text-on-surface-variant">Oct 22, 2023</td>
                                    <td className="px-6 py-5">
                                        <button className="w-8 h-8 rounded-lg flex items-center justify-center text-primary bg-primary/5 hover:bg-primary hover:text-on-primary transition-all active:scale-90">
                                            <span className="material-symbols-outlined text-lg">visibility</span>
                                        </button>
                                    </td>
                                </tr>
                                {/* <!-- Row 4 --> */}
                                <tr className="hover:bg-surface-container-low transition-colors group">
                                    <td className="px-6 py-5 text-sm font-medium text-on-surface">#WR-2937</td>
                                    <td className="px-6 py-5 text-sm font-bold text-on-surface">$12,800.00</td>
                                    <td className="px-6 py-5">
                                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-tertiary-fixed text-on-tertiary-fixed-variant">
                                            Pending
                                        </span>
                                    </td>
                                    <td className="px-6 py-5 text-sm text-on-surface-variant">Oct 22, 2023</td>
                                    <td className="px-6 py-5">
                                        <button className="w-8 h-8 rounded-lg flex items-center justify-center text-primary bg-primary/5 hover:bg-primary hover:text-on-primary transition-all active:scale-90">
                                            <span className="material-symbols-outlined text-lg">visibility</span>
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* <!-- Pagination --> */}
                <div class="px-6 py-4 flex items-center justify-between bg-surface-container-lowest border-t border-surface-container-high">
                    <p class="text-sm text-on-surface-variant font-medium">Showing 4 of 128 requests</p>
                    <div class="flex items-center gap-2">
                        <button class="w-10 h-10 rounded-lg flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low disabled:opacity-50" disabled="">
                            <span class="material-symbols-outlined">chevron_left</span>
                        </button>
                        <button class="w-10 h-10 rounded-lg flex items-center justify-center bg-primary text-on-primary font-bold">1</button>
                        <button class="w-10 h-10 rounded-lg flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low font-medium">2</button>
                        <button class="w-10 h-10 rounded-lg flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low font-medium">3</button>
                        <button class="w-10 h-10 rounded-lg flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low">
                            <span class="material-symbols-outlined">chevron_right</span>
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default PaymentRequest;