import { RxDashboard } from "react-icons/rx";
import React from "react";


export const allNav = [
    {
        id: 1,
        title: "Dashboard",
        icon: React.createElement(RxDashboard, { size: 20 }),
        role: 'admin',
        path: "/admin/dashboard",
    }
]



//! This file will contain all the navigation links for the dashboard. It will be used in the Sidebar component to render the navigation links. The navigation links will be different for different user roles. For example, the admin will have access to all the navigation links, while the seller will only have access to a few navigation links. The getNav function will take the user role as an argument and return the navigation links that are accessible to that user role.