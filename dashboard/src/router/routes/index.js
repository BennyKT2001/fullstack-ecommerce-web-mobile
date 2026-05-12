import { privateRoutes } from "./privateRoutes";
import MainLayout from '../../layout/MainLayout';
import React from "react";

export const getRoutes = () => {
    return {
        path: '/',
        element: React.createElement(MainLayout),
        children: privateRoutes
    }
}