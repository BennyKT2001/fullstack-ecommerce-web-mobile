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


// export const getNav = (role) => {
//     // This function will return the navigation links that are accessible to the user role.
//     // For example, if the user role is 'admin', it will return all the navigation links. If the user role is 'seller', it will return only a few navigation links.
//     switch (role) {
//         case 'admin':
//             return allNav;
//         case 'seller':
//             return allNav.filter(nav => nav.id !== 1); // Example: sellers don't have access to the dashboard
//         default:
//             return [];
//     }
// }



//! This file will contain all the navigation links for the dashboard. It will be used in the Sidebar component to render the navigation links. The navigation links will be different for different user roles. For example, the admin will have access to all the navigation links, while the seller will only have access to a few navigation links. The getNav function will take the user role as an argument and return the navigation links that are accessible to that user role.