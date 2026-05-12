import { adminRoutes } from "./adminRoutes";
import { sellerRoutes } from "./sellerRoutes";

//! This file combines all private routes for the application, which are accessible only to authenticated users with specific roles (admin and seller in this case). It imports the admin and seller routes and exports them as a single array of private routes.
export const privateRoutes = [
    ...adminRoutes,
    ...sellerRoutes
]