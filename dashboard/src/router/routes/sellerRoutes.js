import React, { lazy } from "react"

const Home = lazy(() => import('../../views/HomeScreen'))

export const sellerRoutes = [
    {
        path: '/',
        element: React.createElement(Home),
        ability: ['admin', 'seller'] //! This is for role-based access control, only admin and seller can access this route.
    }
]