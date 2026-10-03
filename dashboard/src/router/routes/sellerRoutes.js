import React, { lazy } from "react"

const Home = lazy(() => import('../../views/HomeScreen'))
const SellerDashboard = lazy(() => import('../../views/seller/SellerDashboard'))

export const sellerRoutes = [
    {
        path: '/',
        element: React.createElement(Home),
        ability: ['admin', 'seller'] //! This is for role-based access control, only admin and seller can access this route.
    },
    {
        path: 'seller/dashboard',
        element: React.createElement(SellerDashboard),
        ability: ['seller'] //! This is for role-based access control, only admin and seller can access this route.
    }
]