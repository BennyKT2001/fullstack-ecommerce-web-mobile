import React, { useState } from "react";
import { Link } from "react-router-dom";

const OrderDetails = () => {
    const [status, setStatus] = useState("delivered");
    const [isUpdating, setIsUpdating] = useState(false);

    const handleUpdateStatus = () => {
        setIsUpdating(true);

        // Replace this with your API call later
        setTimeout(() => {
            setIsUpdating(false);
            console.log("Order status updated:", status);
        }, 500);
    };

    const copyTrackingCode = async () => {
        try {
            await navigator.clipboard.writeText("TRK-ZA-89104");
            alert("Tracking code copied!");
        } catch (error) {
            console.error("Failed to copy tracking code:", error);
        }
    };

    const products = [
        {
            name: "Wireless Noise-Canceling Headphones ANC Pro",
            details: "Color: Obsidian Black • SKU: HD-ANC-PRO",
            brand: "Sony / AudioTech",
            quantity: 1,
            unitPrice: "R 1,800.00",
            total: "R 1,800.00",
            image:
                "https://lh3.googleusercontent.com/aida-public/AB6AXuBhcBoJJaSqrEW8pdKzQttgTayuDTiXXmWQAQ2UdW4VBXAdmkUGYsZdK0Zl0OA5qPf34nvQeXumk_CCju4cwQGjEBtzG_GaTD7AU5S56hrK57IW1USU9tYSA-aXs44YmLrp6R85DQ-v-JFYlvuWm2akZu6Dycig96IT9DlJ_xZsoD6pHgioIVvo_k-wgtnoSPaucHeKfqVlM6IVvNtVcY6J9a9sWrmvp5rNR8HxRDfPMTq5KOfTWc3mlA",
        },
        {
            name: "Ergonomic Mechanical Keyboard RGB",
            details: "Switches: Gateron Brown • Hot-swappable",
            brand: "Keychron",
            quantity: 1,
            unitPrice: "R 950.00",
            total: "R 950.00",
            image:
                "https://lh3.googleusercontent.com/aida-public/AB6AXuD0W2Tp7idasIAzJfB-h7AgqviAGo-VnTl_dsvK4321uYoS8WtwYc1kT3oDA6vuXVF3NfQxS6FYdZI8IBX4KJbJ9xH5O2o3es0rVnc0IkTC_gLxwjn5SW8rYNowlhx8tOQqSrOXCGol8LlBU5S4DxFdjdKq4hRpwtNC86bpVyo_AOXvllWHFYXYaH4d0ndYy9jF4cY4Jbf9xluxl1Y7geaihyrUVe9f5zRzUvG4Aw94kaCnRs5nsG9wBw",
        },
        {
            name: "Leather Minimalist Desk Mat",
            details: "Size: 900x400mm • Chestnut Brown",
            brand: "Artisan Craft",
            quantity: 1,
            unitPrice: "R 250.00",
            total: "R 250.00",
            image:
                "https://lh3.googleusercontent.com/aida-public/AB6AXuCPIWUUnFqBUMCLzjiSX41a9fqrvXThkYW9ub2LkDP_IrRKu9q9nUHa_WnBkhHCZ3AZ52mSFESXjNHEaZ9QhO8f4PrE1uLJeMzpLc_IrHywRA0rby_0Opf0p10QsYJ6XrbhfEeQx95ExFpI4WNCDdYNavn1gNytv1qB5q--p5KXSa7xQd8j7DeVytvWkKEynsjL3tM9SN9nWhKRW_6-Kk9KGFTxIW98TUJ3c5Pj1l605u_UF9bE5yl38g",
        },
    ];

    return (
        <div className="p-8 space-y-8 bg-gray-150 min-h-screen">
            <div className="flex w-full flex-col">

                {/* =====================================================
                    TOP NAVIGATION / HEADER
                ====================================================== */}

                <div className="px-2 py-6 sm:px-6 lg:px-8 lg:pt-8">

                    {/* Breadcrumb & Back Link */}
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <Link
                            to="/admin/dashboard/orders"
                            className="group inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary-container"
                        >
                            <span className="material-symbols-outlined text-base transition-transform group-hover:-translate-x-1">
                                arrow_back
                            </span>

                            <span>Back to Orders</span>
                        </Link>

                        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-on-surface-variant">
                            <span>Admin Suite</span>
                            <span>/</span>
                            <span>Orders</span>
                            <span>/</span>
                            <span className="font-semibold text-on-surface">
                                #BC-89421
                            </span>
                        </div>
                    </div>

                    {/* Title & Actions */}
                    <div className="mt-6 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

                        {/* Title */}
                        <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-3">
                                <h1 className="font-headline text-2xl font-extrabold tracking-tight text-on-surface sm:text-3xl">
                                    Order Details
                                </h1>

                                <span className="inline-flex items-center rounded-full bg-secondary-fixed px-3 py-1 text-xs font-semibold text-on-secondary-fixed-variant">
                                    Standard Dispatch
                                </span>
                            </div>

                            <p className="text-sm font-body text-on-surface-variant">
                                Order{" "}
                                <span className="font-semibold text-primary">
                                    #BC-89421
                                </span>{" "}
                                • Placed on Oct 24, 2024 at 14:32 PM SAST
                            </p>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-wrap items-center gap-3">

                            {/* Status Selector */}
                            <div className="inline-flex items-center gap-2.5 rounded-lg bg-surface-container-lowest p-1.5 pl-3 shadow-sm">
                                <span className="h-2.5 w-2.5 rounded-full bg-surface-tint" />

                                <span className="text-xs font-bold uppercase tracking-wider text-on-surface">
                                    Status:
                                </span>

                                <select
                                    value={status}
                                    onChange={(e) => setStatus(e.target.value)}
                                    className="cursor-pointer bg-transparent pr-6 text-xs font-semibold text-primary outline-none"
                                >
                                    <option value="pending">
                                        Pending
                                    </option>

                                    <option value="processing">
                                        Processing
                                    </option>

                                    <option value="warehouse">
                                        Warehouse
                                    </option>

                                    <option value="placed">
                                        Placed
                                    </option>
                                    <option value="cancelled">
                                        Cancelled
                                    </option>
                                </select>
                            </div>

                            {/* Update Status */}
                            <button
                                type="button"
                                onClick={handleUpdateStatus}
                                disabled={isUpdating}
                                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-primary-container px-4 py-2.5 text-xs font-bold text-on-primary shadow-sm transition-all hover:opacity-95 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                            >
                                <span className="material-symbols-outlined text-sm">
                                    sync
                                </span>

                                <span>
                                    {isUpdating
                                        ? "Updating..."
                                        : "Update Status"}
                                </span>
                            </button>

                            {/* Print */}
                            <button
                                type="button"
                                onClick={() => window.print()}
                                className="inline-flex items-center gap-2 rounded-lg bg-surface-container-highest px-4 py-2.5 text-xs font-bold text-on-surface shadow-sm transition-colors hover:bg-surface-container-high cursor-pointer active:scale-95"
                            >
                                <span className="material-symbols-outlined text-sm">
                                    print
                                </span>

                                <span>Print Invoice</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* =====================================================
                    MAIN CONTENT
                ====================================================== */}

                <div className="flex flex-col gap-8 px-4 pb-12 sm:px-6 lg:px-8">

                    {/* =================================================
                        OVERVIEW CARDS
                    ================================================== */}

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">

                        {/* Order Reference */}
                        <div className="group relative flex flex-col justify-between overflow-hidden rounded-xl bg-surface-container-lowest p-5 shadow-sm transition-shadow hover:shadow-md">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                                    Order Reference
                                </span>

                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-container text-primary">
                                    <span className="material-symbols-outlined text-lg">
                                        receipt_long
                                    </span>
                                </div>
                            </div>

                            <div className="mt-4">
                                <div className="font-headline text-xl font-bold text-on-surface">
                                    #BC-89421
                                </div>

                                <div className="mt-1 flex items-center gap-1.5 text-xs text-on-surface-variant">
                                    <span className="material-symbols-outlined text-sm">
                                        schedule
                                    </span>

                                    <span>
                                        Oct 24, 2024 • 14:32 PM
                                    </span>
                                </div>
                            </div>

                            <div className="mt-4 flex items-center justify-between border-t border-surface-container pt-3 text-xs text-on-surface-variant">
                                <span>Channel: Direct Online</span>

                                <span className="font-medium text-primary">
                                    Prepaid
                                </span>
                            </div>
                        </div>

                        {/* Customer */}
                        <div className="group flex flex-col justify-between rounded-xl bg-surface-container-lowest p-5 shadow-sm transition-shadow hover:shadow-md">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                                    Delivered To
                                </span>

                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-container text-primary">
                                    <span className="material-symbols-outlined text-lg">
                                        person
                                    </span>
                                </div>
                            </div>

                            <div className="mt-4">
                                <div className="truncate font-headline text-base font-bold text-on-surface">
                                    Thabo Mokoena
                                </div>

                                <div className="mt-0.5 truncate text-xs text-on-surface-variant">
                                    thabo.mokoena@email.co.za
                                </div>

                                <div className="mt-1 text-xs font-medium text-primary">
                                    +27 82 555 0192
                                </div>
                            </div>

                            <div className="mt-4 flex items-center gap-1.5 border-t border-surface-container pt-3 text-xs text-on-surface-variant">
                                <span className="material-symbols-outlined text-sm text-surface-tint">
                                    verified
                                </span>

                                <span>
                                    Verified Account (Tier 2)
                                </span>
                            </div>
                        </div>

                        {/* Shipping Address */}
                        <div className="group flex flex-col justify-between rounded-xl bg-surface-container-lowest p-5 shadow-sm transition-shadow hover:shadow-md">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                                    Shipping Address
                                </span>

                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-surface-container text-primary">
                                    <span className="material-symbols-outlined text-lg">
                                        local_shipping
                                    </span>
                                </div>
                            </div>

                            <div className="mt-4">
                                <div className="text-sm font-semibold text-on-surface">
                                    42 Rivonia Road, Sandhurst
                                </div>

                                <div className="mt-0.5 text-xs leading-relaxed text-on-surface-variant">
                                    Sandton, Johannesburg, 2196
                                </div>

                                <div className="text-xs font-medium text-on-surface-variant">
                                    Gauteng, South Africa
                                </div>
                            </div>

                            <div className="mt-4 flex items-center gap-1 border-t border-surface-container pt-3 text-xs text-on-surface-variant">
                                <span className="material-symbols-outlined text-sm">
                                    home_pin
                                </span>

                                <span>Residential Delivery</span>
                            </div>
                        </div>

                        {/* Payment */}
                        <div className="group flex flex-col justify-between rounded-xl bg-surface-container-lowest p-5 shadow-sm transition-shadow hover:shadow-md">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                                    Payment Status
                                </span>

                                <span className="rounded-full bg-green-600 px-2.5 py-0.5 text-xs font-bold text-white shadow-sm">
                                    Paid
                                </span>
                            </div>

                            <div className="mt-4">
                                <div className="font-headline text-2xl font-extrabold tracking-tight text-on-surface">
                                    R 3,450.00
                                </div>

                                <div className="mt-1 flex items-center gap-1.5 text-xs text-on-surface-variant">
                                    <span className="material-symbols-outlined text-sm text-primary">
                                        credit_card
                                    </span>

                                    <span>
                                        Visa ending in <strong>4028</strong>
                                    </span>
                                </div>
                            </div>

                            <div className="mt-4 flex items-center justify-between border-t border-surface-container pt-3 text-xs text-on-surface-variant">
                                <span>
                                    Auth Code: <strong>#TX-993108</strong>
                                </span>

                                <span className="font-semibold text-surface-tint">
                                    Settled
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* =================================================
                        TWO COLUMN WORKFLOW
                    ================================================== */}

                    <div className="grid grid-cols-1 gap-8 xl:grid-cols-3">

                        {/* =================================================
                            LEFT COLUMN
                        ================================================== */}

                        <div className="flex flex-col gap-8 xl:col-span-2">

                            {/* Ordered Items */}
                            <div className="flex flex-col overflow-hidden rounded-xl bg-surface-container-lowest shadow-sm">

                                <div className="flex items-center justify-between bg-surface-container-low px-4 py-5 sm:px-6">
                                    <div className="flex items-center gap-2.5">
                                        <span className="material-symbols-outlined text-primary">
                                            inventory_2
                                        </span>

                                        <h2 className="font-headline text-sm font-bold text-on-surface sm:text-base">
                                            List of Ordered Items
                                        </h2>
                                    </div>

                                    <span className="text-xs font-medium text-on-surface-variant">
                                        3 unique products
                                    </span>
                                </div>

                                {/* Responsive Table */}
                                <div className="overflow-x-auto">
                                    <table className="w-full min-w-[750px] text-left">
                                        <thead>
                                            <tr className="bg-surface-container-low/60 text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                                                <th className="px-6 py-3">
                                                    Product
                                                </th>

                                                <th className="px-4 py-3">
                                                    Brand
                                                </th>

                                                <th className="px-4 py-3 text-center">
                                                    Qty
                                                </th>

                                                <th className="px-4 py-3 text-right">
                                                    Unit Price
                                                </th>

                                                <th className="px-6 py-3 text-right">
                                                    Total Price
                                                </th>
                                            </tr>
                                        </thead>

                                        <tbody className="divide-y-0 text-sm font-body">
                                            {products.map((product) => (
                                                <tr
                                                    key={product.name}
                                                    className="transition-colors hover:bg-surface-container-low/40"
                                                >
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-4">
                                                            <img
                                                                className="h-14 w-14 shrink-0 rounded-lg object-cover shadow-sm"
                                                                src={product.image}
                                                                alt={product.name}
                                                            />

                                                            <div className="min-w-0">
                                                                <div className="truncate font-semibold text-on-surface">
                                                                    {product.name}
                                                                </div>

                                                                <div className="text-xs text-on-surface-variant">
                                                                    {product.details}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </td>

                                                    <td className="px-4 py-4 font-medium text-on-surface-variant">
                                                        {product.brand}
                                                    </td>

                                                    <td className="px-4 py-4 text-center font-bold text-on-surface">
                                                        {product.quantity}
                                                    </td>

                                                    <td className="px-4 py-4 text-right text-on-surface-variant">
                                                        {product.unitPrice}
                                                    </td>

                                                    <td className="px-6 py-4 text-right font-bold text-on-surface">
                                                        {product.total}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>

                                {/* Bottom Details */}
                                <div className="flex flex-col gap-2 bg-surface-container-low/30 px-6 py-3 text-xs text-on-surface-variant sm:flex-row sm:items-center sm:justify-between">
                                    <span>
                                        Package weight: 2.85 kg
                                    </span>

                                    <span className="flex items-center gap-1 font-medium text-primary">
                                        <span className="material-symbols-outlined text-sm">
                                            shield
                                        </span>

                                        All items covered by BennyCart 30-Day Guarantee
                                    </span>
                                </div>
                            </div>

                            {/* Seller Information */}
                            <div className="flex flex-col gap-6 rounded-xl bg-surface-container-lowest p-4 shadow-sm sm:p-6">

                                <div className="flex flex-col gap-4 border-b border-surface-container pb-4 sm:flex-row sm:items-center sm:justify-between">

                                    <div className="flex min-w-0 items-center gap-4">
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-surface-container font-headline text-xl font-black text-primary shadow-sm">
                                            V
                                        </div>

                                        <div className="min-w-0">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <h3 className="font-headline text-lg font-bold text-on-surface">
                                                    Vance Artisanal Goods
                                                </h3>

                                                <span className="inline-flex items-center gap-1 rounded-full bg-secondary-fixed px-2 py-0.5 text-xs font-semibold text-on-secondary-fixed-variant">
                                                    <span className="material-symbols-outlined text-xs">
                                                        verified
                                                    </span>

                                                    Verified Merchant
                                                </span>
                                            </div>

                                            <p className="mt-0.5 text-xs text-on-surface-variant">
                                                Merchant ID:{" "}
                                                <span className="font-mono font-medium">
                                                    #SEL-8942-X
                                                </span>{" "}
                                                • Johannesburg Central Depot
                                            </p>
                                        </div>
                                    </div>

                                    {/* Seller Actions */}
                                    <div className="flex flex-wrap items-center gap-2">
                                        <Link
                                            to="/seller-chat"
                                            className="flex items-center gap-1.5 rounded-lg bg-surface-container-highest px-3 py-2 text-xs font-bold text-on-surface transition-colors hover:bg-surface-container-high"
                                        >
                                            <span className="material-symbols-outlined text-sm">
                                                chat
                                            </span>

                                            <span>Message Seller</span>
                                        </Link>

                                        <Link
                                            to="/seller-profile"
                                            className="flex items-center gap-1.5 rounded-lg bg-surface-container-highest px-3 py-2 text-xs font-bold text-on-surface transition-colors hover:bg-surface-container-high"
                                        >
                                            <span className="material-symbols-outlined text-sm">
                                                store
                                            </span>

                                            <span>View Profile</span>
                                        </Link>
                                    </div>
                                </div>

                                {/* Fulfillment */}
                                <div className="flex flex-col gap-4 rounded-xl bg-surface-container-low p-4 sm:p-5">

                                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">

                                        <div className="flex flex-wrap items-center gap-2.5">
                                            <span className="h-2.5 w-2.5 rounded-full bg-surface-tint" />

                                            <span className="text-xs font-bold uppercase tracking-wider text-on-surface">
                                                Fulfillment Status
                                            </span>

                                            <span className="rounded-full bg-secondary-fixed px-2.5 py-0.5 text-xs font-bold text-on-secondary-fixed-variant">
                                                Delivered
                                            </span>
                                        </div>

                                        <div className="flex items-center gap-1 text-xs text-on-surface-variant">
                                            <span>Waybill Code:</span>

                                            <span className="font-mono font-bold text-primary">
                                                TRK-ZA-89104
                                            </span>

                                            <button
                                                type="button"
                                                onClick={copyTrackingCode}
                                                className="p-1 text-on-surface-variant hover:text-on-surface"
                                                title="Copy tracking code"
                                            >
                                                <span className="material-symbols-outlined text-sm">
                                                    content_copy
                                                </span>
                                            </button>
                                        </div>
                                    </div>

                                    {/* Delivery Steps */}
                                    <div className="grid grid-cols-1 gap-3 pt-2 md:grid-cols-2 xl:grid-cols-4">

                                        <div className="flex flex-col rounded-lg bg-surface-container-lowest p-3">
                                            <span className="text-xs text-on-surface-variant">
                                                Order Confirmed
                                            </span>

                                            <span className="mt-1 text-xs font-bold text-on-surface">
                                                Oct 24, 14:35
                                            </span>

                                            <span className="mt-0.5 text-[10px] font-semibold text-surface-tint">
                                                Automated
                                            </span>
                                        </div>

                                        <div className="flex flex-col rounded-lg bg-surface-container-lowest p-3">
                                            <span className="text-xs text-on-surface-variant">
                                                Packed &amp; Labeled
                                            </span>

                                            <span className="mt-1 text-xs font-bold text-on-surface">
                                                Oct 24, 16:40
                                            </span>

                                            <span className="mt-0.5 text-[10px] font-semibold text-surface-tint">
                                                By Seller
                                            </span>
                                        </div>

                                        <div className="flex flex-col rounded-lg bg-surface-container-lowest p-3">
                                            <span className="text-xs text-on-surface-variant">
                                                Courier In Transit
                                            </span>

                                            <span className="mt-1 text-xs font-bold text-on-surface">
                                                Oct 25, 08:15
                                            </span>

                                            <span className="mt-0.5 text-[10px] font-semibold text-surface-tint">
                                                Ram Courier Express
                                            </span>
                                        </div>

                                        <div className="flex flex-col rounded-lg bg-surface-container-lowest p-3 shadow-sm">
                                            <span className="text-xs text-on-surface-variant">
                                                Handed Over / Signed
                                            </span>

                                            <span className="mt-1 text-xs font-bold text-primary">
                                                Oct 25, 13:20
                                            </span>

                                            <span className="mt-0.5 text-[10px] font-bold text-surface-tint">
                                                Signed by T. Mokoena
                                            </span>
                                        </div>
                                    </div>

                                    {/* Package Info */}
                                    <div className="flex flex-col gap-2 pt-2 sm:flex-row sm:items-center">
                                        <span className="text-xs font-semibold text-on-surface-variant">
                                            Packaged Content:
                                        </span>

                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="inline-flex items-center rounded-md bg-surface-container-lowest px-2.5 py-1 text-xs font-medium text-on-surface">
                                                3 items packed in 1 box
                                            </span>

                                            <span className="font-mono text-xs text-on-surface-variant">
                                                Consignment #PKG-4019
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* =================================================
                            RIGHT COLUMN
                        ================================================== */}

                        <div className="flex flex-col gap-6 xl:col-span-1">

                            {/* Financial Summary */}
                            <div className="flex flex-col gap-5 rounded-xl bg-surface-container-lowest p-5 shadow-sm sm:p-6">

                                <div className="flex items-center justify-between border-b border-surface-container pb-2">
                                    <h3 className="font-headline text-base font-bold text-on-surface">
                                        Financial Summary
                                    </h3>

                                    <span className="rounded bg-surface-container-high px-2 py-0.5 text-xs font-semibold text-on-surface-variant">
                                        ZAR (R)
                                    </span>
                                </div>

                                <div className="space-y-3 text-sm">

                                    <div className="flex items-center justify-between text-on-surface-variant">
                                        <span>Items Subtotal</span>

                                        <span className="font-medium text-on-surface">
                                            R 3,000.00
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between text-on-surface-variant">
                                        <div className="flex items-center gap-1.5">
                                            <span>
                                                Shipping &amp; Handling
                                            </span>

                                            <span
                                                className="material-symbols-outlined text-xs"
                                                title="Standard Door-to-Door Courier"
                                            >
                                                info
                                            </span>
                                        </div>

                                        <span className="font-medium text-on-surface">
                                            R 150.00
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between text-on-surface-variant">
                                        <span>
                                            Value Added Tax (VAT 15%)
                                        </span>

                                        <span className="font-medium text-on-surface">
                                            R 300.00
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between text-xs text-on-surface-variant">
                                        <span>
                                            Platform Merchant Fee (absorbed)
                                        </span>

                                        <span className="font-medium text-surface-tint">
                                            - R 180.00
                                        </span>
                                    </div>
                                </div>

                                {/* Total */}
                                <div className="mt-2 flex flex-col gap-1 rounded-xl bg-surface-container-low p-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                                            Total Paid
                                        </span>

                                        <span className="text-xs font-semibold text-surface-tint">
                                            Incl. All Taxes
                                        </span>
                                    </div>

                                    <div className="font-headline text-2xl font-black tracking-tight text-primary">
                                        R 3,450.00
                                    </div>
                                </div>

                                {/* Operations */}
                                <div className="flex flex-col gap-2 pt-2">
                                    <button
                                        type="button"
                                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-surface-container-high px-4 py-2.5 text-xs font-bold text-on-surface transition-colors hover:bg-surface-container-highest"
                                    >
                                        <span className="material-symbols-outlined text-base">
                                            receipt
                                        </span>

                                        <span>
                                            Download Tax Invoice (PDF)
                                        </span>
                                    </button>

                                    <button
                                        type="button"
                                        className="flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-bold text-error transition-colors hover:bg-error-container/30"
                                    >
                                        <span className="material-symbols-outlined text-base">
                                            replay
                                        </span>

                                        <span>
                                            Initiate Return / Refund
                                        </span>
                                    </button>
                                </div>
                            </div>

                            {/* Delivery Location */}
                            <div className="flex flex-col gap-4 rounded-xl bg-surface-container-lowest p-5 shadow-sm">

                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <span className="material-symbols-outlined text-base text-primary">
                                            pin_drop
                                        </span>

                                        <span className="text-xs font-bold uppercase tracking-wider text-on-surface">
                                            Delivery Location
                                        </span>
                                    </div>

                                    <span className="text-xs font-medium text-surface-tint">
                                        Sandton Depot Hub
                                    </span>
                                </div>

                                {/* Map */}
                                <div
                                    className="relative flex h-44 w-full items-end overflow-hidden rounded-lg bg-cover bg-center p-3 shadow-inner"
                                    data-location="Sandhurst, Sandton, Johannesburg, South Africa"
                                    style={{
                                        backgroundImage:
                                            "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB0m-E1GioxD8WBJvAe5-J5v0X-XpW8A3TJBaWIJoVc5wuG0TpgBLktgx4wV_FvMfi0jWWdt3Of_KLq111kNBIqHQ0bfKIJixMU0p-lLQZjB_cZ4Jp1LjPv5tlecrVKJTssR8bsmFiwrDMIcoAkxFa398wBlCopoHX5W3XICaQRIPbflbR4PbBSfBxsvIVz4SK1VoLbVuwDz_QS3Cv6qqvnubp2C0qlwn-a26vOg_jYQ0gvwgwd614Apw')",
                                    }}
                                >
                                    <div className="w-full rounded-lg bg-surface/90 px-3 py-2 text-xs shadow-sm backdrop-blur-md">
                                        <div className="truncate font-bold text-on-surface">
                                            Sandhurst, Sandton
                                        </div>

                                        <div className="truncate text-[11px] text-on-surface-variant">
                                            Geo coordinates: -26.1132, 28.0416
                                        </div>
                                    </div>
                                </div>

                                <div className="text-xs leading-relaxed text-on-surface-variant">
                                    Standard residential delivery protocol
                                    applied. Recipient signed physical handheld
                                    terminal at gated checkpoint.
                                </div>
                            </div>

                            {/* Order History */}
                            <div className="flex flex-col gap-3 rounded-xl bg-surface-container-lowest p-5 shadow-sm">

                                <span className="text-xs font-bold uppercase tracking-wider text-on-surface">
                                    Order History Log
                                </span>

                                <div className="space-y-3 text-xs">

                                    <div className="flex items-start gap-3">
                                        <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-surface-tint" />

                                        <div>
                                            <span className="font-bold text-on-surface">
                                                Delivered to Resident
                                            </span>

                                            <p className="text-[11px] text-on-surface-variant">
                                                Oct 25, 2024 at 13:20 PM
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-secondary" />

                                        <div>
                                            <span className="font-semibold text-on-surface">
                                                Out for Delivery (Sandton Van #4)
                                            </span>

                                            <p className="text-[11px] text-on-surface-variant">
                                                Oct 25, 2024 at 09:10 AM
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3">
                                        <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-secondary" />

                                        <div>
                                            <span className="font-semibold text-on-surface">
                                                Order Placed &amp; Payment Cleared
                                            </span>

                                            <p className="text-[11px] text-on-surface-variant">
                                                Oct 24, 2024 at 14:32 PM
                                            </p>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderDetails;