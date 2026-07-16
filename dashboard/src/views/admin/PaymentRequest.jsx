import React from 'react';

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

            </div>
        </div>
    );
};

export default PaymentRequest;