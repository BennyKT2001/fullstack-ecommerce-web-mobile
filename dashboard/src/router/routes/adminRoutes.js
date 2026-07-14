import React, { lazy } from "react";

const AdminDashboard = lazy(() => import('../../views/admin/AdminDashboard'))
const AdminOrder = lazy(() => import('../../views/admin/Order'))
const AdminCategory = lazy(() => import('../../views/admin/Category'))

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
    },
    {
        path: 'admin/dashboard/categories',
        element: React.createElement(AdminCategory),
        role: 'admin' //! This is for role-based access control, only admin can access this route.
    }
]