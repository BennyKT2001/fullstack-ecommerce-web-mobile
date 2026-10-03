import { RxDashboard } from "react-icons/rx";
import React from "react";
import { MdOutlineShoppingBasket } from "react-icons/md";
import { MdCategory } from "react-icons/md";
import { FaUserAstronaut, FaUsers } from "react-icons/fa";
import { MdPayment } from "react-icons/md";
import { FaUserTimes } from "react-icons/fa";
import { FaUserLock } from "react-icons/fa";
import { BiSolidUserVoice } from "react-icons/bi";
import { IoMdChatboxes } from "react-icons/io";
import { GiMoneyStack } from "react-icons/gi";
import { MdProductionQuantityLimits } from "react-icons/md";
import { FaArrowTrendDown } from "react-icons/fa6";
import { MdOutlineAddShoppingCart } from "react-icons/md";
import { ImCart } from "react-icons/im";


export const allNav = [
    //! Below are the navigation links for the admin dashboard. These links will be visible to the admin only. The admin will not have access to the seller dashboard links.
    {
        id: 1,
        title: "Dashboard",
        icon: React.createElement(RxDashboard, { size: 20 }),
        role: 'admin',
        path: "/admin/dashboard",
    },
    {
        id: 2,
        title: "Orders",
        icon: React.createElement(MdOutlineShoppingBasket, { size: 20 }),
        role: 'admin',
        path: "/admin/dashboard/orders",
    },
    {
        id: 3,
        title: "Categories",
        icon: React.createElement(MdCategory, { size: 20 }),
        role: 'admin',
        path: "/admin/dashboard/categories",
    },
    {
        id: 4,
        title: "Sellers",
        icon: React.createElement(FaUsers, { size: 20 }),
        role: 'admin',
        path: "/admin/dashboard/sellers",
    },
    {
        id: 5,
        title: "Payment Requests",
        icon: React.createElement(MdPayment, { size: 20 }),
        role: 'admin',
        path: "/admin/dashboard/payment-request",
    },
    {
        id: 6,
        title: "Deactivate Seller",
        icon: React.createElement(FaUserLock, { size: 20 }),
        role: 'admin',
        path: "/admin/dashboard/deactivate-seller",
    },
    {
        id: 7,
        title: "Sellers Request",
        icon: React.createElement(BiSolidUserVoice, { size: 20 }),
        role: 'admin',
        path: "/admin/dashboard/seller-request",
    },
    {
        id: 8,
        title: "Live Chat",
        icon: React.createElement(IoMdChatboxes, { size: 20 }),
        role: 'admin',
        path: "/admin/dashboard/chat-support",
    },
    {
        id: 9,
        title: "Order Details",
        icon: React.createElement(FaUserTimes, { size: 20 }),
        role: 'admin',
        path: "/admin/dashboard/order/details/:orderId",
    },

    //! Below are the navigation links for the seller dashboard. These links will be visible to the seller only. The seller will not have access to the admin dashboard links.
    {
        id: 10,
        title: "Dashboard",
        icon: React.createElement(RxDashboard, { size: 20 }),
        role: 'seller',
        path: "/seller/dashboard",
    },
    {
        id: 11,
        title: "Add Product",
        icon: React.createElement(MdOutlineAddShoppingCart, { size: 20 }),
        role: 'seller',
        path: "/seller/dashboard/add-product",
    },
    {
        id: 12,
        title: "All Products",
        icon: React.createElement(ImCart, { size: 20 }),
        role: 'seller',
        path: "/seller/dashboard/all-products",
    },
    {
        id: 13,
        title: "Discount Product",
        icon: React.createElement(FaArrowTrendDown, { size: 20 }),
        role: 'seller',
        path: "/seller/dashboard/discount-product",
    },
    {
        id: 14,
        title: "Orders",
        icon: React.createElement(MdProductionQuantityLimits, { size: 20 }),
        role: 'seller',
        path: "/seller/dashboard/orders",
    },
    {
        id: 15,
        title: "Order Details",
        icon: React.createElement(MdProductionQuantityLimits, { size: 20 }),
        role: 'seller',
        path: "/seller/dashboard/order/details/:orderId",
    },
    {
        id: 16,
        title: "Payments",
        icon: React.createElement(GiMoneyStack, { size: 20 }),
        role: 'seller',
        path: "/seller/dashboard/payments",
    },
    {
        id: 17,
        title: "Chat-Customer",
        icon: React.createElement(IoMdChatboxes, { size: 20 }),
        role: 'seller',
        path: "/seller/dashboard/customer-chat",
    },
    {
        id: 18,
        title: "Chat-Support",
        icon: React.createElement(IoMdChatboxes, { size: 20 }),
        role: 'seller',
        path: "/seller/dashboard/chat-support",
    }
]



//! This file will contain all the navigation links for the dashboard. It will be used in the Sidebar component to render the navigation links. The navigation links will be different for different user roles. For example, the admin will have access to all the navigation links, while the seller will only have access to a few navigation links. The getNav function will take the user role as an argument and return the navigation links that are accessible to that user role.