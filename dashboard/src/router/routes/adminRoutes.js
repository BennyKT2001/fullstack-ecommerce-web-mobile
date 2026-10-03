import React, { lazy } from "react";

const AdminDashboard = lazy(() => import('../../views/admin/AdminDashboard'))
const AdminOrder = lazy(() => import('../../views/admin/Order'))
const AdminCategory = lazy(() => import('../../views/admin/Category'))
const AdminSeller = lazy(() => import('../../views/admin/Seller'))
const PaymentRequest = lazy(() => import('../../views/admin/PaymentRequest'))
const DeactivateSeller = lazy(() => import('../../views/admin/DeactivateSeller'))
const SellerRequest = lazy(() => import('../../views/admin/SellerRequest'))
const SellerDetails = lazy(() => import('../../views/admin/SellerDetails'))
const SellerChat = lazy(() => import('../../views/admin/SellerChat'))
const OrderDetails = lazy(() => import('../../views/admin/OrderDetails'))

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
    },
    {
        path: 'admin/dashboard/sellers',
        element: React.createElement(AdminSeller),
        role: 'admin' //! This is for role-based access control, only admin can access this route.
    },
    {
        path: 'admin/dashboard/payment-request',
        element: React.createElement(PaymentRequest),
        role: 'admin' //! This is for role-based access control, only admin can access this route.
    },
    {
        path: 'admin/dashboard/deactivate-seller',
        element: React.createElement(DeactivateSeller),
        role: 'admin' //! This is for role-based access control, only admin can access this route.
    },
    {
        path: 'admin/dashboard/seller-request',
        element: React.createElement(SellerRequest),
        role: 'admin' //! This is for role-based access control, only admin can access this route.
    },
    {
        path: 'admin/dashboard/seller/details/:sellerId',
        element: React.createElement(SellerDetails),
        role: 'admin' //! This is for role-based access control, only admin can access this route.
    },
    {
        path: 'admin/dashboard/chat-support',
        element: React.createElement(SellerChat),
        role: 'admin' //! This is for role-based access control, only admin can access this route.
    },
    {
        path: 'admin/dashboard/order/details/:orderId',
        element: React.createElement(OrderDetails),
        role: 'admin' //! This is for role-based access control, only admin can access this route.
    },
]