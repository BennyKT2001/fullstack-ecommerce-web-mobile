import { allNav } from "./allNav";

export const getNav = (role) => {
    // This function will return the navigation links that are accessible to the user role.
    // For example, if the user role is 'admin', it will return all the navigation links. If the user role is 'seller', it will return only a few navigation links.
    const finalNavs = []

    for (let i = 0; i < allNav.length; i++) {
        if (role === allNav[i].role) {
            finalNavs.push(allNav[i]);
        }
        
    }
    return finalNavs;
}


//! This file will contain a function that returns the navigation links accessible based on the user role.