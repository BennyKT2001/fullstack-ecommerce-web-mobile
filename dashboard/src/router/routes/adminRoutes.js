import { lazy } from "react";

const AdminDashboard = lazy(() => import('../../views/admin/AdminDashboard'))

export const adminRoutes = [
    {
        path: 'admin/dashboard',
        element: <AdminDashboard />,
        role: ['admin'] //! This is for role-based access control, only admin can access this route.
    }
]