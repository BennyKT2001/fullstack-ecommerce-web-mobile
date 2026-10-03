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




export const allNav = [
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
]



//! This file will contain all the navigation links for the dashboard. It will be used in the Sidebar component to render the navigation links. The navigation links will be different for different user roles. For example, the admin will have access to all the navigation links, while the seller will only have access to a few navigation links. The getNav function will take the user role as an argument and return the navigation links that are accessible to that user role.