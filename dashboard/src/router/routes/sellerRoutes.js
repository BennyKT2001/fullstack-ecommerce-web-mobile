import { lazy } from "react"

const Home = lazy(() => import('../../views/HomeScreen'))

export const sellerRoutes = [
    {
        path: '/',
        element: <Home />,
        ability: ['admin', 'seller'] //! This is for role-based access control, only admin and seller can access this route.
    }
]