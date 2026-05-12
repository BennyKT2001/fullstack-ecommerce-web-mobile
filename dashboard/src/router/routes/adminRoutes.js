import React, { lazy } from "react";

const AdminDashboard = lazy(() => import('../../views/admin/AdminDashboard'))

export const adminRoutes = [
    {
        path: 'admin/dashboard',
        element: React.createElement(AdminDashboard),
        role: 'admin' //! This is for role-based access control, only admin can access this route.
    }
]