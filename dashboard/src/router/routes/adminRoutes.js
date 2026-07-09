import React, { lazy } from "react";

const AdminDashboard = lazy(() => import('../../views/admin/AdminDashboard'))
const AdminOrder = lazy(() => import('../../views/admin/Order'))

export const adminRoutes = [
    {
        path: 'admin/dashboard',
        element: React.createElement(AdminDashboard),
        role: 'admin' //! This is for role-based access control, only admin can access this route.
    },
    {
        path: 'admin/dashboard/orders',
        element: React.createElement(AdminOrder),
        role: 'admin' //! This is for role-based access control, only admin can access this route.
    }
]