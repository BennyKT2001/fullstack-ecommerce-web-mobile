/* eslint-disable react-refresh/only-export-components */

import { lazy } from "react";
    // import Login from "../../views/auth/Login";
    // import Register from "../../views/auth/Register";

    //! This is for lazy loading the components, it will load the component only when it is needed, this will improve the performance of the application. and also it will reduce the initial load time of the application, because the components will be loaded only when they are needed.

const Login = lazy(() => import('../../views/auth/Login'));
const Register = lazy(() => import('../../views/auth/Register'));
const AdminLogin = lazy(() => import('../../views/auth/AdminLogin'));

const publicRoutes = [
    {
        path: '/login',
        element: <Login />,
    },
    {
        path: '/register',
        element: <Register />,
    },
    {
        path: '/admin/login',
        element: <AdminLogin />,
    },
];


export default publicRoutes;

//! These are the public routes, these routes can be accessed by anyone, even if they are not authenticated. these routes are used for login and registration.