import { createSlice } from "@reduxjs/toolkit";

export const authReducer = createSlice({
    name: "auth",
    initialState: {
        isAuthenticated: "",
        successMessage: "",
        errorMessage: "",
        loader: false,
        userInfo: ""
    },
    reducers: {
        
    },
    extraReducers: () => {

    }
});


export default authReducer.reducer;


//! This is the authReducer that will be used to handle the authentication state of the application. It is a slice of the global state that will be used to store the authentication state of the user. It contains the initial state of the authentication, which is an object that contains the following properties:
//! - isAuthenticated: a boolean that indicates whether the user is authenticated or not.
//! - successMessage: a string that contains the success message when the user is authenticated successfully.
//! - errorMessage: a string that contains the error message when the user is not authenticated successfully.
//! - loader: a boolean that indicates whether the authentication process is in progress or not.
//! - userInfo: a string that contains the user information when the user is authenticated successfully.