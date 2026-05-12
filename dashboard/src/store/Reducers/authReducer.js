import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/api";

export const admin_login = createAsyncThunk(
    "auth/admin_login",
    async (info, { rejectWithValue, fulfillWithValue }) => {
        console.log(info);
        try {
            const { data } = await api.post("/admin_login", info, {
                withCredentials: true,
            });
            localStorage.setItem("accessToken", data.token); //! Store the access token in localStorage used for authentication in subsequent requests.
            // console.log(data);
            return fulfillWithValue(data);
        } catch (error) {
            // console.log(error.response?.data);
            return rejectWithValue(error.response?.data);
        }
    }
)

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
        messageClear: (state, { payload }) => {
            state.successMessage = "";
            state.errorMessage = "";
        }
    },
    extraReducers: (builder) => {
        builder
        .addCase(admin_login.pending, (state, { payload }) => {
            state.loader = true;
        })
        .addCase(admin_login.rejected, (state, { payload }) => {
            state.loader = false;
            state.errorMessage = payload.error;
            state.isAuthenticated = false;
        })
        .addCase(admin_login.fulfilled, (state, { payload }) => {
            state.loader = false;
            state.successMessage = payload.message;
            state.isAuthenticated = true;
            state.userInfo = payload;
        })
    }
});

export const { messageClear } = authReducer.actions;


export default authReducer.reducer;


//! This is the authReducer that will be used to handle the authentication state of the application. It is a slice of the global state that will be used to store the authentication state of the user. It contains the initial state of the authentication, which is an object that contains the following properties:
//! - isAuthenticated: a boolean that indicates whether the user is authenticated or not.
//! - successMessage: a string that contains the success message when the user is authenticated successfully.
//! - errorMessage: a string that contains the error message when the user is not authenticated successfully.
//! - loader: a boolean that indicates whether the authentication process is in progress or not.
//! - userInfo: a string that contains the user information when the user is authenticated successfully.